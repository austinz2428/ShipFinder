#!/usr/bin/env python3
"""
ShipFinder // Scheduled Open Waters AIS Ingest Script
Runs in GitHub Actions or locally.
Fetches live Great Lakes + global corridor vessels from Open Waters AIS
(with polite rate-limit pacing and optional Cloud Relay fallback),
merges with existing fleet, and writes static public/vessels.json.
"""

import asyncio
import json
import logging
import os
import sys
import time
from datetime import datetime, timezone

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

from maritime_shared import (  # noqa: E402
    DEFAULT_PAGES_SEED_URL,
    OPENWATERS_GLOBAL_BOXES,
    OPENWATERS_GL_BOXES,
    OPENWATERS_REST_URL,
    OPENWATERS_USER_AGENT,
    OPENWATERS_WS_URL,
    apply_gl_spec_enrichment,
    clean_track,
    detect_strait_or_lake,
    is_valid_coord,
    load_seed_snapshot,
    normalize_ts,
    process_openwaters_event,
    process_openwaters_feature,
    prune_stale_vessels,
)

logging.basicConfig(level=logging.INFO, format="[%(asctime)s] %(levelname)s: %(message)s")
logger = logging.getLogger("AISUpdater")

DEFAULT_RELAY_URL = "https://shipfinder-relay.onrender.com"
OPENWATERS_TOKEN = os.environ.get("OPENWATERS_API_KEY", "").strip()
RELAY_URL = os.environ.get("SHIPFINDER_RELAY_URL", DEFAULT_RELAY_URL).strip().rstrip("/")
PAGES_SEED_URL = os.environ.get("SHIPFINDER_SEED_URL", DEFAULT_PAGES_SEED_URL).strip()

# Duration for short Great Lakes WebSocket catch-up after REST snapshot (seconds)
LISTEN_DURATION_SECONDS = int(os.environ.get("AIS_LISTEN_SECONDS", "25"))
CONNECT_TIMEOUT_SECONDS = int(os.environ.get("AIS_CONNECT_TIMEOUT", "30"))
MAX_VESSEL_AGE_HOURS = int(os.environ.get("AIS_MAX_AGE_HOURS", str(int(os.environ.get("AIS_MAX_AGE_DAYS", "2")) * 18)))
GL_MAX_AGE_HOURS = int(os.environ.get("AIS_GL_MAX_AGE_HOURS", "24"))
UNDERWAY_MAX_AGE_MINUTES = int(os.environ.get("AIS_UNDERWAY_MAX_AGE_MINUTES", "45"))

OUTPUT_DIR = os.path.join(ROOT_DIR, "public")
JSON_OUTPUT = os.path.join(OUTPUT_DIR, "vessels.json")
SNAPSHOT_FALLBACK = os.path.join(OUTPUT_DIR, "fleet_snapshot.json")


def load_existing_fleet():
    return load_seed_snapshot(
        local_paths=[JSON_OUTPUT, SNAPSHOT_FALLBACK],
        remote_url=PAGES_SEED_URL,
        logger=logger,
    )


async def _fetch_openwaters_rest(session, fleet, boxes, label, delay_s=2.2):
    updated_mmsi = set()
    for s, w, n, e in boxes:
        url = f"{OPENWATERS_REST_URL}?bbox={s},{w},{n},{e}"
        try:
            for attempt in range(2):
                async with session.get(url) as resp:
                    if resp.status == 429:
                        retry_after = float(resp.headers.get("Retry-After", "10") or 10)
                        wait_s = min(max(retry_after, 3.0), 25.0)
                        if attempt == 0:
                            logger.warning("[%s] Open Waters HTTP 429 on bbox=%s,%s,%s,%s; waiting %.0fs and retrying once.", label, s, w, n, e, wait_s)
                            await asyncio.sleep(wait_s)
                            continue
                        logger.warning("[%s] Open Waters HTTP 429 again on bbox=%s,%s,%s,%s; skipping.", label, s, w, n, e)
                        break
                    if resp.status != 200:
                        logger.warning("[%s] Open Waters HTTP %d on bbox=%s,%s,%s,%s", label, resp.status, s, w, n, e)
                        break
                    payload = await resp.json()
                    for feat in payload.get("features") or ():
                        mmsi = process_openwaters_feature(feat, fleet)
                        if mmsi is not None:
                            updated_mmsi.add(mmsi)
                    break
        except Exception as err:
            logger.warning("[%s] Open Waters REST error on bbox=%s,%s,%s,%s: %s", label, s, w, n, e, err)
        await asyncio.sleep(delay_s)
    logger.info("[%s] REST snapshot updated %d vessels.", label, len(updated_mmsi))
    return updated_mmsi


