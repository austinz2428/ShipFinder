import asyncio
import json
import logging
import os
import time
import urllib.parse
import urllib.request
from aiohttp import ClientSession, ClientTimeout, WSMsgType, web

from db import DatabaseStore
from maritime_shared import (
    GREAT_LAKES_BOXES,
    NAV_STATUS_MAP,
    SUBSCRIPTION_BOXES,
    apply_gl_spec_enrichment,
    detect_strait_or_lake,
    get_country_from_mmsi,
    is_great_lakes_vessel,
    is_valid_coord,
    map_ship_type,
    normalize_ts,
    process_ais_payload,
    seed_legends_into_fleet,
)

logging.basicConfig(level=logging.INFO, format="[%(asctime)s] %(levelname)s: %(message)s")
logger = logging.getLogger("AISServer")

PORT = int(os.environ.get("PORT", "8080"))
HOST = os.environ.get("HOST", "0.0.0.0")
DEFAULT_API_KEY = "484c88f1a086340afa5fb60ee9e90163176b739c"
API_KEY = os.environ.get("AISSTREAM_API_KEY", "").strip() or DEFAULT_API_KEY
AISSTREAM_URL = "wss://stream.aisstream.io/v0/stream"
DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
DB_FLUSH_SECONDS = int(os.environ.get("DB_FLUSH_SECONDS", "10"))
VESSELFINDER_API_KEY = os.environ.get("VESSELFINDER_API_KEY", "").strip()
VESSELFINDER_POLL_SECONDS = int(os.environ.get("VESSELFINDER_POLL_SECONDS", "120"))
MAX_VESSEL_AGE_DAYS = int(os.environ.get("AIS_MAX_AGE_DAYS", "7"))

START_TIME = time.time()
vessels_db = {}
connected_clients = set()
client_viewports = {}  # ws -> (min_lat, max_lat, min_lon, max_lon)
update_batch = {}  # mmsi -> vessel dict for buffered broadcast
db_store = DatabaseStore()

CORS_HEADERS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
}


def get_active_alerts():
    alerts = []
    seen_mmsi = set()
    for v in vessels_db.values():
        name = v.get("name")
        mmsi = v.get("mmsi")
        if not name or not mmsi or mmsi in seen_mmsi:
            continue
        sog = float(v.get("sog", 0) or 0)
        nav = str(v.get("nav_status", "")).lower()
        strait = str(v.get("strait", "") or "")
        vtype = str(v.get("type", "Commercial"))

        # 1. Critical: Restricted manoeuvrability, not under command, aground
        if "restricted" in nav or "not under command" in nav or "aground" in nav:
            seen_mmsi.add(mmsi)
            alerts.append({
                "id": f"alert-{mmsi}",
                "mmsi": mmsi,
                "vessel": name,
                "level": "CRIT",
                "title": "RESTRICTED MANEUVER",
                "details": f"{name} ({vtype}) navigating with restricted manoeuvrability in {strait or 'fairway'}",
                "time": "Active",
                "lat": v.get("lat"),
                "lon": v.get("lon"),
                "strait": strait,
                "sog": sog,
            })
            if len(alerts) >= 8:
                break
        # 2. Warning: Speed drop / stopped in active shipping fairway
        elif strait and strait != "High Seas" and sog < 0.6 and "underway" in nav:
            seen_mmsi.add(mmsi)
            alerts.append({
                "id": f"alert-{mmsi}",
                "mmsi": mmsi,
                "vessel": name,
                "level": "WARN",
                "title": f"SPEED DROP · {sog:.1f} KN",
                "details": f"{name} reported near-zero speed while underway in {strait}",
                "time": "Active",
                "lat": v.get("lat"),
                "lon": v.get("lon"),
                "strait": strait,
                "sog": sog,
            })
            if len(alerts) >= 8:
                break
        # 3. Warning/Info: High transit speed in restricted fairway
        elif strait and strait != "High Seas" and 16.5 < sog < 50.0:
            seen_mmsi.add(mmsi)
            alerts.append({
                "id": f"alert-{mmsi}",
                "mmsi": mmsi,
                "vessel": name,
                "level": "WARN" if sog > 18.0 else "INFO",
                "title": f"HIGH SPEED · {sog:.1f} KN",
                "details": f"{name} navigating at high velocity through {strait}",
                "time": "Active",
                "lat": v.get("lat"),
                "lon": v.get("lon"),
                "strait": strait,
                "sog": sog,
            })
            if len(alerts) >= 8:
                break

    return alerts[:6]


