import asyncio
import json
import logging
import os
import time
import urllib.parse
import urllib.request
from aiohttp import ClientSession, ClientTimeout, WSMsgType, web

from maritime_shared import (
    DEFAULT_PAGES_SEED_URL,
    GLOBAL_FALLBACK_BOXES,
    GREAT_LAKES_BOXES,
    NAV_STATUS_MAP,
    OPENWATERS_GLOBAL_BOXES,
    OPENWATERS_GL_BOXES,
    OPENWATERS_REST_URL,
    OPENWATERS_USER_AGENT,
    OPENWATERS_WS_URL,
    SUBSCRIPTION_BOXES,
    apply_gl_spec_enrichment,
    detect_strait_or_lake,
    get_country_from_mmsi,
    is_great_lakes_vessel,
    is_valid_coord,
    load_seed_snapshot,
    map_ship_type,
    normalize_ts,
    process_ais_payload,
    process_openwaters_event,
    process_openwaters_feature,
    prune_stale_vessels,
)

logging.basicConfig(level=logging.INFO, format="[%(asctime)s] %(levelname)s: %(message)s")
logger = logging.getLogger("AISServer")

PORT = int(os.environ.get("PORT", "8080"))
HOST = os.environ.get("HOST", "0.0.0.0")
DEFAULT_API_KEY = "484c88f1a086340afa5fb60ee9e90163176b739c"
API_KEY = os.environ.get("AISSTREAM_API_KEY", "").strip() or DEFAULT_API_KEY
AISSTREAM_URL = "wss://stream.aisstream.io/v0/stream"
VESSELFINDER_API_KEY = os.environ.get("VESSELFINDER_API_KEY", "").strip()
VESSELFINDER_POLL_SECONDS = int(os.environ.get("VESSELFINDER_POLL_SECONDS", "120"))
MAX_VESSEL_AGE_HOURS = int(os.environ.get("AIS_MAX_AGE_HOURS", str(int(os.environ.get("AIS_MAX_AGE_DAYS", "2")) * 18)))
GL_MAX_AGE_HOURS = int(os.environ.get("AIS_GL_MAX_AGE_HOURS", "24"))
UNDERWAY_MAX_AGE_MINUTES = int(os.environ.get("AIS_UNDERWAY_MAX_AGE_MINUTES", "45"))
PAGES_SEED_URL = os.environ.get("SHIPFINDER_SEED_URL", DEFAULT_PAGES_SEED_URL).strip()
OPENWATERS_TOKEN = os.environ.get("OPENWATERS_API_KEY", "").strip()
ENABLE_LEGACY_AISSTREAM = os.environ.get("ENABLE_LEGACY_AISSTREAM", "0").strip() == "1"
OW_GL_SYNC_SECONDS = int(os.environ.get("OW_GL_SYNC_SECONDS", "180"))
OW_GLOBAL_SYNC_SECONDS = int(os.environ.get("OW_GLOBAL_SYNC_SECONDS", "600"))

START_TIME = time.time()
vessels_db = {}
connected_clients = set()
client_viewports = {}  # ws -> (min_lat, max_lat, min_lon, max_lon) or None
update_batch = {}  # mmsi -> vessel dict for buffered broadcast

CORS_HEADERS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
}