async def fetch_openwaters_ais(fleet):
    """Fetch fresh Great Lakes + global shipping corridors via Open Waters AIS REST + brief GL WS listen."""
    import aiohttp

    headers = {"User-Agent": OPENWATERS_USER_AGENT}
    if OPENWATERS_TOKEN:
        headers["Authorization"] = f"Bearer {OPENWATERS_TOKEN}"

    updated_mmsi = set()
    timeout = aiohttp.ClientTimeout(total=25, connect=12)
    async with aiohttp.ClientSession(timeout=timeout, headers=headers) as session:
        updated_mmsi |= await _fetch_openwaters_rest(session, fleet, OPENWATERS_GL_BOXES, "GL-REST", delay_s=2.0)
        updated_mmsi |= await _fetch_openwaters_rest(session, fleet, OPENWATERS_GLOBAL_BOXES, "Global-REST", delay_s=2.2)

        listen_secs = min(40, max(0, LISTEN_DURATION_SECONDS))
        if listen_secs > 0:
            ws_events = 0
            try:
                async with session.ws_connect(OPENWATERS_WS_URL, heartbeat=20.0, timeout=CONNECT_TIMEOUT_SECONDS) as ws:
                    await ws.send_str(json.dumps({"type": "subscribe", "bbox": OPENWATERS_GL_BOXES}))
                    t0 = time.time()
                    while (time.time() - t0) < listen_secs:
                        try:
                            msg = await asyncio.wait_for(ws.receive(), timeout=5.0)
                        except asyncio.TimeoutError:
                            continue
                        if msg.type != aiohttp.WSMsgType.TEXT:
                            if msg.type in (aiohttp.WSMsgType.CLOSE, aiohttp.WSMsgType.CLOSED, aiohttp.WSMsgType.ERROR):
                                break
                            continue
                        try:
                            data = json.loads(msg.data)
                        except Exception:
                            continue
                        if data.get("type") == "error":
                            logger.warning("[GL-WS] Open Waters error: %s", data.get("error"))
                            break
                        mmsi = process_openwaters_event(data, fleet)
                        if mmsi is not None:
                            ws_events += 1
                            updated_mmsi.add(mmsi)
                logger.info("[GL-WS] Live catch-up processed %d events.", ws_events)
            except Exception as err:
                logger.warning("[GL-WS] Open Waters WebSocket catch-up skipped: %s", err)

    return len(updated_mmsi), len(updated_mmsi)


async def sync_from_relay(fleet, wait_if_sleeping=True):
    """Pull recent (<24h) live positions and GPS trails from the cloud relay."""
    if not RELAY_URL:
        return 0

    import aiohttp

    logger.info("Checking Cloud Relay for accumulated fleet/trails: %s", RELAY_URL)
    now_ts = time.time()
    timeout = aiohttp.ClientTimeout(total=30, connect=15)

    try:
        async with aiohttp.ClientSession(timeout=timeout) as session:
            awake = False
            health_data = {}
            attempts = 10 if wait_if_sleeping else 1
            for idx in range(attempts):
                try:
                    req_timeout = 10 if wait_if_sleeping else 5
                    async with session.get(f"{RELAY_URL}/health", timeout=aiohttp.ClientTimeout(total=req_timeout)) as resp:
                        if resp.status == 200:
                            health_data = await resp.json()
                            awake = True
                            break
                except Exception:
                    pass
                if idx + 1 < attempts:
                    await asyncio.sleep(5.0)

            if not awake:
                if wait_if_sleeping:
                    logger.error("Cloud Relay %s did not respond to /health wake-up.", RELAY_URL)
                else:
                    logger.info("Cloud Relay appears asleep; skipping optional harvest since Open Waters AIS succeeded.")
                return 0

            uptime = float(health_data.get("uptime_seconds", 0) or 0)
            if wait_if_sleeping and uptime < 20.0:
                wait_sec = min(20.0, 20.0 - uptime)
                logger.info("Relay just booted (uptime=%.1fs). Waiting %.1fs for live AIS ingest...", uptime, wait_sec)
                await asyncio.sleep(wait_sec)

            async with session.get(f"{RELAY_URL}/api/vessels", timeout=aiohttp.ClientTimeout(total=30)) as resp:
                if resp.status != 200:
                    logger.error("Cloud Relay /api/vessels returned HTTP %d", resp.status)
                    return 0
                raw = await resp.json()

            relay_list = raw if isinstance(raw, list) else raw.get("vessels", [])
            updated_count = 0
            recent_cutoff = now_ts - 86400

            for rv in relay_list:
                if not isinstance(rv, dict):
                    continue
                mmsi_val = rv.get("mmsi")
                if not mmsi_val or not is_valid_coord(rv.get("lat"), rv.get("lon")):
                    continue
                try:
                    mmsi = int(mmsi_val)
                except (ValueError, TypeError):
                    continue

                r_ts = normalize_ts(rv.get("last_updated"))
                if r_ts < recent_cutoff:
                    continue

                existing = fleet.get(mmsi)
                existing_ts = normalize_ts(existing.get("last_updated")) if existing else 0.0
                rv_track = clean_track(rv.get("track"))
                ex_track = clean_track(existing.get("track")) if existing else None

                has_newer_pos = existing is None or r_ts > existing_ts + 1.0
                has_richer_track = rv_track is not None and len(rv_track) > len(ex_track or [])
                if not has_newer_pos and not has_richer_track:
                    continue

                merged = dict(existing) if existing else {}
                if has_newer_pos:
                    merged.update(rv)
                    merged["mmsi"] = mmsi
                    merged["last_updated"] = r_ts
                if rv_track and (has_richer_track or not ex_track):
                    merged["track"] = rv_track
                elif ex_track:
                    merged["track"] = ex_track

                strait_name, lake_name = detect_strait_or_lake(float(merged["lat"]), float(merged["lon"]))
                merged["strait"] = strait_name
                if lake_name:
                    merged["lake"] = lake_name
                else:
                    merged.pop("lake", None)
                apply_gl_spec_enrichment(merged, mmsi)

                fleet[mmsi] = merged
                updated_count += 1

            logger.info("Cloud Relay sync merged %d recent (<24h) live vessel/track updates.", updated_count)
            return updated_count
    except Exception as e:
        logger.error("Cloud Relay sync failed: %s", e)
        return 0