def init_global_fleet():
    fleet = {}
    base_dir = os.path.dirname(os.path.abspath(__file__))
    candidates = [
        os.path.join(base_dir, "public", "vessels.json"),
        os.path.join(base_dir, "public", "fleet_snapshot.json"),
    ]
    skip_prefixes = ("YACHT-", "TUG RIVER-", "ATLANTIC-", "CARGO-", "VESSEL-3000")

    for c in candidates:
        if os.path.exists(c):
            try:
                with open(c, "r", encoding="utf-8") as f:
                    raw = json.load(f)
                vlist = raw.get("vessels", []) if isinstance(raw, dict) else raw
                if isinstance(vlist, list):
                    for v in vlist:
                        mmsi = v.get("mmsi")
                        lat = v.get("lat")
                        lon = v.get("lon")
                        name = (v.get("name") or "").upper()
                        if not mmsi or not is_valid_coord(lat, lon):
                            continue
                        if name.startswith(skip_prefixes):
                            continue
                        if "last_updated" not in v:
                            v["last_updated"] = time.time()
                        fleet[int(mmsi)] = v
                logger.info("Loaded %d genuine vessels from snapshot %s", len(fleet), os.path.basename(c))
                break
            except Exception as e:
                logger.warning("Error loading snapshot %s: %s", c, e)

    seed_legends_into_fleet(fleet)

    # Prune old non-protected records on boot when enough recent vessels are available
    cutoff = time.time() - (MAX_VESSEL_AGE_DAYS * 86400)
    fresh = {k: v for k, v in fleet.items() if v.get("protected") or normalize_ts(v.get("last_updated")) >= cutoff}
    if len(fresh) >= 2500:
        pruned = len(fleet) - len(fresh)
        if pruned > 0:
            logger.info("Pruned %d stale (>%dd) snapshot records on startup.", pruned, MAX_VESSEL_AGE_DAYS)
        fleet = fresh

    return fleet


vessels_db = init_global_fleet()


def _evict_if_full():
    """Keep vessels_db bounded for 512MB cloud free tier while protecting Great Lakes ships."""
    if len(vessels_db) <= 25000:
        return
    evictable = [
        k for k, item in vessels_db.items()
        if not item.get("protected") and not is_great_lakes_vessel(item)
    ]
    if evictable:
        oldest = min(evictable, key=lambda k: normalize_ts(vessels_db[k].get("last_updated")))
    else:
        oldest = min(vessels_db.keys(), key=lambda k: normalize_ts(vessels_db[k].get("last_updated")))
    del vessels_db[oldest]


# High-efficiency batch broadcaster (flushes every 250ms, supports per-client viewport filtering)
async def _send_chunked(clients, vessels):
    chunk_size = 200
    for i in range(0, len(vessels), chunk_size):
        chunk = vessels[i:i + chunk_size]
        msg_str = json.dumps({
            "type": "VESSEL_BATCH",
            "count": len(chunk),
            "vessels": chunk,
        })
        stale = []
        for client in clients:
            try:
                if not client.closed:
                    await client.send_str(msg_str)
            except Exception:
                stale.append(client)
        for c in stale:
            connected_clients.discard(c)
            client_viewports.pop(c, None)


