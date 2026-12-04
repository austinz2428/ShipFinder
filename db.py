"""Optional Supabase PostgreSQL + PostGIS persistence store for ShipFinder."""

import json
import logging
import os
import time
from urllib.parse import urlparse

import asyncpg

from maritime_shared import is_valid_coord, normalize_ts

logger = logging.getLogger("AISDatabase")

MIN_TRACK_INTERVAL_SEC = int(os.environ.get("DB_MIN_TRACK_INTERVAL_SEC", "180"))
DB_HISTORY_HOURS = int(os.environ.get("DB_HISTORY_HOURS", "48"))
DB_VESSEL_RETENTION_DAYS = int(os.environ.get("DB_VESSEL_RETENTION_DAYS", "7"))


def _resolve_ssl_mode(dsn):
    try:
        parsed = urlparse(dsn)
        host = (parsed.hostname or "").lower()
        if host in ("localhost", "127.0.0.1", "::1") or "sslmode=disable" in dsn.lower():
            return None
    except Exception:
        pass
    return "require"


def _row_to_vessel(row):
    try:
        track = json.loads(row["track_json"]) if row["track_json"] else []
    except Exception:
        track = []
    if not isinstance(track, list):
        track = []

    v = {
        "mmsi": int(row["mmsi"]),
        "name": row["name"] or f"VESSEL-{row['mmsi']}",
        "imo": int(row["imo"] or 0),
        "call_sign": row["call_sign"] or "",
        "flag": row["flag"] or "International",
        "type": row["vtype"] or "Cargo Ship",
        "cargo": row["cargo"] or "Commercial Cargo",
        "lat": float(row["lat"]),
        "lon": float(row["lon"]),
        "sog": float(row["sog"] or 0.0),
        "cog": float(row["cog"] or 0.0),
        "heading": float(row["heading"] or 0.0),
        "draft": float(row["draft"] or 8.5),
        "length": int(row["length"] or 185),
        "width": int(row["width"] or 28),
        "destination": row["destination"] or "EN ROUTE",
        "eta": row["destination"] or "--:--",
        "nav_status": row["nav_status"] or "Underway using engine",
        "ais_status": row["ais_status"] or "LIVE",
        "strait": row["strait"] or "High Seas",
        "time_utc": row["time_utc"] or "",
        "track": track or [[float(row["lat"]), float(row["lon"])]],
        "last_updated": float(row["last_updated"]),
    }
    if row["lake"]:
        v["lake"] = row["lake"]
    if row["is_great_lakes"]:
        v["is_great_lakes"] = True
    if row["protected"]:
        v["protected"] = True
    if row["rank"] is not None:
        v["rank"] = int(row["rank"])
    return v