def save_fleet(fleet):
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    fleet = prune_stale_vessels(
        fleet,
        max_age_hours=MAX_VESSEL_AGE_HOURS,
        gl_max_age_hours=GL_MAX_AGE_HOURS,
        underway_max_age_minutes=UNDERWAY_MAX_AGE_MINUTES,
        logger=logger,
    )

    if len(fleet) > 80000:
        sorted_items = sorted(fleet.values(), key=lambda x: normalize_ts(x.get("last_updated")), reverse=True)[:80000]
        fleet = {v["mmsi"]: v for v in sorted_items}

    vessels_list = []
    for mmsi, v in fleet.items():
        vessel_obj = {
            "mmsi": v.get("mmsi", mmsi),
            "name": v.get("name", f"VESSEL-{mmsi}"),
            "lat": v.get("lat", 0.0),
            "lon": v.get("lon", 0.0),
            "sog": v.get("sog", 0.0),
            "cog": v.get("cog", 0.0),
            "heading": v.get("heading", v.get("cog", 0.0)),
            "type": v.get("type", "Commercial Vessel"),
            "flag": v.get("flag", "International"),
            "length": v.get("length", 180),
            "width": v.get("width", 28),
            "draft": v.get("draft", 8.0),
            "destination": v.get("destination", "EN ROUTE"),
            "strait": v.get("strait", "High Seas"),
            "ais_status": v.get("ais_status", "LIVE"),
            "nav_status": v.get("nav_status", "Underway using engine" if (v.get("sog", 0) >= 0.5) else "Moored / At anchor"),
            "time_utc": v.get("time_utc", now_iso),
            "last_updated": v.get("last_updated", time.time()),
        }
        if v.get("lake"):
            vessel_obj["lake"] = v["lake"]
        if v.get("rank"):
            vessel_obj["rank"] = v["rank"]
        if v.get("is_great_lakes"):
            vessel_obj["is_great_lakes"] = True
        if v.get("protected"):
            vessel_obj["protected"] = True
        if v.get("imo"):
            vessel_obj["imo"] = v["imo"]
        if v.get("call_sign"):
            vessel_obj["call_sign"] = v["call_sign"]
        for extra_key in ("flag_code", "source", "station", "to_bow", "to_stern", "to_port", "to_starboard"):
            if v.get(extra_key) is not None and v.get(extra_key) != "":
                vessel_obj[extra_key] = v[extra_key]
        cleaned_track = clean_track(v.get("track"))
        if cleaned_track:
            vessel_obj["track"] = cleaned_track
        vessels_list.append(vessel_obj)

    output_data = {
        "last_updated": now_iso,
        "total_tracked": len(vessels_list),
        "vessels": vessels_list,
    }
    with open(JSON_OUTPUT, "w", encoding="utf-8") as f:
        json.dump(output_data, f, separators=(",", ":"))
    logger.info("Wrote %d vessels to %s (Size: %.2f MB)",
                len(vessels_list), JSON_OUTPUT, os.path.getsize(JSON_OUTPUT) / (1024 * 1024))


async def main():
    logger.info("Starting ShipFinder automated AIS update...")
    fleet = load_existing_fleet()

    _, direct_updated = await fetch_openwaters_ais(fleet)
    fresh_cutoff = time.time() - (MAX_VESSEL_AGE_HOURS * 3600)
    recent_count = sum(1 for v in fleet.values() if normalize_ts(v.get("last_updated")) >= fresh_cutoff)

    need_fallback = direct_updated < 100 or recent_count < 2500
    relay_updated = await sync_from_relay(fleet, wait_if_sleeping=need_fallback)

    total_updated = direct_updated + relay_updated
    if total_updated == 0:
        if len(fleet) >= 500:
            logger.warning("0 new live AIS updates right now; writing seeded snapshot (%d vessels) so site deploy still succeeds.", len(fleet))
            save_fleet(fleet)
            return
        logger.error("FAILED: 0 live vessel updates received and seeded fleet is too small (%d).", len(fleet))
        if os.environ.get("AIS_STRICT_FAIL", "0").strip() == "1":
            sys.exit(1)
        return

    save_fleet(fleet)
    logger.info("ShipFinder automated AIS update complete! (direct=%d, relay=%d)", direct_updated, relay_updated)


if __name__ == "__main__":
    asyncio.run(main())