async def batch_broadcast_worker():
    while True:
        await asyncio.sleep(0.25)
        if update_batch and connected_clients:
            batch_list = list(update_batch.values())
            update_batch.clear()

            global_clients = [c for c in list(connected_clients) if c not in client_viewports]
            viewport_clients = [c for c in list(connected_clients) if c in client_viewports]

            if global_clients:
                await _send_chunked(global_clients, batch_list)

            for client in viewport_clients:
                bounds = client_viewports.get(client)
                if not bounds:
                    continue
                min_lat, max_lat, min_lon, max_lon = bounds
                filtered = [
                    v for v in batch_list
                    if min_lat <= v.get("lat", -999) <= max_lat and min_lon <= v.get("lon", -999) <= max_lon
                ]
                if filtered:
                    await _send_chunked([client], filtered)


async def db_flush_worker():
    """Flush batched vessel updates to Supabase Postgres every DB_FLUSH_SECONDS."""
    while True:
        await asyncio.sleep(DB_FLUSH_SECONDS)
        if db_store.enabled:
            await db_store.flush_dirty(vessels_db)


async def db_prune_worker():
    """Periodically prune 48h+ track history and 7d+ stale vessels to stay inside Supabase free quota."""
    while True:
        await asyncio.sleep(1800)
        if db_store.enabled:
            await db_store.prune_old_records()


async def aisstream_worker(boxes, label="Global"):
    """Persistent aiohttp WebSocket consumer for a set of AISStream bounding boxes."""
    timeout = ClientTimeout(total=None, sock_connect=45)
    async with ClientSession(timeout=timeout) as session:
        while True:
            try:
                logger.info("[%s] Connecting to AISStream.io: %s", label, AISSTREAM_URL)
                async with session.ws_connect(AISSTREAM_URL, heartbeat=20.0, timeout=45) as ws:
                    subscription = {
                        "APIKey": API_KEY,
                        "BoundingBoxes": boxes,
                    }
                    await ws.send_str(json.dumps(subscription))
                    logger.info("[%s] Subscribed to %d maritime bounding boxes.", label, len(boxes))

                    async for msg in ws:
                        if msg.type not in (WSMsgType.TEXT, WSMsgType.BINARY):
                            if msg.type in (WSMsgType.CLOSE, WSMsgType.CLOSED, WSMsgType.ERROR):
                                break
                            continue

                        raw_data = msg.data
                        if isinstance(raw_data, bytes):
                            raw_data = raw_data.decode("utf-8", errors="ignore")

                        try:
                            data = json.loads(raw_data)
                        except Exception:
                            continue

                        try:
                            mmsi = process_ais_payload(data, vessels_db, update_batch=update_batch)
                        except RuntimeError as err:
                            logger.warning("[%s] %s", label, err)
                            break

                        if mmsi is not None:
                            db_store.mark_dirty(mmsi)
                            _evict_if_full()

            except asyncio.CancelledError:
                raise
            except Exception as e:
                logger.warning("[%s] AISStream connection error: %s. Reconnecting in 5s...", label, e)
                await asyncio.sleep(5)