def get_active_alerts():
    alerts = []
    seen_mmsi = set()
    now_ts = time.time()
    max_age_s = 45 * 60
    for v in vessels_db.values():
        name = v.get("name")
        mmsi = v.get("mmsi")
        if not name or not mmsi or mmsi in seen_mmsi:
            continue
        ts = normalize_ts(v.get("last_updated"))
        if ts <= 0 or (now_ts - ts) > max_age_s:
            continue
        age_mins = max(0, int((now_ts - ts) // 60))
        time_label = "Just now" if age_mins < 2 else f"{age_mins}m ago"
        sog = float(v.get("sog", 0) or 0)
        nav = str(v.get("nav_status", "")).lower()
        strait = str(v.get("strait", "") or "")
        area_label = v.get("lake") or strait or "fairway"
        vtype = str(v.get("type", "Commercial"))

        # 1. Critical: Restricted manoeuvrability, not under command, aground
        if "restricted" in nav or "not under command" in nav or "aground" in nav:
            seen_mmsi.add(mmsi)
            alerts.append((0, -ts, {
                "id": f"alert-{mmsi}",
                "mmsi": mmsi,
                "vessel": name,
                "level": "CRIT",
                "title": "Restricted maneuver",
                "details": f"{name} ({vtype}) reporting {v.get('nav_status') or 'restricted manoeuvrability'} in {area_label}.",
                "time": time_label,
                "lat": v.get("lat"),
                "lon": v.get("lon"),
                "strait": area_label,
                "sog": sog,
            }))
        # 2. Warning: Near-zero speed while explicitly underway in an active shipping fairway
        elif strait and strait != "High Seas" and sog < 0.6 and "underway" in nav:
            seen_mmsi.add(mmsi)
            alerts.append((1, -ts, {
                "id": f"alert-{mmsi}",
                "mmsi": mmsi,
                "vessel": name,
                "level": "WARN",
                "title": f"Speed drop · {sog:.1f} kn",
                "details": f"{name} slowed or drifted at near-zero speed in {area_label}.",
                "time": time_label,
                "lat": v.get("lat"),
                "lon": v.get("lon"),
                "strait": area_label,
                "sog": sog,
            }))
        # 3. Warning/Info: High transit speed in congested fairway
        elif strait and strait != "High Seas" and 16.5 < sog < 45.0:
            seen_mmsi.add(mmsi)
            alerts.append((1 if sog > 18.0 else 2, -ts, {
                "id": f"alert-{mmsi}",
                "mmsi": mmsi,
                "vessel": name,
                "level": "WARN" if sog > 18.0 else "INFO",
                "title": f"High speed · {sog:.1f} kn",
                "details": f"{name} transiting at high speed through {area_label}.",
                "time": time_label,
                "lat": v.get("lat"),
                "lon": v.get("lon"),
                "strait": area_label,
                "sog": sog,
            }))

    alerts.sort(key=lambda item: (item[0], item[1]))
    return [item[2] for item in alerts[:8]]


def init_global_fleet():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    candidates = [
        os.path.join(base_dir, "public", "vessels.json"),
        os.path.join(base_dir, "public", "fleet_snapshot.json"),
    ]
    fleet = load_seed_snapshot(
        local_paths=candidates,
        remote_url=PAGES_SEED_URL,
        logger=logger,
    )
    return prune_stale_vessels(
        fleet,
        max_age_hours=MAX_VESSEL_AGE_HOURS,
        gl_max_age_hours=GL_MAX_AGE_HOURS,
        underway_max_age_minutes=UNDERWAY_MAX_AGE_MINUTES,
        logger=logger,
    )


vessels_db = init_global_fleet()


def _evict_if_full(target_size=80000):
    """Keep vessels_db bounded for 512MB cloud free tier in one fast pass, favoring recent Great Lakes vessels."""
    overflow = len(vessels_db) - target_size
    if overflow <= 0:
        return
    evictable = [
        k for k, item in vessels_db.items()
        if not is_great_lakes_vessel(item)
    ]
    pool = evictable if len(evictable) >= overflow else list(vessels_db.keys())
    pool.sort(key=lambda k: normalize_ts(vessels_db[k].get("last_updated")))
    for k in pool[:overflow]:
        del vessels_db[k]


def _in_viewport(v, bounds):
    """Return True if vessel falls inside (min_lat, max_lat, min_lon, max_lon) bounds."""
    if bounds is None:
        return True
    lat = v.get("lat")
    lon = v.get("lon")
    if lat is None or lon is None:
        return False
    min_lat, max_lat, min_lon, max_lon = bounds
    if not (min_lat <= lat <= max_lat):
        return False
    if min_lon <= max_lon:
        return min_lon <= lon <= max_lon
    # Antimeridian wrap-around
    return lon >= min_lon or lon <= max_lon


def _parse_viewport_bounds(payload):
    """Parse and lightly pad client viewport bounds; return None for global/wide views."""
    if payload.get("clear"):
        return None
    try:
        min_lat = float(payload["minLat"])
        max_lat = float(payload["maxLat"])
        min_lon = float(payload["minLon"])
        max_lon = float(payload["maxLon"])
    except (KeyError, TypeError, ValueError):
        return None

    if (max_lat - min_lat) > 55.0 or (max_lon - min_lon) > 85.0:
        return None

    # Pad bounds slightly so incoming vessels just offscreen update smoothly
    min_lat = max(-90.0, min_lat - 1.5)
    max_lat = min(90.0, max_lat + 1.5)
    min_lon = max(-180.0, min_lon - 2.0)
    max_lon = min(180.0, max_lon + 2.0)
    return (min_lat, max_lat, min_lon, max_lon)


async def _send_chunked_batches(ws, vessel_list):
    """Send vessel list as safe <=250-item WebSocket frames (<120KB each)."""
    for i in range(0, len(vessel_list), 250):
        if ws.closed:
            break
        chunk = vessel_list[i:i + 250]
        await ws.send_str(json.dumps({
            "type": "VESSEL_BATCH",
            "count": len(chunk),
            "vessels": chunk,
        }))
        await asyncio.sleep(0.005)


# High-efficiency batch broadcaster (flushes every 250ms with per-client viewport filtering)
async def batch_broadcast_worker():
    global vessels_db
    last_prune_ts = time.time()
    while True:
        await asyncio.sleep(0.25)
        now_ts = time.time()
        if (now_ts - last_prune_ts) >= 300:
            last_prune_ts = now_ts
            vessels_db = prune_stale_vessels(
                vessels_db,
                max_age_hours=MAX_VESSEL_AGE_HOURS,
                gl_max_age_hours=GL_MAX_AGE_HOURS,
                underway_max_age_minutes=UNDERWAY_MAX_AGE_MINUTES,
                logger=logger,
            )
        if not update_batch or not connected_clients:
            continue

        batch_list = list(update_batch.values())
        update_batch.clear()

        global_clients = []
        scoped_clients = []
        for client in list(connected_clients):
            if client.closed:
                connected_clients.discard(client)
                client_viewports.pop(client, None)
                continue
            if client_viewports.get(client) is None:
                global_clients.append(client)
            else:
                scoped_clients.append(client)

        stale = []
        if global_clients:
            for i in range(0, len(batch_list), 200):
                chunk = batch_list[i:i + 200]
                msg_str = json.dumps({
                    "type": "VESSEL_BATCH",
                    "count": len(chunk),
                    "vessels": chunk,
                })
                for client in global_clients:
                    try:
                        if not client.closed:
                            await client.send_str(msg_str)
                    except Exception:
                        stale.append(client)

        for client in scoped_clients:
            bounds = client_viewports.get(client)
            matched = [v for v in batch_list if _in_viewport(v, bounds)]
            if not matched:
                continue
            try:
                await _send_chunked_batches(client, matched)
            except Exception:
                stale.append(client)

        for c in stale:
            connected_clients.discard(c)
            client_viewports.pop(c, None)


async def openwaters_ws_worker(boxes, label="Great Lakes"):
    """Persistent Open Waters AIS /v1/stream WebSocket for live Great Lakes updates."""
    headers = {"User-Agent": OPENWATERS_USER_AGENT}
    if OPENWATERS_TOKEN:
        headers["Authorization"] = f"Bearer {OPENWATERS_TOKEN}"
    timeout = ClientTimeout(total=None, sock_connect=30)
    async with ClientSession(timeout=timeout, headers=headers) as session:
        while True:
            try:
                logger.info("[%s] Connecting to Open Waters AIS: %s", label, OPENWATERS_WS_URL)
                async with session.ws_connect(OPENWATERS_WS_URL, heartbeat=25.0, timeout=30) as ws:
                    await ws.send_str(json.dumps({"type": "subscribe", "bbox": boxes}))
                    logger.info("[%s] Subscribed to %d Open Waters boxes.", label, len(boxes))
                    async for msg in ws:
                        if msg.type != WSMsgType.TEXT:
                            if msg.type in (WSMsgType.CLOSE, WSMsgType.CLOSED, WSMsgType.ERROR):
                                break
                            continue
                        try:
                            data = json.loads(msg.data)
                        except Exception:
                            continue
                        if data.get("type") == "error":
                            logger.warning("[%s] Open Waters error: %s", label, data.get("error"))
                            break
                        if data.get("type") != "event":
                            continue
                        mmsi = process_openwaters_event(data, vessels_db, update_batch=update_batch)
                        if mmsi is not None:
                            _evict_if_full()
            except asyncio.CancelledError:
                raise
            except Exception as e:
                logger.warning("[%s] Open Waters WS error: %s. Reconnecting in 8s...", label, e)
                await asyncio.sleep(8)


async def _fetch_openwaters_bbox_group(session, boxes, label, delay_s=2.2):
    updated = 0
    for s, w, n, e in boxes:
        url = f"{OPENWATERS_REST_URL}?bbox={s},{w},{n},{e}"
        try:
            for attempt in range(2):
                async with session.get(url) as resp:
                    if resp.status == 429:
                        retry_after = float(resp.headers.get("Retry-After", "10") or 10)
                        wait_s = min(max(retry_after, 3.0), 25.0)
                        if attempt == 0:
                            logger.warning("[%s] Open Waters REST 429 on bbox=%s,%s,%s,%s; backing off %.0fs and retrying once.", label, s, w, n, e, wait_s)
                            await asyncio.sleep(wait_s)
                            continue
                        logger.warning("[%s] Open Waters REST 429 again on bbox=%s,%s,%s,%s; skipping.", label, s, w, n, e)
                        break
                    if resp.status != 200:
                        logger.warning("[%s] Open Waters REST HTTP %d on bbox=%s,%s,%s,%s", label, resp.status, s, w, n, e)
                        break
                    payload = await resp.json()
                    for feat in payload.get("features") or ():
                        if process_openwaters_feature(feat, vessels_db, update_batch=update_batch) is not None:
                            updated += 1
                    _evict_if_full()
                    break
        except asyncio.CancelledError:
            raise
        except Exception as err:
            logger.warning("[%s] Open Waters REST error on bbox=%s,%s,%s,%s: %s", label, s, w, n, e, err)
        await asyncio.sleep(delay_s)
    return updated


async def openwaters_rest_sync_worker():
    """Politely refresh full Great Lakes + key global corridor snapshots from Open Waters AIS."""
    headers = {"User-Agent": OPENWATERS_USER_AGENT}
    if OPENWATERS_TOKEN:
        headers["Authorization"] = f"Bearer {OPENWATERS_TOKEN}"
    timeout = ClientTimeout(total=20, connect=10)
    last_global_ts = 0.0
    async with ClientSession(timeout=timeout, headers=headers) as session:
        while True:
            try:
                gl_updated = await _fetch_openwaters_bbox_group(session, OPENWATERS_GL_BOXES, "GL-REST", delay_s=2.0)
                gl_total = sum(1 for v in vessels_db.values() if is_great_lakes_vessel(v))
                logger.info("[GL-REST] Synced %d Great Lakes updates (tracked GL=%d, total=%d).", gl_updated, gl_total, len(vessels_db))

                now_ts = time.time()
                if (now_ts - last_global_ts) >= OW_GLOBAL_SYNC_SECONDS:
                    last_global_ts = now_ts
                    global_updated = await _fetch_openwaters_bbox_group(session, OPENWATERS_GLOBAL_BOXES, "Global-REST", delay_s=2.6)
                    logger.info("[Global-REST] Synced %d global corridor updates (total=%d).", global_updated, len(vessels_db))
            except asyncio.CancelledError:
                raise
            except Exception as err:
                logger.warning("[OpenWaters-REST] Cycle error: %s", err)
            await asyncio.sleep(OW_GL_SYNC_SECONDS)


async def aisstream_worker(boxes, label="Global", fallback_boxes=None):
    """Persistent aiohttp WebSocket consumer with automatic global fallback if targeted boxes go quiet."""
    timeout = ClientTimeout(total=None, sock_connect=45)
    use_fallback = False
    async with ClientSession(timeout=timeout) as session:
        while True:
            active_boxes = fallback_boxes if (use_fallback and fallback_boxes) else boxes
            active_label = f"{label}-Fallback" if (use_fallback and fallback_boxes) else label
            try:
                logger.info("[%s] Connecting to AISStream.io: %s", active_label, AISSTREAM_URL)
                async with session.ws_connect(AISSTREAM_URL, heartbeat=20.0, timeout=45) as ws:
                    subscription = {
                        "APIKey": API_KEY,
                        "BoundingBoxes": active_boxes,
                    }
                    await ws.send_str(json.dumps(subscription))
                    logger.info("[%s] Subscribed to %d maritime bounding boxes.", active_label, len(active_boxes))

                    connected_ts = time.time()
                    last_vessel_ts = connected_ts
                    while True:
                        if fallback_boxes:
                            now_ts = time.time()
                            if not use_fallback and (now_ts - last_vessel_ts) >= 45.0:
                                logger.warning("[%s] No ship packets for 45s; widening subscription to global fallback.", active_label)
                                use_fallback = True
                                break
                            if use_fallback and (now_ts - connected_ts) >= 600.0:
                                logger.info("[%s] Checking if targeted boxes recovered...", active_label)
                                use_fallback = False
                                break

                        try:
                            msg = await asyncio.wait_for(ws.receive(), timeout=20.0)
                        except asyncio.TimeoutError:
                            continue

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
                            logger.warning("[%s] %s", active_label, err)
                            break

                        if mmsi is not None:
                            last_vessel_ts = time.time()
                            _evict_if_full()

            except asyncio.CancelledError:
                raise
            except Exception as e:
                logger.warning("[%s] AISStream connection error: %s. Reconnecting in 5s...", active_label, e)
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
        "provider": "Open Waters AIS",
        "tracked_vessels": len(vessels_db),
        "great_lakes_vessels": gl_count,
        "connected_clients": len(connected_clients),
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


photo_cache = {}
_SHIP_PHOTO_TERMS = (
    "ship", "vessel", "freighter", "bulk carrier", "laker", "tanker",
    "tug", "barge", "steamer", "cargo", "container", "imo ", "great lakes",
    "lake superior", "lake huron", "lake michigan", "lake erie", "lake ontario",
    "seaway", "welland", "locks", "watercraft", "ferry", "yacht", "trawler",
)
_BAD_PHOTO_TERMS = (
    "library", "park", "logo", "flag", "map", "stamp", "hotel",
    "building", "bridge", "statue", "painting", "drawing", "diagram",
)


async def handle_get_vessel_photo(request):
    """Look up a verified real photo of the vessel on Wikimedia Commons / Wikipedia (no generic stock fakes)."""
    name = request.query.get("name", "").strip()
    imo_raw = request.query.get("imo", "").strip()
    imo = int(imo_raw) if imo_raw.isdigit() else 0
    cache_key = f"{imo}:{name.upper()}"

    if cache_key in photo_cache:
        return web.json_response(photo_cache[cache_key], headers=CORS_HEADERS)

    clean = " ".join(
        tok for tok in name.replace(".", " ").split()
        if tok.upper() not in ("MV", "SS", "MT", "MS", "RV", "USCGC", "CCGS")
    ).strip()
    words = [w.lower() for w in clean.split() if w]
    tokens = [w for w in words if len(w) > 2] or words
    loop = asyncio.get_event_loop()

    def _fetch_json(url):
        req = urllib.request.Request(url, headers={"User-Agent": OPENWATERS_USER_AGENT})
        with urllib.request.urlopen(req, timeout=4.0) as res:
            return json.loads(res.read().decode("utf-8"))

    def _valid_ii(ii):
        if not ii or ii.get("mime") not in ("image/jpeg", "image/png", "image/webp"):
            return False
        w, h = ii.get("width", 0), ii.get("height", 0)
        return w >= 400 and h >= 240 and h <= w * 1.15 and bool(ii.get("thumburl") or ii.get("url"))

    def search_verified_photo():
        # 1. Exact IMO match on Wikimedia Commons
        if imo:
            try:
                q = urllib.parse.quote(f"IMO {imo}")
                u = (
                    f"https://commons.wikimedia.org/w/api.php?action=query&generator=search"
                    f"&gsrnamespace=6&gsrlimit=6&gsrsearch={q}&prop=imageinfo"
                    f"&iiprop=url|size|mime|extmetadata&iiurlwidth=800&format=json"
                )
                pages = _fetch_json(u).get("query", {}).get("pages", {})
                best = None
                for p in pages.values():
                    ii = (p.get("imageinfo") or [{}])[0]
                    if not _valid_ii(ii):
                        continue
                    title = p.get("title") or ""
                    tl = title.lower()
                    desc = ((ii.get("extmetadata") or {}).get("ImageDescription") or {}).get("value", "").lower()
                    if str(imo) not in tl and str(imo) not in desc:
                        continue
                    score = (10 if str(imo) in tl else 6) + (2 if ii.get("width", 0) > ii.get("height", 0) else 0)
                    if not best or score > best[0]:
                        best = (score, ii.get("thumburl") or ii.get("url"), "Wikimedia Commons", f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title)}")
                if best:
                    return best[1:]
            except Exception:
                pass

        # 2. Wikimedia Commons name search with strict maritime verification
        if len(tokens) >= 2 or (len(tokens) == 1 and len(tokens[0]) >= 6):
            try:
                q = urllib.parse.quote(clean)
                u = (
                    f"https://commons.wikimedia.org/w/api.php?action=query&generator=search"
                    f"&gsrnamespace=6&gsrlimit=8&gsrsearch={q}&prop=imageinfo"
                    f"&iiprop=url|size|mime|extmetadata&iiurlwidth=800&format=json"
                )
                pages = _fetch_json(u).get("query", {}).get("pages", {})
                best = None
                for p in pages.values():
                    ii = (p.get("imageinfo") or [{}])[0]
                    if not _valid_ii(ii):
                        continue
                    title = p.get("title") or ""
                    tl = title.lower().replace(".", " ").replace("_", " ").replace("-", " ")
                    if not all(tok in tl for tok in tokens):
                        continue
                    meta = ii.get("extmetadata") or {}
                    desc = (meta.get("ImageDescription") or {}).get("value", "").lower()
                    cats = (meta.get("Categories") or {}).get("value", "").lower()
                    combined = f"{tl} {desc} {cats}"
                    if not any(term in combined for term in _SHIP_PHOTO_TERMS):
                        continue
                    if any(bad in tl for bad in _BAD_PHOTO_TERMS):
                        continue
                    score = (3 if ii.get("width", 0) > ii.get("height", 0) else 0) + (4 if "imo " in combined else 0)
                    if not best or score > best[0]:
                        best = (score, ii.get("thumburl") or ii.get("url"), "Wikimedia Commons", f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title)}")
                if best:
                    return best[1:]
            except Exception:
                pass

        # 3. Wikipedia ship search with strict title + extract check
        if len(tokens) >= 2:
            try:
                q = urllib.parse.quote(f"{clean} ship")
                u = (
                    f"https://en.wikipedia.org/w/api.php?action=query&generator=search"
                    f"&gsrlimit=4&gsrsearch={q}&prop=pageimages|extracts"
                    f"&exintro=1&explaintext=1&exchars=320&pithumbsize=800&format=json"
                )
                pages = _fetch_json(u).get("query", {}).get("pages", {})
                for p in pages.values():
                    thumb = (p.get("thumbnail") or {}).get("source")
                    if not thumb or thumb.lower().endswith((".svg", ".gif")):
                        continue
                    title = p.get("title") or ""
                    tl = title.lower().replace(".", " ")
                    extract = (p.get("extract") or "").lower()
                    if not all(tok in tl for tok in tokens):
                        continue
                    if not any(term in f"{tl} {extract}" for term in _SHIP_PHOTO_TERMS):
                        continue
                    return thumb, "Wikipedia", f"https://en.wikipedia.org/wiki/{urllib.parse.quote(title)}"
            except Exception:
                pass

        return None, None, None

    photo_url, source, page_url = None, None, None
    if name and not name.upper().startswith("VESSEL-"):
        try:
            photo_url, source, page_url = await loop.run_in_executor(None, search_verified_photo)
        except Exception:
            pass

    result = {
        "name": name,
        "imo": imo or None,
        "photo_url": photo_url,
        "source": source,
        "page_url": page_url,
    }
    photo_cache[cache_key] = result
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
    client_viewports[ws] = None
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

        await _send_chunked_batches(ws, prioritized[500:])
    except Exception as e:
        logger.warning("Error sending initial snapshot: %s", e)

    try:
        async for msg in ws:
            if msg.type == WSMsgType.TEXT:
                try:
                    payload = json.loads(msg.data)
                    mtype = payload.get("type")
                    if mtype == "PING":
                        await ws.send_str(json.dumps({"type": "PONG", "ts": time.time()}))
                    elif mtype == "VIEWPORT":
                        bounds = _parse_viewport_bounds(payload)
                        client_viewports[ws] = bounds
                        if bounds is not None:
                            in_view = [v for v in vessels_db.values() if _in_viewport(v, bounds)]
                            in_view.sort(key=lambda v: normalize_ts(v.get("last_updated")), reverse=True)
                            if in_view:
                                await _send_chunked_batches(ws, in_view[:1200])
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

    async def start_background_tasks(app_instance):
        logger.info("Starting background tasks: Open Waters AIS (GL WS + GL/Global REST), Broadcaster")
        tasks = [
            asyncio.create_task(openwaters_rest_sync_worker()),
            asyncio.create_task(openwaters_ws_worker(OPENWATERS_GL_BOXES, "Great Lakes")),
            asyncio.create_task(batch_broadcast_worker()),
        ]
        if ENABLE_LEGACY_AISSTREAM:
            logger.info("Legacy AISStream fallback enabled via ENABLE_LEGACY_AISSTREAM=1.")
            tasks.append(asyncio.create_task(aisstream_worker(SUBSCRIPTION_BOXES, "Global", fallback_boxes=GLOBAL_FALLBACK_BOXES)))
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