class DatabaseStore:
    """Async PostgreSQL/PostGIS backing store with graceful memory-only fallback."""

    def __init__(self):
        self.pool = None
        self.postgis_enabled = False
        self.dirty_mmsis = set()
        self.last_track_state = {}  # mmsi -> (ts, lat, lon)

    @property
    def enabled(self):
        return self.pool is not None

    def status_label(self):
        if not self.pool:
            return "memory-only"
        return "supabase-postgis" if self.postgis_enabled else "postgres"

    async def init(self, database_url):
        dsn = (database_url or "").strip()
        if not dsn:
            logger.info("DATABASE_URL not set — running in memory + static snapshot mode.")
            return False

        if dsn.startswith("postgres://"):
            dsn = "postgresql://" + dsn[len("postgres://"):]

        ssl_mode = _resolve_ssl_mode(dsn)
        try:
            # statement_cache_size=0 guarantees compatibility with Supabase Transaction & Session poolers
            self.pool = await asyncpg.create_pool(
                dsn=dsn,
                min_size=1,
                max_size=5,
                command_timeout=20,
                statement_cache_size=0,
                ssl=ssl_mode,
            )
            await self._init_schema()
            logger.info("Connected to PostgreSQL persistence store (%s).", self.status_label())
            return True
        except Exception as e:
            logger.error("Failed to connect to DATABASE_URL (%s) — continuing in memory-only mode.", e)
            self.pool = None
            self.postgis_enabled = False
            return False

    async def _init_schema(self):
        async with self.pool.acquire() as conn:
            try:
                await conn.execute("CREATE EXTENSION IF NOT EXISTS postgis;")
                self.postgis_enabled = True
            except Exception as e:
                logger.warning("PostGIS extension unavailable (%s); using B-tree lat/lon spatial indexes.", e)
                self.postgis_enabled = False

            geom_col = "geom GEOGRAPHY(POINT, 4326)," if self.postgis_enabled else ""
            await conn.execute(f"""
                CREATE TABLE IF NOT EXISTS vessels_current (
                    mmsi BIGINT PRIMARY KEY,
                    name TEXT NOT NULL,
                    imo BIGINT DEFAULT 0,
                    call_sign TEXT DEFAULT '',
                    flag TEXT DEFAULT 'International',
                    vtype TEXT DEFAULT 'Cargo Ship',
                    cargo TEXT DEFAULT 'Commercial Cargo',
                    lat DOUBLE PRECISION NOT NULL,
                    lon DOUBLE PRECISION NOT NULL,
                    {geom_col}
                    sog DOUBLE PRECISION DEFAULT 0,
                    cog DOUBLE PRECISION DEFAULT 0,
                    heading DOUBLE PRECISION DEFAULT 0,
                    draft DOUBLE PRECISION DEFAULT 8.5,
                    length INTEGER DEFAULT 185,
                    width INTEGER DEFAULT 28,
                    destination TEXT DEFAULT 'EN ROUTE',
                    nav_status TEXT DEFAULT 'Underway using engine',
                    ais_status TEXT DEFAULT 'LIVE',
                    strait TEXT DEFAULT 'High Seas',
                    lake TEXT,
                    is_great_lakes BOOLEAN DEFAULT FALSE,
                    protected BOOLEAN DEFAULT FALSE,
                    rank INTEGER,
                    time_utc TEXT DEFAULT '',
                    track_json TEXT DEFAULT '[]',
                    last_updated DOUBLE PRECISION NOT NULL
                );
            """)

            if self.postgis_enabled:
                await conn.execute(
                    "CREATE INDEX IF NOT EXISTS idx_vessels_current_geom ON vessels_current USING GIST (geom);"
                )
            await conn.execute(
                "CREATE INDEX IF NOT EXISTS idx_vessels_current_lat_lon ON vessels_current (lat, lon);"
            )
            await conn.execute(
                "CREATE INDEX IF NOT EXISTS idx_vessels_current_updated ON vessels_current (last_updated DESC);"
            )
            await conn.execute(
                "CREATE INDEX IF NOT EXISTS idx_vessels_current_gl ON vessels_current (is_great_lakes) WHERE is_great_lakes = TRUE;"
            )

            await conn.execute("""
                CREATE TABLE IF NOT EXISTS vessel_positions (
                    id BIGSERIAL PRIMARY KEY,
                    mmsi BIGINT NOT NULL,
                    lat DOUBLE PRECISION NOT NULL,
                    lon DOUBLE PRECISION NOT NULL,
                    sog DOUBLE PRECISION DEFAULT 0,
                    cog DOUBLE PRECISION DEFAULT 0,
                    recorded_at DOUBLE PRECISION NOT NULL
                );
            """)
            await conn.execute(
                "CREATE INDEX IF NOT EXISTS idx_vessel_positions_mmsi_time ON vessel_positions (mmsi, recorded_at DESC);"
            )
            await conn.execute(
                "CREATE INDEX IF NOT EXISTS idx_vessel_positions_time ON vessel_positions (recorded_at);"
            )

    def mark_dirty(self, mmsi):
        if self.pool is not None and mmsi:
            self.dirty_mmsis.add(int(mmsi))

    async def load_fleet(self, max_rows=25000):
        if not self.pool:
            return {}
        try:
            async with self.pool.acquire() as conn:
                rows = await conn.fetch(
                    """
                    SELECT mmsi, name, imo, call_sign, flag, vtype, cargo,
                           lat, lon, sog, cog, heading, draft, length, width,
                           destination, nav_status, ais_status, strait, lake,
                           is_great_lakes, protected, rank, time_utc, track_json, last_updated
                    FROM vessels_current
                    ORDER BY last_updated DESC
                    LIMIT $1;
                    """,
                    max_rows,
                )
            loaded = {}
            for row in rows:
                v = _row_to_vessel(row)
                mmsi = v["mmsi"]
                loaded[mmsi] = v
                self.last_track_state[mmsi] = (v["last_updated"], v["lat"], v["lon"])
            logger.info("Restored %d vessels from %s.", len(loaded), self.status_label())
            return loaded
        except Exception as e:
            logger.error("Error loading vessels from DB: %s", e)
            return {}

    async def seed_missing(self, vessels_db):
        """Queue any snapshot/legend vessels not yet stored in DB for initial upsert."""
        if not self.pool or not vessels_db:
            return
        try:
            async with self.pool.acquire() as conn:
                existing_rows = await conn.fetch("SELECT mmsi FROM vessels_current;")
            existing = {int(r["mmsi"]) for r in existing_rows}
            for mmsi in vessels_db:
                if int(mmsi) not in existing:
                    self.dirty_mmsis.add(int(mmsi))
            if self.dirty_mmsis:
                logger.info("Queued %d baseline vessels for initial database seed.", len(self.dirty_mmsis))
        except Exception as e:
            logger.warning("Could not inspect existing DB rows for seed: %s", e)

    async def flush_dirty(self, vessels_db):
        if not self.pool or not self.dirty_mmsis:
            return 0

        batch_mmsis = list(self.dirty_mmsis)
        self.dirty_mmsis.clear()

        records = []
        for mmsi in batch_mmsis:
            v = vessels_db.get(mmsi)
            if not v or not is_valid_coord(v.get("lat"), v.get("lon")):
                continue
            records.append(v)

        if not records:
            return 0

        # Chunk upserts into batches of 500 to keep payloads bounded
        written = 0
        for i in range(0, len(records), 500):
            slice_recs = records[i:i + 500]
            try:
                written += await self._upsert_batch(slice_recs)
            except Exception as e:
                logger.warning("DB flush batch failed (%d records): %s", len(slice_recs), e)
        return written

    async def _upsert_batch(self, records):
        mmsis = []
        names = []
        imos = []
        call_signs = []
        flags = []
        vtypes = []
        cargos = []
        lats = []
        lons = []
        sogs = []
        cogs = []
        headings = []
        drafts = []
        lengths = []
        widths = []
        destinations = []
        nav_statuses = []
        ais_statuses = []
        straits = []
        lakes = []
        is_gls = []
        protecteds = []
        ranks = []
        time_utcs = []
        track_jsons = []
        last_updateds = []

        hist_mmsis = []
        hist_lats = []
        hist_lons = []
        hist_sogs = []
        hist_cogs = []
        hist_ts = []

        for v in records:
            mmsi = int(v["mmsi"])
            lat = float(v["lat"])
            lon = float(v["lon"])
            sog = float(v.get("sog") or 0.0)
            cog = float(v.get("cog") or 0.0)
            ts = normalize_ts(v.get("last_updated")) or time.time()

            mmsis.append(mmsi)
            names.append(str(v.get("name") or f"VESSEL-{mmsi}")[:120])
            imos.append(int(v.get("imo") or 0))
            call_signs.append(str(v.get("call_sign") or "")[:32])
            flags.append(str(v.get("flag") or "International")[:64])
            vtypes.append(str(v.get("type") or "Cargo Ship")[:64])
            cargos.append(str(v.get("cargo") or "Commercial Cargo")[:80])
            lats.append(lat)
            lons.append(lon)
            sogs.append(sog)
            cogs.append(cog)
            headings.append(float(v.get("heading") or cog))
            drafts.append(float(v.get("draft") or 8.5))
            lengths.append(int(v.get("length") or 185))
            widths.append(int(v.get("width") or 28))
            destinations.append(str(v.get("destination") or "EN ROUTE")[:80])
            nav_statuses.append(str(v.get("nav_status") or "Underway using engine")[:80])
            ais_statuses.append(str(v.get("ais_status") or "LIVE")[:24])
            straits.append(str(v.get("strait") or "High Seas")[:64])
            lakes.append(str(v["lake"])[:64] if v.get("lake") else None)
            is_gls.append(bool(v.get("is_great_lakes")))
            protecteds.append(bool(v.get("protected")))
            ranks.append(int(v["rank"]) if v.get("rank") is not None else None)
            time_utcs.append(str(v.get("time_utc") or "")[:64])
            track_pts = (v.get("track") or [])[-30:]
            track_jsons.append(json.dumps(track_pts))
            last_updateds.append(ts)

            # Downsample historical breadcrumb writes to save Supabase free storage (500 MB)
            prev = self.last_track_state.get(mmsi)
            should_append = False
            if prev is None:
                should_append = True
            else:
                prev_ts, prev_lat, prev_lon = prev
                elapsed = ts - prev_ts
                moved = abs(lat - prev_lat) + abs(lon - prev_lon)
                if elapsed >= MIN_TRACK_INTERVAL_SEC or (elapsed >= 45 and moved >= 0.002):
                    should_append = True

            if should_append:
                self.last_track_state[mmsi] = (ts, lat, lon)
                hist_mmsis.append(mmsi)
                hist_lats.append(lat)
                hist_lons.append(lon)
                hist_sogs.append(sog)
                hist_cogs.append(cog)
                hist_ts.append(ts)

        geom_insert = ", geom" if self.postgis_enabled else ""
        geom_select = ", ST_SetSRID(ST_MakePoint(u.lon, u.lat), 4326)::geography" if self.postgis_enabled else ""
        geom_update = ", geom = EXCLUDED.geom" if self.postgis_enabled else ""

        async with self.pool.acquire() as conn:
            await conn.execute(
                f"""
                INSERT INTO vessels_current (
                    mmsi, name, imo, call_sign, flag, vtype, cargo,
                    lat, lon, sog, cog, heading, draft, length, width,
                    destination, nav_status, ais_status, strait, lake,
                    is_great_lakes, protected, rank, time_utc, track_json, last_updated
                    {geom_insert}
                )
                SELECT
                    u.mmsi, u.name, u.imo, u.call_sign, u.flag, u.vtype, u.cargo,
                    u.lat, u.lon, u.sog, u.cog, u.heading, u.draft, u.length, u.width,
                    u.destination, u.nav_status, u.ais_status, u.strait, u.lake,
                    u.is_great_lakes, u.protected, u.rank, u.time_utc, u.track_json, u.last_updated
                    {geom_select}
                FROM UNNEST(
                    $1::bigint[], $2::text[], $3::bigint[], $4::text[], $5::text[], $6::text[], $7::text[],
                    $8::double precision[], $9::double precision[], $10::double precision[], $11::double precision[],
                    $12::double precision[], $13::double precision[], $14::int[], $15::int[],
                    $16::text[], $17::text[], $18::text[], $19::text[], $20::text[],
                    $21::boolean[], $22::boolean[], $23::int[], $24::text[], $25::text[], $26::double precision[]
                ) AS u(
                    mmsi, name, imo, call_sign, flag, vtype, cargo,
                    lat, lon, sog, cog, heading, draft, length, width,
                    destination, nav_status, ais_status, strait, lake,
                    is_great_lakes, protected, rank, time_utc, track_json, last_updated
                )
                ON CONFLICT (mmsi) DO UPDATE SET
                    name = EXCLUDED.name,
                    imo = COALESCE(NULLIF(EXCLUDED.imo, 0), vessels_current.imo),
                    call_sign = COALESCE(NULLIF(EXCLUDED.call_sign, ''), vessels_current.call_sign),
                    flag = EXCLUDED.flag,
                    vtype = EXCLUDED.vtype,
                    cargo = EXCLUDED.cargo,
                    lat = EXCLUDED.lat,
                    lon = EXCLUDED.lon,
                    sog = EXCLUDED.sog,
                    cog = EXCLUDED.cog,
                    heading = EXCLUDED.heading,
                    draft = EXCLUDED.draft,
                    length = EXCLUDED.length,
                    width = EXCLUDED.width,
                    destination = EXCLUDED.destination,
                    nav_status = EXCLUDED.nav_status,
                    ais_status = EXCLUDED.ais_status,
                    strait = EXCLUDED.strait,
                    lake = EXCLUDED.lake,
                    is_great_lakes = EXCLUDED.is_great_lakes,
                    protected = EXCLUDED.protected,
                    rank = COALESCE(EXCLUDED.rank, vessels_current.rank),
                    time_utc = EXCLUDED.time_utc,
                    track_json = EXCLUDED.track_json,
                    last_updated = GREATEST(vessels_current.last_updated, EXCLUDED.last_updated)
                    {geom_update};
                """,
                mmsis, names, imos, call_signs, flags, vtypes, cargos,
                lats, lons, sogs, cogs, headings, drafts, lengths, widths,
                destinations, nav_statuses, ais_statuses, straits, lakes,
                is_gls, protecteds, ranks, time_utcs, track_jsons, last_updateds,
            )

            if hist_mmsis:
                await conn.execute(
                    """
                    INSERT INTO vessel_positions (mmsi, lat, lon, sog, cog, recorded_at)
                    SELECT * FROM UNNEST(
                        $1::bigint[], $2::double precision[], $3::double precision[],
                        $4::double precision[], $5::double precision[], $6::double precision[]
                    );
                    """,
                    hist_mmsis, hist_lats, hist_lons, hist_sogs, hist_cogs, hist_ts,
                )

        return len(records)

    async def query_bbox(self, min_lat, max_lat, min_lon, max_lon, limit=5000):
        if not self.pool:
            return None
        # Clamp Leaflet wrapped bounds cleanly; if view spans >180 deg, fall back to RAM slice
        if (max_lon - min_lon) >= 180.0 or min_lon > max_lon:
            return None
        c_min_lat = max(-89.9, min(89.9, float(min_lat)))
        c_max_lat = max(-89.9, min(89.9, float(max_lat)))
        c_min_lon = max(-180.0, min(180.0, float(min_lon)))
        c_max_lon = max(-180.0, min(180.0, float(max_lon)))
        try:
            async with self.pool.acquire() as conn:
                if self.postgis_enabled:
                    rows = await conn.fetch(
                        """
                        SELECT mmsi, name, imo, call_sign, flag, vtype, cargo,
                               lat, lon, sog, cog, heading, draft, length, width,
                               destination, nav_status, ais_status, strait, lake,
                               is_great_lakes, protected, rank, time_utc, track_json, last_updated
                        FROM vessels_current
                        WHERE geom && ST_MakeEnvelope($1, $2, $3, $4, 4326)::geography
                        ORDER BY last_updated DESC
                        LIMIT $5;
                        """,
                        c_min_lon, c_min_lat, c_max_lon, c_max_lat, limit,
                    )
                else:
                    rows = await conn.fetch(
                        """
                        SELECT mmsi, name, imo, call_sign, flag, vtype, cargo,
                               lat, lon, sog, cog, heading, draft, length, width,
                               destination, nav_status, ais_status, strait, lake,
                               is_great_lakes, protected, rank, time_utc, track_json, last_updated
                        FROM vessels_current
                        WHERE lat BETWEEN $1 AND $2 AND lon BETWEEN $3 AND $4
                        ORDER BY last_updated DESC
                        LIMIT $5;
                        """,
                        c_min_lat, c_max_lat, c_min_lon, c_max_lon, limit,
                    )
            return [_row_to_vessel(r) for r in rows]
        except Exception as e:
            logger.warning("PostGIS bbox query failed (falling back to RAM): %s", e)
            return None

    async def query_vessel_track(self, mmsi, hours=48, limit=600):
        if not self.pool:
            return None
        since_ts = time.time() - (min(max(1, hours), 72) * 3600)
        try:
            async with self.pool.acquire() as conn:
                rows = await conn.fetch(
                    """
                    SELECT lat, lon, sog, cog, recorded_at
                    FROM vessel_positions
                    WHERE mmsi = $1 AND recorded_at >= $2
                    ORDER BY recorded_at ASC
                    LIMIT $3;
                    """,
                    int(mmsi), since_ts, limit,
                )
            return [
                {
                    "lat": round(float(r["lat"]), 5),
                    "lon": round(float(r["lon"]), 5),
                    "sog": round(float(r["sog"] or 0.0), 1),
                    "cog": round(float(r["cog"] or 0.0), 1),
                    "ts": float(r["recorded_at"]),
                }
                for r in rows
            ]
        except Exception as e:
            logger.warning("Track history query failed for %s: %s", mmsi, e)
            return None

    async def prune_old_records(self):
        if not self.pool:
            return
        now_ts = time.time()
        hist_cutoff = now_ts - (DB_HISTORY_HOURS * 3600)
        vessel_cutoff = now_ts - (DB_VESSEL_RETENTION_DAYS * 86400)
        try:
            async with self.pool.acquire() as conn:
                await conn.execute("DELETE FROM vessel_positions WHERE recorded_at < $1;", hist_cutoff)
                total = await conn.fetchval("SELECT COUNT(*) FROM vessels_current;")
                if total and total > 2500:
                    await conn.execute(
                        """
                        DELETE FROM vessels_current
                        WHERE protected = FALSE AND is_great_lakes = FALSE AND last_updated < $1;
                        """,
                        vessel_cutoff,
                    )
        except Exception as e:
            logger.warning("DB prune cycle failed: %s", e)

    async def close(self):
        if self.pool:
            await self.pool.close()
            self.pool = None
