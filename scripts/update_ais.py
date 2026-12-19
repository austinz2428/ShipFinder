#!/usr/bin/env python3
"""
ShipFinder // Scheduled AISStream Ingest Script
Runs in GitHub Actions (every 15 mins) or locally.
Connects securely to AISStream for 35-45 seconds, grabs live positions,
merges with existing fleet, and generates static public/vessels.json.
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
    GLOBAL_FALLBACK_BOXES,
    SUBSCRIPTION_BOXES,
    apply_gl_spec_enrichment,
    clean_track,
    detect_strait_or_lake,
    is_valid_coord,
    load_seed_snapshot,
    normalize_ts,
    process_ais_payload,
    prune_stale_vessels,
)

logging.basicConfig(level=logging.INFO, format="[%(asctime)s] %(levelname)s: %(message)s")
logger = logging.getLogger("AISUpdater")

AISSTREAM_URL = "wss://stream.aisstream.io/v0/stream"
DEFAULT_FALLBACK_KEY = "484c88f1a086340afa5fb60ee9e90163176b739c"
DEFAULT_RELAY_URL = "https://shipfinder-relay.onrender.com"

# Grab API key from GitHub Secret / Environment Variable
API_KEY = os.environ.get("AISSTREAM_API_KEY", "").strip() or DEFAULT_FALLBACK_KEY
RELAY_URL = os.environ.get("SHIPFINDER_RELAY_URL", DEFAULT_RELAY_URL).strip().rstrip("/")
PAGES_SEED_URL = os.environ.get("SHIPFINDER_SEED_URL", DEFAULT_PAGES_SEED_URL).strip()

# Duration to listen to AISStream WebSocket (in seconds)
LISTEN_DURATION_SECONDS = int(os.environ.get("AIS_LISTEN_SECONDS", "120"))
CONNECT_TIMEOUT_SECONDS = int(os.environ.get("AIS_CONNECT_TIMEOUT", "45"))
MAX_VESSEL_AGE_HOURS = int(os.environ.get("AIS_MAX_AGE_HOURS", str(int(os.environ.get("AIS_MAX_AGE_DAYS", "2")) * 18)))
GL_MAX_AGE_HOURS = int(os.environ.get("AIS_GL_MAX_AGE_HOURS", "24"))

OUTPUT_DIR = os.path.join(ROOT_DIR, "public")
JSON_OUTPUT = os.path.join(OUTPUT_DIR, "vessels.json")
SNAPSHOT_FALLBACK = os.path.join(OUTPUT_DIR, "fleet_snapshot.json")


def load_existing_fleet():
    return load_seed_snapshot(
        local_paths=[JSON_OUTPUT, SNAPSHOT_FALLBACK],
        remote_url=PAGES_SEED_URL,
        logger=logger,
    )


async def _listen_ais_boxes(fleet, boxes, label="Global", duration=None, silent_abort_seconds=20):
    """Connect to AISStream for a given box list and update fleet in place."""
    import aiohttp

    listen_secs = LISTEN_DURATION_SECONDS if duration is None else duration
    logger.info("[%s] Connecting to AISStream: %s (ConnectTimeout: %ds, Listen: %ds)",
                label, AISSTREAM_URL, CONNECT_TIMEOUT_SECONDS, listen_secs)
    messages_received = 0
    updated_mmsi = set()
    max_attempts = 2

    timeout = aiohttp.ClientTimeout(total=None, sock_connect=CONNECT_TIMEOUT_SECONDS)
    async with aiohttp.ClientSession(timeout=timeout) as session:
        for attempt in range(1, max_attempts + 1):
            try:
                t0 = time.time()
                async with session.ws_connect(AISSTREAM_URL, heartbeat=20.0, timeout=CONNECT_TIMEOUT_SECONDS) as ws:
                    logger.info("[%s] Connected to AISStream in %.2fs (attempt %d/%d).",
                                label, time.time() - t0, attempt, max_attempts)
                    await ws.send_str(json.dumps({
                        "APIKey": API_KEY,
                        "BoundingBoxes": boxes,
                    }))
                    logger.info("[%s] Subscribed to %d bounding boxes. Listening for %ds...",
                                label, len(boxes), listen_secs)

                    start_time = time.time()
                    while (time.time() - start_time) < listen_secs:
                        if messages_received == 0 and (time.time() - start_time) >= silent_abort_seconds:
                            logger.warning("[%s] No AIS packets after %ds; ending quiet wait.", label, silent_abort_seconds)
                            break
                        try:
                            msg = await ws.receive(timeout=5.0)
                        except asyncio.TimeoutError:
                            continue

                        if msg.type in (aiohttp.WSMsgType.CLOSE, aiohttp.WSMsgType.CLOSED, aiohttp.WSMsgType.CLOSING):
                            logger.warning("[%s] AISStream closed WebSocket (data=%s).", label, msg.data)
                            break
                        if msg.type == aiohttp.WSMsgType.ERROR:
                            logger.warning("[%s] AISStream WebSocket error: %s", label, ws.exception())
                            break
                        if msg.type not in (aiohttp.WSMsgType.TEXT, aiohttp.WSMsgType.BINARY):
                            continue

                        raw_data = msg.data
                        if isinstance(raw_data, bytes):
                            raw_data = raw_data.decode("utf-8", errors="ignore")

                        try:
                            data = json.loads(raw_data)
                        except Exception:
                            continue

                        try:
                            mmsi = process_ais_payload(data, fleet)
                        except RuntimeError as err:
                            logger.error("[%s] %s", label, err)
                            break
                        except Exception as err:
                            logger.warning("[%s] Skipping malformed AIS payload: %s", label, err)
                            continue

                        if mmsi is not None:
                            messages_received += 1
                            updated_mmsi.add(mmsi)

                if messages_received > 0:
                    break
            except Exception as e:
                logger.error("[%s] AISStream connection attempt %d/%d failed: %s", label, attempt, max_attempts, e)
                if attempt < max_attempts:
                    await asyncio.sleep(2.0)

    logger.info("[%s] Finished AIS listen: %d messages (%d unique vessels).", label, messages_received, len(updated_mmsi))
    return messages_received, updated_mmsi


async def fetch_ais_stream(fleet):
    """Listen on targeted shipping boxes, falling back to full global bounds if targeted boxes are silent."""
    msgs, updated_mmsi = await _listen_ais_boxes(
        fleet, SUBSCRIPTION_BOXES, "Global+GL", duration=LISTEN_DURATION_SECONDS, silent_abort_seconds=20
    )
    if msgs == 0:
        fallback_secs = min(45, max(15, LISTEN_DURATION_SECONDS))
        logger.warning("Targeted AIS boxes returned 0 messages; falling back to global stream for %ds.", fallback_secs)
        msgs, updated_mmsi = await _listen_ais_boxes(
            fleet, GLOBAL_FALLBACK_BOXES, "GlobalFallback", duration=fallback_secs, silent_abort_seconds=20
        )
    return msgs, len(updated_mmsi)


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
                    logger.info("Cloud Relay appears asleep; skipping optional harvest since direct AISStream succeeded.")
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
        logger=logger,
    )

    if len(fleet) > 25000:
        sorted_items = sorted(fleet.values(), key=lambda x: normalize_ts(x.get("last_updated")), reverse=True)[:25000]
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
        json.dump(output_data, f)
    logger.info("Wrote %d vessels to %s (Size: %.2f MB)",
                len(vessels_list), JSON_OUTPUT, os.path.getsize(JSON_OUTPUT) / (1024 * 1024))


async def main():
    logger.info("Starting ShipFinder automated AIS update...")
    fleet = load_existing_fleet()

    _, direct_updated = await fetch_ais_stream(fleet)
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