async def vesselfinder_api_worker():
    """Optional poller for VesselFinder paid API (enabled only when VESSELFINDER_API_KEY is set)."""
    if not VESSELFINDER_API_KEY:
        return

    logger.info("VesselFinder API key detected — enabling live satellite/coastal Great Lakes sync every %ds.", VESSELFINDER_POLL_SECONDS)
    timeout = ClientTimeout(total=30)
    async with ClientSession(timeout=timeout) as session:
        while True:
            try:
                url = f"https://api.vesselfinder.com/livedata?userkey={urllib.parse.quote(VESSELFINDER_API_KEY)}&interval=360"
                async with session.get(url) as resp:
                    if resp.status == 200:
                        items = await resp.json()
                        if isinstance(items, list):
                            now_ts = time.time()
                            updated = 0
                            for entry in items:
                                ais = entry.get("AIS") if isinstance(entry, dict) else None
                                if not isinstance(ais, dict):
                                    continue
                                mmsi = ais.get("MMSI")
                                lat = ais.get("LATITUDE")
                                lon = ais.get("LONGITUDE")
                                if not mmsi or not is_valid_coord(lat, lon):
                                    continue
                                try:
                                    mmsi = int(mmsi)
                                except (ValueError, TypeError):
                                    continue
                                cur_lat = round(float(lat), 5)
                                cur_lon = round(float(lon), 5)
                                strait_name, lake_name = detect_strait_or_lake(cur_lat, cur_lon)
                                existing = vessels_db.get(mmsi, {})
                                sog = round(float(ais.get("SOG") or 0.0), 1)
                                cog = round(float(ais.get("COG") or 0.0), 1)
                                heading = round(float(ais.get("HEADING") or cog), 1)
                                if heading >= 360:
                                    heading = cog
                                rec = {
                                    **existing,
                                    "mmsi": mmsi,
                                    "imo": ais.get("IMO") or existing.get("imo", 0),
                                    "name": (ais.get("NAME") or existing.get("name") or f"VESSEL-{mmsi}").strip(),
                                    "flag": get_country_from_mmsi(mmsi),
                                    "type": map_ship_type(ais.get("TYPE")) if ais.get("TYPE") else existing.get("type", "Cargo Ship"),
                                    "lat": cur_lat,
                                    "lon": cur_lon,
                                    "sog": sog,
                                    "cog": cog,
                                    "heading": heading,
                                    "draft": round(float(ais.get("DRAUGHT") or existing.get("draft", 8.5)), 1),
                                    "destination": (ais.get("DESTINATION") or existing.get("destination") or "EN ROUTE").strip(),
                                    "nav_status": NAV_STATUS_MAP.get(ais.get("NAVSTAT"), "Underway" if sog >= 0.5 else "Moored"),
                                    "strait": strait_name,
                                    "ais_status": "LIVE",
                                    "last_updated": now_ts,
                                    "time_utc": ais.get("TIMESTAMP") or existing.get("time_utc", ""),
                                }
                                if lake_name:
                                    rec["lake"] = lake_name
                                else:
                                    rec.pop("lake", None)
                                apply_gl_spec_enrichment(rec, mmsi)
                                vessels_db[mmsi] = rec
                                update_batch[mmsi] = rec
                                db_store.mark_dirty(mmsi)
                                updated += 1
                            if updated:
                                logger.info("[VesselFinder] Synced %d live vessels.", updated)
            except asyncio.CancelledError:
                raise
            except Exception as e:
                logger.warning("[VesselFinder] Poll error: %s", e)

            await asyncio.sleep(VESSELFINDER_POLL_SECONDS)


# --- HTTP Endpoints ---
async def handle_options(request):
    return web.Response(headers=CORS_HEADERS)


async def handle_health(request):
    gl_count = sum(1 for v in vessels_db.values() if is_great_lakes_vessel(v))
    return web.json_response({
        "status": "online",
        "service": "ShipFinder 3D Tactical Cloud Relay",
        "tracked_vessels": len(vessels_db),
        "great_lakes_vessels": gl_count,
        "connected_clients": len(connected_clients),
        "database": db_store.status_label(),
        "uptime_seconds": round(time.time() - START_TIME, 1),
        "version": "2.4.0",
    }, headers=CORS_HEADERS)


async def handle_get_vessels(request):
    region = (request.query.get("region") or "").strip().lower()
    min_lat = request.query.get("minLat")
    max_lat = request.query.get("maxLat")
    min_lon = request.query.get("minLon")
    max_lon = request.query.get("maxLon")
    limit = int(request.query.get("limit", 0))

    if region in ("great_lakes", "great-lakes", "gl"):
        filtered = [v for v in vessels_db.values() if is_great_lakes_vessel(v)]
        filtered.sort(key=lambda v: normalize_ts(v.get("last_updated")), reverse=True)
        if limit > 0:
            filtered = filtered[:limit]
        return web.json_response({
            "vessels": filtered,
            "total": len(vessels_db),
            "in_view": len(filtered),
            "last_updated": time.time(),
        }, headers=CORS_HEADERS)

    if min_lat and max_lat and min_lon and max_lon:
        try:
            min_lat_f, max_lat_f = float(min_lat), float(max_lat)
            min_lon_f, max_lon_f = float(min_lon), float(max_lon)
            query_limit = limit if limit > 0 else 5000

            filtered = None
            if db_store.enabled:
                filtered = await db_store.query_bbox(min_lat_f, max_lat_f, min_lon_f, max_lon_f, limit=query_limit)

            if filtered is None:
                filtered = [
                    v for v in vessels_db.values()
                    if min_lat_f <= v.get("lat", -999) <= max_lat_f and min_lon_f <= v.get("lon", -999) <= max_lon_f
                ]
                if limit > 0:
                    filtered = filtered[:limit]

            return web.json_response({
                "vessels": filtered,
                "total": len(vessels_db),
                "in_view": len(filtered),
                "source": db_store.status_label(),
                "last_updated": time.time(),
            }, headers=CORS_HEADERS)
        except ValueError:
            pass

    res_list = list(vessels_db.values())
    if limit > 0:
        res_list = res_list[:limit]
    return web.json_response(res_list, headers=CORS_HEADERS)


async def handle_get_great_lakes(request):
    """Dedicated endpoint returning all tracked Great Lakes & St. Lawrence Seaway vessels."""
    gl = [v for v in vessels_db.values() if is_great_lakes_vessel(v)]
    gl.sort(key=lambda v: normalize_ts(v.get("last_updated")), reverse=True)
    return web.json_response({
        "vessels": gl,
        "count": len(gl),
        "total_tracked": len(vessels_db),
        "last_updated": time.time(),
    }, headers=CORS_HEADERS)


async def handle_get_vessel_by_mmsi(request):
    mmsi = int(request.match_info.get("mmsi", 0))
    v = vessels_db.get(mmsi)
    if v:
        return web.json_response(v, headers=CORS_HEADERS)
    return web.json_response({"error": "Not found"}, status=404, headers=CORS_HEADERS)


async def handle_get_vessel_track(request):
    """Return multi-day historical voyage trail from Supabase PostGIS (or RAM track fallback)."""
    try:
        mmsi = int(request.match_info.get("mmsi", 0))
    except (ValueError, TypeError):
        return web.json_response({"error": "Invalid MMSI"}, status=400, headers=CORS_HEADERS)

    try:
        hours = int(request.query.get("hours", 48))
    except (ValueError, TypeError):
        hours = 48

    history = None
    if db_store.enabled:
        history = await db_store.query_vessel_track(mmsi, hours=hours)

    if history:
        track = [[pt["lat"], pt["lon"]] for pt in history]
        return web.json_response({
            "mmsi": mmsi,
            "hours": hours,
            "track": track,
            "history": history,
            "source": db_store.status_label(),
        }, headers=CORS_HEADERS)

    v = vessels_db.get(mmsi)
    mem_track = v.get("track", []) if v else []
    return web.json_response({
        "mmsi": mmsi,
        "hours": hours,
        "track": mem_track,
        "history": [],
        "source": "memory",
    }, headers=CORS_HEADERS)


photo_cache = {}
TYPE_DEFAULT_PHOTOS = {
    "Tanker": "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80",
    "Cargo Ship": "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=800&q=80",
    "Pleasure Craft": "https://images.unsplash.com/photo-1569263979104-865ab7cd8d17?auto=format&fit=crop&w=800&q=80",
    "Tug / Tow": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    "Fishing": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "Passenger": "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80",
}


async def handle_get_vessel_photo(request):
    name = request.query.get("name", "").strip()
    vtype = request.query.get("type", "Cargo Ship").strip()

    if name in photo_cache:
        return web.json_response(photo_cache[name], headers=CORS_HEADERS)

    clean_name = name.replace("MV ", "").replace("SS ", "").strip().title()
    queries = [
        f"MV {clean_name}",
        clean_name,
        f"{clean_name} (ship)",
        f"SS {clean_name}",
    ]

    photo_url = None
    loop = asyncio.get_event_loop()

    def search_wiki():
        for q in queries:
            url = f"https://en.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(q)}&prop=pageimages&format=json&pithumbsize=800"
            req = urllib.request.Request(url, headers={"User-Agent": "ShipFinderTactical/1.0"})
            try:
                with urllib.request.urlopen(req, timeout=2.5) as res:
                    data = json.loads(res.read().decode("utf-8"))
                    pages = data.get("query", {}).get("pages", {})
                    for _, p in pages.items():
                        if "thumbnail" in p:
                            return p["thumbnail"]["source"]
            except Exception:
                pass
        return None

    try:
        photo_url = await loop.run_in_executor(None, search_wiki)
    except Exception:
        pass

    source = "Wikimedia Commons" if photo_url else "Maritime Fleet Archive"
    if not photo_url:
        for k, v in TYPE_DEFAULT_PHOTOS.items():
            if k.lower() in vtype.lower():
                photo_url = v
                break
        if not photo_url:
            photo_url = TYPE_DEFAULT_PHOTOS["Cargo Ship"]

    result = {
        "name": name,
        "photo_url": photo_url,
        "source": source,
    }
    photo_cache[name] = result
    return web.json_response(result, headers=CORS_HEADERS)


async def handle_get_stats(request):
    current_alerts = get_active_alerts()
    gl_count = sum(1 for v in vessels_db.values() if is_great_lakes_vessel(v))
    return web.json_response({
        "wait_vsl": 14,
        "dwell_hrs": 6,
        "clear_hrs": 3,
        "delta_hrs": 2,
        "active_alerts": len(current_alerts),
        "total_tracked": len(vessels_db),
        "great_lakes_tracked": gl_count,
    }, headers=CORS_HEADERS)


async def handle_get_alerts(request):
    return web.json_response(get_active_alerts(), headers=CORS_HEADERS)


async def websocket_handler(request):
    ws = web.WebSocketResponse(heartbeat=25.0, max_msg_size=4 * 1024 * 1024)
    await ws.prepare(request)
    connected_clients.add(ws)
    logger.info("Client connected. Total clients: %d", len(connected_clients))

    # Prioritize all Great Lakes & St. Lawrence vessels first + recent global fleet (chunked < 1MB)
    try:
        all_sorted = sorted(vessels_db.values(), key=lambda v: normalize_ts(v.get("last_updated")), reverse=True)
        gl_vessels = [v for v in all_sorted if is_great_lakes_vessel(v)]
        other_vessels = [v for v in all_sorted if not is_great_lakes_vessel(v)]

        prioritized = gl_vessels + other_vessels[:1800]
        initial_sample = prioritized[:500]
        await ws.send_str(json.dumps({
            "type": "SNAPSHOT",
            "vessels": initial_sample,
            "total_tracked": len(vessels_db),
            "alerts": get_active_alerts(),
            "server_time": time.time(),
        }))

        remaining = prioritized[500:]
        for i in range(0, len(remaining), 250):
            chunk = remaining[i:i + 250]
            if not ws.closed:
                await ws.send_str(json.dumps({
                    "type": "VESSEL_BATCH",
                    "count": len(chunk),
                    "vessels": chunk,
                }))
                await asyncio.sleep(0.01)
    except Exception as e:
        logger.warning("Error sending initial snapshot: %s", e)

    try:
        async for msg in ws:
            if msg.type == WSMsgType.TEXT:
                try:
                    payload = json.loads(msg.data)
                    msg_kind = payload.get("type")
                    if msg_kind == "PING":
                        await ws.send_str(json.dumps({"type": "PONG", "ts": time.time()}))
                    elif msg_kind == "VIEWPORT":
                        try:
                            min_lat = float(payload.get("minLat"))
                            max_lat = float(payload.get("maxLat"))
                            min_lon = float(payload.get("minLon"))
                            max_lon = float(payload.get("maxLon"))
                            if (max_lon - min_lon) >= 170.0 or min_lon > max_lon:
                                client_viewports.pop(ws, None)
                            else:
                                pad = 1.5
                                client_viewports[ws] = (
                                    max(-90.0, min_lat - pad),
                                    min(90.0, max_lat + pad),
                                    max(-180.0, min_lon - pad),
                                    min(180.0, max_lon + pad),
                                )
                        except (TypeError, ValueError):
                            client_viewports.pop(ws, None)
                except Exception:
                    pass
    finally:
        connected_clients.discard(ws)
        client_viewports.pop(ws, None)
        logger.info("Client disconnected. Remaining clients: %d", len(connected_clients))
    return ws


def create_app():
    app = web.Application()
    app.router.add_route("OPTIONS", "/{tail:.*}", handle_options)
    app.router.add_get("/", handle_health)
    app.router.add_get("/health", handle_health)
    app.router.add_get("/api/vessels", handle_get_vessels)
    app.router.add_get("/api/great-lakes", handle_get_great_lakes)
    app.router.add_get("/api/vessel/{mmsi}", handle_get_vessel_by_mmsi)
    app.router.add_get("/api/vessel/{mmsi}/track", handle_get_vessel_track)
    app.router.add_get("/api/vessel-photo", handle_get_vessel_photo)
    app.router.add_get("/api/stats", handle_get_stats)
    app.router.add_get("/api/alerts", handle_get_alerts)
    app.router.add_get("/ws", websocket_handler)

    base_dir = os.path.dirname(os.path.abspath(__file__))
    dist_dir = os.path.join(base_dir, "dist")
    if os.path.exists(dist_dir):
        assets_dir = os.path.join(dist_dir, "assets")
        if os.path.exists(assets_dir):
            app.router.add_static("/assets", path=assets_dir, name="assets")

    async def init_db_background(app_instance):
        if not DATABASE_URL:
            return
        ok = await db_store.init(DATABASE_URL)
        if not ok:
            return
        restored = await db_store.load_fleet(max_rows=25000)
        restored_new = 0
        for mmsi, dv in restored.items():
            cur = vessels_db.get(mmsi)
            if cur is None or normalize_ts(dv.get("last_updated")) >= normalize_ts(cur.get("last_updated")):
                vessels_db[mmsi] = dv
                update_batch[mmsi] = dv
                restored_new += 1
        seed_legends_into_fleet(vessels_db)
        await db_store.seed_missing(vessels_db)
        logger.info("Merged %d persistent DB vessels into live fleet (Total RAM: %d).", restored_new, len(vessels_db))
        app_instance["bg_tasks"].append(asyncio.create_task(db_flush_worker()))
        app_instance["bg_tasks"].append(asyncio.create_task(db_prune_worker()))

    async def start_background_tasks(app_instance):
        logger.info("Starting background tasks: Global AISStream, Dedicated Great Lakes AISStream, Broadcaster")
        tasks = [
            asyncio.create_task(aisstream_worker(SUBSCRIPTION_BOXES, "Global")),
            asyncio.create_task(aisstream_worker(GREAT_LAKES_BOXES, "Great Lakes")),
            asyncio.create_task(batch_broadcast_worker()),
            asyncio.create_task(init_db_background(app_instance)),
        ]
        if VESSELFINDER_API_KEY:
            tasks.append(asyncio.create_task(vesselfinder_api_worker()))
        app_instance["bg_tasks"] = tasks

    async def cleanup_background_tasks(app_instance):
        logger.info("Cleaning up background tasks...")
        for task in app_instance.get("bg_tasks", []):
            task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass
        if db_store.enabled:
            await db_store.flush_dirty(vessels_db)
            await db_store.close()

    app.on_startup.append(start_background_tasks)
    app.on_cleanup.append(cleanup_background_tasks)

    return app


async def main():
    port = int(os.environ.get("PORT", "10000" if os.environ.get("RENDER") else "8080"))
    host = os.environ.get("HOST", "0.0.0.0")
    print(f"[BOOT] Binding ShipFinder Cloud Relay to {host}:{port}...", flush=True)

    app = create_app()
    runner = web.AppRunner(app)
    await runner.setup()
    site = web.TCPSite(runner, host, port)
    await site.start()
    print(f"[BOOT] SUCCESS: Server actively listening on http://{host}:{port} (Ready for Render port scan)", flush=True)
    logger.info("ShipFinder Tactical Cloud Relay running on http://%s:%d (Fleet size: %d)", host, port, len(vessels_db))

    try:
        while True:
            await asyncio.sleep(3600)
    finally:
        await runner.cleanup()


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        pass
