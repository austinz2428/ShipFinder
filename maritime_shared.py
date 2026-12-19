"""Shared maritime geography, AIS parsing, and Great Lakes fleet constants."""

from datetime import datetime, timezone
import json
import os
import time
import urllib.request

DEFAULT_PAGES_SEED_URL = "https://austinz2428.github.io/ShipFinder/vessels.json"

NAV_STATUS_MAP = {
    0: "Underway using engine",
    1: "At anchor",
    2: "Not under command",
    3: "Restricted manoeuvrability",
    4: "Constrained by her draught",
    5: "Moored",
    6: "Aground",
    7: "Engaged in fishing",
    8: "Under way sailing",
    9: "Reserved for hazardous material",
    10: "Reserved for hazardous material",
    11: "Power-driven vessel towing astern",
    12: "Power-driven vessel pushing ahead or towing alongside",
    14: "AIS-SART active",
    15: "Undefined",
}

# Dedicated Great Lakes & St. Lawrence Seaway AISStream boxes ([LatMax, LonMin], [LatMin, LonMax])
GREAT_LAKES_BOXES = [
    # Lake Superior, Michigan, Huron, Erie, Ontario, St. Clair, Soo, Mackinac
    [[49.5, -93.5], [41.0, -76.0]],
    # St. Lawrence Seaway corridor (Kingston / Thousand Islands -> Montreal -> Trois-Rivieres -> Quebec City)
    [[48.5, -76.0], [44.5, -69.8]],
]

SUBSCRIPTION_BOXES = [
    # 1. North America: Great Lakes
    [[49.5, -93.5], [41.0, -76.0]],
    # 2. St. Lawrence Seaway
    [[48.5, -76.0], [44.5, -69.8]],
    # 3. US East Coast, Florida, Bahamas, Gulf of Mexico, Mississippi River
    [[45.5, -98.5], [24.0, -65.0]],
    # 4. US West Coast, Puget Sound, Columbia River, California
    [[49.5, -125.5], [32.0, -116.5]],
    # 5. Dover Strait / English Channel / North Sea
    [[52.0, -2.0], [49.5, 3.0]],
    # 6. Bosphorus Strait & Sea of Marmara
    [[41.5, 28.5], [40.8, 29.5]],
    # 7. Strait of Gibraltar
    [[37.0, -6.5], [35.0, -5.0]],
    # 8. Suez Canal & Red Sea approaches
    [[32.0, 32.0], [27.5, 33.5]],
    # 9. Strait of Malacca & Singapore Port
    [[2.0, 103.0], [1.0, 104.5]],
    # 10. Panama Canal & Caribbean / Pacific approaches
    [[10.0, -80.5], [8.0, -79.0]],
    # 11. North Sea, Norwegian Coast & Baltic Sea
    [[72.0, -5.0], [53.0, 32.0]],
]

GLOBAL_FALLBACK_BOXES = [
    [[-90.0, -180.0], [90.0, 180.0]],
]

# Old mis-assigned/placeholder MMSIs to purge so verified real AIS vessels don't duplicate
LEGACY_FAKE_GL_MMSIS = {
    366904790,  # old fake STEWART J. CORT (real: 367050550)
    366904830,  # old fake BURNS HARBOR (real: 367050160)
    366904840,  # old fake INDIANA HARBOR (real: 366938730)
    366972010,  # old fake WILFRED SYKES (real: 367082220)
    368218940,  # old fake MARK W. BARKER (real: 368251670)
}

# Verified authentic MMSIs for Top Great Lakes Super-Carriers & Fleet Legends
GREAT_LAKES_LEGENDS = [
    {
        "mmsi": 366904940, "imo": 7729057, "name": "PAUL R. TREGURTHA", "call_sign": "WYR4481",
        "flag": "USA", "type": "Cargo Ship", "length": 309, "width": 32, "draft": 8.5,
        "destination": "DULUTH-SUPERIOR", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 47.2420, "lon": -88.8500, "sog": 0.0, "cog": 0.0, "heading": 282.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 1, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366971370, "imo": 7606061, "name": "EDWIN H. GOTT", "call_sign": "WDH7558",
        "flag": "USA", "type": "Cargo Ship", "length": 306, "width": 32, "draft": 9.1,
        "destination": "TWO HARBORS", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 47.0150, "lon": -91.6700, "sog": 0.0, "cog": 0.0, "heading": 45.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 2, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366905890, "imo": 7390260, "name": "JAMES R. BARKER", "call_sign": "WYR4482",
        "flag": "USA", "type": "Cargo Ship", "length": 306, "width": 32, "draft": 9.0,
        "destination": "DULUTH MN", "strait": "Great Lakes", "lake": "Lake Huron",
        "lat": 45.9180, "lon": -83.8549, "sog": 0.0, "cog": 0.0, "heading": 310.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 3, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366904880, "imo": 7390272, "name": "MESABI MINER", "call_sign": "WYR4480",
        "flag": "USA", "type": "Cargo Ship", "length": 306, "width": 32, "draft": 8.8,
        "destination": "CLEVELAND OH", "strait": "Great Lakes", "lake": "Lake Erie",
        "lat": 41.6150, "lon": -81.8520, "sog": 0.0, "cog": 0.0, "heading": 110.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 4, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366971330, "imo": 7625952, "name": "EDGAR B. SPEER", "call_sign": "WDH7562",
        "flag": "USA", "type": "Cargo Ship", "length": 306, "width": 32, "draft": 9.1,
        "destination": "GARY IN", "strait": "Great Lakes", "lake": "Lake Michigan",
        "lat": 41.6450, "lon": -87.3200, "sog": 0.0, "cog": 0.0, "heading": 180.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 5, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366930730, "imo": 7423392, "name": "AMERICAN SPIRIT", "call_sign": "WCX2417",
        "flag": "USA", "type": "Cargo Ship", "length": 306, "width": 32, "draft": 8.8,
        "destination": "SUPERIOR WI", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 46.7250, "lon": -92.0680, "sog": 0.0, "cog": 0.0, "heading": 90.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 6, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366938730, "imo": 7715367, "name": "INDIANA HARBOR", "call_sign": "WYR4479",
        "flag": "USA", "type": "Cargo Ship", "length": 305, "width": 32, "draft": 8.7,
        "destination": "BURNS HARBOR IN", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 47.2692, "lon": -90.4496, "sog": 0.0, "cog": 0.0, "heading": 178.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 7, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 367050160, "imo": 7514713, "name": "BURNS HARBOR", "call_sign": "WYR4478",
        "flag": "USA", "type": "Cargo Ship", "length": 305, "width": 32, "draft": 8.8,
        "destination": "SUPERIOR WI", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 46.7310, "lon": -92.0620, "sog": 0.0, "cog": 0.0, "heading": 260.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 8, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 367050550, "imo": 7105495, "name": "STEWART J. CORT", "call_sign": "WRB3968",
        "flag": "USA", "type": "Cargo Ship", "length": 305, "width": 32, "draft": 8.8,
        "destination": "BURNS HARBOR", "strait": "Great Lakes", "lake": "Lake Michigan",
        "lat": 41.6520, "lon": -87.1520, "sog": 0.0, "cog": 0.0, "heading": 182.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 9, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 367120990, "imo": 7514696, "name": "AMERICAN INTEGRITY", "call_sign": "WDD2875",
        "flag": "USA", "type": "Cargo Ship", "length": 305, "width": 32, "draft": 8.8,
        "destination": "DULUTH MN", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 46.7620, "lon": -92.1040, "sog": 0.0, "cog": 0.0, "heading": 160.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 10, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366906610, "imo": 7514684, "name": "WALTER J. MCCARTHY JR.", "call_sign": "WXU3434",
        "flag": "USA", "type": "Cargo Ship", "length": 305, "width": 32, "draft": 8.7,
        "destination": "ST. CLAIR", "strait": "Great Lakes", "lake": "St. Clair / Detroit River",
        "lat": 42.8120, "lon": -82.4820, "sog": 0.0, "cog": 0.0, "heading": 185.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 11, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 367348220, "imo": 7303877, "name": "PRESQUE ISLE", "call_sign": "WDH7560",
        "flag": "USA", "type": "Cargo Ship", "length": 305, "width": 32, "draft": 8.6,
        "destination": "TWO HARBORS", "strait": "Great Lakes", "lake": "Lake Huron",
        "lat": 45.3020, "lon": -83.4520, "sog": 0.0, "cog": 0.0, "heading": 145.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 12, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366904950, "imo": 5385625, "name": "LEE A. TREGURTHA", "call_sign": "WUR8857",
        "flag": "USA", "type": "Cargo Ship", "length": 252, "width": 23, "draft": 8.1,
        "destination": "DETROIT MI", "strait": "Great Lakes", "lake": "Lake Michigan",
        "lat": 45.0758, "lon": -85.8746, "sog": 0.0, "cog": 0.0, "heading": 185.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 13, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366904230, "imo": 5316804, "name": "HON. JAMES L. OBERSTAR", "call_sign": "WDE8330",
        "flag": "USA", "type": "Cargo Ship", "length": 246, "width": 23, "draft": 8.4,
        "destination": "DULUTH MN", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 46.7740, "lon": -92.1040, "sog": 0.0, "cog": 0.0, "heading": 235.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 14, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366971360, "imo": 5173670, "name": "JOHN G. MUNSON", "call_sign": "WE8870",
        "flag": "USA", "type": "Cargo Ship", "length": 234, "width": 22, "draft": 8.3,
        "destination": "CALCITE MI", "strait": "Great Lakes", "lake": "Lake Huron",
        "lat": 45.4020, "lon": -83.7820, "sog": 0.0, "cog": 0.0, "heading": 190.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 15, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366972020, "imo": 5025691, "name": "ARTHUR M. ANDERSON", "call_sign": "WDH7563",
        "flag": "USA", "type": "Cargo Ship", "length": 234, "width": 21, "draft": 7.2,
        "destination": "TOLEDO OH", "strait": "Great Lakes", "lake": "Lake Erie",
        "lat": 41.6888, "lon": -83.4983, "sog": 0.0, "cog": 0.0, "heading": 38.0,
        "nav_status": "Moored / At anchor", "ais_status": "LIVE", "rank": 16, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366971340, "imo": 5065392, "name": "CASON J. CALLAWAY", "call_sign": "WE4879",
        "flag": "USA", "type": "Cargo Ship", "length": 234, "width": 21, "draft": 8.2,
        "destination": "DULUTH MN", "strait": "Great Lakes", "lake": "Lake Huron",
        "lat": 45.1020, "lon": -83.2040, "sog": 0.0, "cog": 0.0, "heading": 340.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 17, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366904910, "imo": 5097450, "name": "KAYE E. BARKER", "call_sign": "WCF3012",
        "flag": "USA", "type": "Cargo Ship", "length": 234, "width": 21, "draft": 8.3,
        "destination": "SUPERIOR WI", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 46.7420, "lon": -92.0920, "sog": 0.0, "cog": 0.0, "heading": 80.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 18, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366972070, "imo": 5098040, "name": "EDWARD L. RYERSON", "call_sign": "WDH7568",
        "flag": "USA", "type": "Cargo Ship", "length": 223, "width": 23, "draft": 7.3,
        "destination": "SUPERIOR WI (LAYUP)", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 46.7285, "lon": -92.0720, "sog": 0.0, "cog": 0.0, "heading": 45.0,
        "nav_status": "Moored / At anchor", "ais_status": "LIVE", "rank": 19, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366938710, "imo": 7812567, "name": "AMERICAN MARINER", "call_sign": "WQZ7791",
        "flag": "USA", "type": "Cargo Ship", "length": 222, "width": 24, "draft": 8.8,
        "destination": "THUNDER BAY", "strait": "Great Lakes", "lake": "Lake Superior",
        "lat": 48.4477, "lon": -89.1820, "sog": 0.0, "cog": 0.0, "heading": 125.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "rank": 20, "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366904930, "imo": 5148417, "name": "HERBERT C. JACKSON", "call_sign": "WL3972",
        "flag": "USA", "type": "Cargo Ship", "length": 210, "width": 21, "draft": 8.2,
        "destination": "DETROIT MI", "strait": "Great Lakes", "lake": "St. Clair / Detroit River",
        "lat": 42.3308, "lon": -83.0206, "sog": 0.0, "cog": 0.0, "heading": 165.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 367082220, "imo": 5389554, "name": "WILFRED SYKES", "call_sign": "WC5932",
        "flag": "USA", "type": "Cargo Ship", "length": 201, "width": 21, "draft": 6.9,
        "destination": "INDIANA HARBOR", "strait": "Great Lakes", "lake": "Lake Michigan",
        "lat": 42.0213, "lon": -87.3300, "sog": 0.0, "cog": 0.0, "heading": 192.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 368251670, "imo": 9962445, "name": "MARK W. BARKER", "call_sign": "WDN2711",
        "flag": "USA", "type": "Cargo Ship", "length": 195, "width": 24, "draft": 7.8,
        "destination": "CLEVELAND OH", "strait": "Great Lakes", "lake": "Lake Erie",
        "lat": 41.4922, "lon": -81.7182, "sog": 0.0, "cog": 0.0, "heading": 235.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "is_great_lakes": True, "protected": True,
    },
    {
        "mmsi": 366938760, "imo": 7390210, "name": "SAM LAUD", "call_sign": "WZC7602",
        "flag": "USA", "type": "Cargo Ship", "length": 193, "width": 21, "draft": 7.1,
        "destination": "STONEPORT MI", "strait": "Great Lakes", "lake": "Lake Michigan",
        "lat": 42.6721, "lon": -87.5355, "sog": 0.0, "cog": 0.0, "heading": 340.0,
        "nav_status": "Awaiting AIS update", "ais_status": "LIVE", "is_great_lakes": True, "protected": True,
    },
]

GREAT_LAKES_SPECS = {entry["mmsi"]: entry for entry in GREAT_LAKES_LEGENDS}


def normalize_ts(ts):
    """Normalize epoch or ISO-8601 timestamp to float seconds."""
    if not ts:
        return 0.0
    try:
        val = float(ts)
        return val / 1000.0 if val > 1e11 else val
    except (ValueError, TypeError):
        if isinstance(ts, str):
            try:
                return datetime.fromisoformat(ts.strip().replace("Z", "+00:00")).timestamp()
            except ValueError:
                return 0.0
        return 0.0


def get_country_from_mmsi(mmsi):
    if not mmsi:
        return "International"
    try:
        mid = int(str(mmsi)[:3])
    except (ValueError, TypeError):
        return "International"

    if 366 <= mid <= 369 or mid in (303, 338, 367, 368):
        return "USA"
    if mid == 316:
        return "Canada"
    if 351 <= mid <= 357:
        return "Panama"
    if mid == 636:
        return "Liberia"
    if mid == 538:
        return "Marshall Islands"
    if 232 <= mid <= 235:
        return "United Kingdom"
    if 244 <= mid <= 246:
        return "Netherlands"
    if mid in (257, 258, 259):
        return "Norway"
    if 211 <= mid <= 218:
        return "Germany"
    if 226 <= mid <= 228:
        return "France"
    if 247 <= mid <= 249:
        return "Italy"
    if mid == 271:
        return "Turkey"
    if mid == 237:
        return "Greece"
    if 412 <= mid <= 414:
        return "China"
    if 431 <= mid <= 432:
        return "Japan"
    if mid in (440, 441):
        return "South Korea"
    if 563 <= mid <= 566:
        return "Singapore"
    if mid == 205:
        return "Belgium"
    if mid in (219, 220):
        return "Denmark"
    if mid in (265, 266):
        return "Sweden"
    if mid == 230:
        return "Finland"
    if 273 <= mid <= 274:
        return "Russia"
    if 503 <= mid <= 505:
        return "Australia"
    if mid == 224:
        return "Spain"
    if mid == 263:
        return "Portugal"
    if mid == 710:
        return "Brazil"
    if mid == 345:
        return "Mexico"
    return "International"


def map_ship_type(type_code):
    if not type_code:
        return "Cargo Ship"
    try:
        c = int(type_code)
    except (ValueError, TypeError):
        return "Cargo Ship"

    if c == 30:
        return "Fishing"
    if c in (31, 32, 52):
        return "Tug / Tow"
    if c in (36, 37):
        return "Pleasure Craft"
    if 33 <= c <= 39:
        if c == 35:
            return "Military Ops"
        return "Commercial Vessel"
    if 50 == c:
        return "Pilot Vessel"
    if 51 == c:
        return "Search & Rescue"
    if 53 == c:
        return "Port Tender"
    if 55 == c:
        return "Law Enforcement"
    if 50 <= c <= 59:
        return "Tug / Tow"
    if 60 <= c <= 69:
        return "Passenger"
    if 70 <= c <= 79:
        return "Cargo Ship"
    if 80 <= c <= 89:
        return "Tanker"
    return "Cargo Ship"


def is_valid_coord(lat, lon):
    if lat is None or lon is None:
        return False
    try:
        lat = float(lat)
        lon = float(lon)
    except (ValueError, TypeError):
        return False
    if lat == 0.0 and lon == 0.0:
        return False
    if lat <= -90.0 or lat >= 90.0 or lon <= -180.0 or lon >= 180.0:
        return False
    if abs(lat) < 0.001 and abs(lon) < 0.001:
        return False
    return True


def detect_strait_or_lake(lat, lon):
    """Classify Great Lakes basins, connecting rivers/locks, St. Lawrence Seaway, and major global chokepoints."""
    if not isinstance(lat, (int, float)) or not isinstance(lon, (int, float)):
        return "High Seas", None

    # St. Lawrence Seaway (Thousand Islands -> Montreal -> Trois-Rivieres -> Quebec City)
    if 44.5 <= lat <= 48.5 and -76.0 < lon <= -69.8:
        return "Great Lakes", "St. Lawrence Seaway"

    # Great Lakes Basin & Connecting Waterways
    if 41.0 <= lat <= 49.5 and -93.0 <= lon <= -76.0:
        if 45.95 <= lat <= 46.65 and -84.65 <= lon <= -83.75:
            return "Great Lakes", "Soo Locks / St. Marys"
        if 45.60 <= lat <= 46.05 and -85.20 <= lon <= -84.20:
            return "Great Lakes", "Straits of Mackinac"
        if 42.85 <= lat <= 43.25 and -79.35 <= lon <= -79.10:
            return "Great Lakes", "Welland Canal"
        if 42.02 <= lat <= 43.05 and -83.35 <= lon <= -82.35:
            return "Great Lakes", "St. Clair / Detroit River"
        if lat > 46.2 and lon < -84.2:
            return "Great Lakes", "Lake Superior"
        if lon < -84.75 and lat < 46.15:
            return "Great Lakes", "Lake Michigan"
        if -84.75 <= lon <= -79.7 and lat >= 43.05:
            return "Great Lakes", "Lake Huron"
        if 41.3 <= lat <= 43.02 and -83.55 <= lon <= -78.8:
            return "Great Lakes", "Lake Erie"
        if lat >= 43.15 and lon >= -79.85:
            return "Great Lakes", "Lake Ontario"
        return "Great Lakes", "Great Lakes"

    if 41.0 <= lat <= 41.35 and 28.9 <= lon <= 29.2:
        return "Bosphorus", None
    if 50.8 <= lat <= 51.5 and 1.0 <= lon <= 1.9:
        return "Dover Strait", None
    if 35.8 <= lat <= 36.2 and -5.8 <= lon <= -5.2:
        return "Strait of Gibraltar", None
    if 1.1 <= lat <= 1.5 and 103.5 <= lon <= 104.2:
        return "Strait of Malacca", None
    if 29.8 <= lat <= 31.4 and 32.2 <= lon <= 32.7:
        return "Suez Canal", None
    if 8.8 <= lat <= 9.4 and -80.0 <= lon <= -79.5:
        return "Panama Canal", None

    return "High Seas", None


def is_great_lakes_vessel(v):
    """Return True if vessel belongs to the Great Lakes / St. Lawrence Seaway system."""
    if not isinstance(v, dict):
        return False
    if v.get("is_great_lakes") or v.get("strait") == "Great Lakes" or v.get("lake"):
        return True
    lat = v.get("lat")
    lon = v.get("lon")
    if isinstance(lat, (int, float)) and isinstance(lon, (int, float)):
        strait, _ = detect_strait_or_lake(lat, lon)
        return strait == "Great Lakes"
    return False


def apply_gl_spec_enrichment(v, mmsi):
    """Ensure verified Top Great Lakes freighters retain authentic dimensions, IMO, and rank flags."""
    spec = GREAT_LAKES_SPECS.get(mmsi)
    if not spec:
        return
    v["is_great_lakes"] = True
    if spec.get("rank"):
        v["rank"] = spec["rank"]
    if spec.get("imo") and not v.get("imo"):
        v["imo"] = spec["imo"]
    if not v.get("length") or v.get("length") in (180, 185):
        v["length"] = spec["length"]
    if not v.get("width") or v.get("width") == 28:
        v["width"] = spec["width"]


def seed_legends_into_fleet(fleet):
    """Purge obsolete placeholder MMSIs, refresh geographic tags, and enrich verified GL ships."""
    for fake_mmsi in LEGACY_FAKE_GL_MMSIS:
        fleet.pop(fake_mmsi, None)

    for mmsi, v in list(fleet.items()):
        # Re-evaluate region/lake tags from stored coordinates so ex-lakers aren't stuck in Lake Huron
        lat, lon = v.get("lat"), v.get("lon")
        if is_valid_coord(lat, lon):
            strait_name, lake_name = detect_strait_or_lake(float(lat), float(lon))
            v["strait"] = strait_name
            if lake_name:
                v["lake"] = lake_name
            else:
                v.pop("lake", None)
        v.pop("protected", None)
        apply_gl_spec_enrichment(v, mmsi)


def prune_stale_vessels(fleet, max_age_hours=36, gl_max_age_hours=24, min_total=1500, min_gl=20, logger=None):
    """Drop multi-day offline vessels while keeping enough recent ships in both GL and global basins."""
    now_ts = time.time()
    gl_cutoff = now_ts - (gl_max_age_hours * 3600)
    global_cutoff = now_ts - (max_age_hours * 3600)
    hard_cutoff = now_ts - (72 * 3600)

    gl_items = []
    other_items = []
    for k, v in fleet.items():
        if is_great_lakes_vessel(v):
            gl_items.append((k, v))
        else:
            other_items.append((k, v))

    gl_items.sort(key=lambda kv: normalize_ts(kv[1].get("last_updated")), reverse=True)
    fresh_gl = [(k, v) for k, v in gl_items if normalize_ts(v.get("last_updated")) >= gl_cutoff]
    if len(fresh_gl) >= min_gl:
        kept_gl = fresh_gl
    else:
        kept_gl = [(k, v) for k, v in gl_items if normalize_ts(v.get("last_updated")) >= hard_cutoff]
        if len(kept_gl) < min_gl:
            kept_gl = gl_items[:min_gl]

    other_items.sort(key=lambda kv: normalize_ts(kv[1].get("last_updated")), reverse=True)
    fresh_other = [(k, v) for k, v in other_items if normalize_ts(v.get("last_updated")) >= global_cutoff]
    if len(fresh_other) >= min_total:
        kept_other = fresh_other
    else:
        kept_other = [(k, v) for k, v in other_items if normalize_ts(v.get("last_updated")) >= hard_cutoff]
        if len(kept_other) < min_total:
            kept_other = other_items[:min_total]

    pruned_gl = len(gl_items) - len(kept_gl)
    pruned_other = len(other_items) - len(kept_other)
    if logger and (pruned_gl > 0 or pruned_other > 0):
        logger.info(
            "Pruned stale vessels (GL: -%d kept=%d/%dh, Global: -%d kept=%d/%dh).",
            pruned_gl, len(kept_gl), gl_max_age_hours, pruned_other, len(kept_other), max_age_hours,
        )

    rebuilt = {}
    for k, v in kept_gl:
        rebuilt[k] = v
    for k, v in kept_other:
        rebuilt[k] = v
    return rebuilt


def process_ais_payload(data, vessels_db, update_batch=None):
    """Parse one decoded AISStream JSON message and update vessels_db (+ optional update_batch).

    Returns updated integer MMSI, or None if skipped.
    """
    if not isinstance(data, dict):
        return None

    err = data.get("error") or data.get("Error")
    if err:
        raise RuntimeError(f"AISStream error payload: {err}")

    msg_type = data.get("MessageType")
    if msg_type == "SubscriptionConfirmation":
        return None

    meta = data.get("MetaData", {})
    mmsi_raw = meta.get("MMSI")
    if not mmsi_raw:
        return None
    try:
        mmsi = int(mmsi_raw)
    except (ValueError, TypeError):
        return None

    now_ts = time.time()
    time_utc_str = meta.get("time_utc", datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC"))
    msg_body = data.get("Message", {})
    pos = msg_body.get(msg_type, {}) if isinstance(msg_body, dict) and msg_type in (
        "PositionReport", "StandardClassBPositionReport", "ExtendedClassBPositionReport"
    ) else {}

    raw_lat = pos.get("Latitude") if pos.get("Latitude") is not None else meta.get("latitude")
    raw_lon = pos.get("Longitude") if pos.get("Longitude") is not None else meta.get("longitude")
    has_valid_coords = is_valid_coord(raw_lat, raw_lon)

    if mmsi not in vessels_db:
        if not has_valid_coords:
            return None
        cur_lat = round(float(raw_lat), 5)
        cur_lon = round(float(raw_lon), 5)
        strait_name, lake_name = detect_strait_or_lake(cur_lat, cur_lon)
        rec = {
            "mmsi": mmsi,
            "name": (meta.get("ShipName") or f"VESSEL-{mmsi}").strip().lstrip("@") or f"VESSEL-{mmsi}",
            "imo": 0,
            "flag": get_country_from_mmsi(mmsi),
            "type": "Cargo Ship",
            "cargo": "Commercial Cargo",
            "lat": cur_lat,
            "lon": cur_lon,
            "sog": 0.0,
            "cog": 0.0,
            "heading": 0.0,
            "draft": 9.5,
            "length": 185,
            "width": 28,
            "last_port": "EN ROUTE",
            "eta": "--:--",
            "ais_status": "LIVE",
            "nav_status": "Underway using engine",
            "score": 85,
            "strait": strait_name,
            "direction": "En Route",
            "track": [[cur_lat, cur_lon]],
            "time_utc": time_utc_str,
            "last_updated": now_ts,
        }
        if lake_name:
            rec["lake"] = lake_name
        vessels_db[mmsi] = rec

    v = vessels_db[mmsi]
    v["last_updated"] = now_ts
    v["time_utc"] = time_utc_str
    v["ais_status"] = "LIVE"

    if meta.get("ShipName"):
        name = meta["ShipName"].strip().lstrip("@")
        if name:
            v["name"] = name

    if msg_type in ("PositionReport", "StandardClassBPositionReport", "ExtendedClassBPositionReport"):
        if has_valid_coords:
            new_lat = round(float(raw_lat), 5)
            new_lon = round(float(raw_lon), 5)
            v["lat"] = new_lat
            v["lon"] = new_lon
            strait_name, lake_name = detect_strait_or_lake(new_lat, new_lon)
            v["strait"] = strait_name
            if lake_name:
                v["lake"] = lake_name
            else:
                v.pop("lake", None)

            if not v.get("track"):
                v["track"] = [[new_lat, new_lon]]
            else:
                last_pt = v["track"][-1]
                if abs(last_pt[0] - new_lat) > 0.0005 or abs(last_pt[1] - new_lon) > 0.0005:
                    v["track"].append([new_lat, new_lon])
                    if len(v["track"]) > 30:
                        v["track"] = v["track"][-30:]

        if "Sog" in pos and pos["Sog"] is not None:
            v["sog"] = round(float(pos["Sog"]), 1)
        if "Cog" in pos and pos["Cog"] is not None:
            v["cog"] = round(float(pos["Cog"]), 1)
        if "TrueHeading" in pos and pos["TrueHeading"] not in (None, 511):
            v["heading"] = round(float(pos["TrueHeading"]), 1)
        else:
            v["heading"] = v.get("cog", 0.0)

        if "RateOfTurn" in pos:
            v["rate_of_turn"] = pos["RateOfTurn"]

        if "NavigationalStatus" in pos and pos["NavigationalStatus"] is not None:
            v["nav_status_code"] = pos["NavigationalStatus"]
            v["nav_status"] = NAV_STATUS_MAP.get(
                pos["NavigationalStatus"],
                "Underway" if v.get("sog", 0) >= 0.5 else "Moored",
            )
        elif v.get("sog", 0) < 0.6:
            v["nav_status"] = "Moored / At anchor"
        else:
            v["nav_status"] = "Underway using engine"

        if msg_type == "StandardClassBPositionReport" and not v.get("cargo_type_code") and v.get("type") in ("Commercial Vessel", "Cargo Ship"):
            v["type"] = "Pleasure Craft"
        if msg_type == "ExtendedClassBPositionReport":
            if pos.get("ShipName"):
                v["name"] = pos["ShipName"].strip().lstrip("@") or v["name"]
            if pos.get("Type"):
                v["type"] = map_ship_type(pos["Type"])
                v["cargo_type_code"] = pos["Type"]

    elif msg_type == "ShipStaticData":
        static = msg_body.get("ShipStaticData", {}) if isinstance(msg_body, dict) else {}
        if static.get("Name"):
            v["name"] = static["Name"].strip().lstrip("@") or v["name"]
        if static.get("ImoNumber"):
            v["imo"] = static["ImoNumber"]
        if static.get("CallSign"):
            v["call_sign"] = static["CallSign"].strip()
        if static.get("Type"):
            v["type"] = map_ship_type(static["Type"])
            v["cargo_type_code"] = static["Type"]
        if static.get("MaximumStaticDraught"):
            v["draft"] = round(float(static["MaximumStaticDraught"]), 1)
        if static.get("Destination"):
            v["destination"] = static["Destination"].strip()
            v["eta"] = v["destination"]
        dim = static.get("Dimension", {})
        if dim:
            v["dim_a"] = dim.get("A", 120)
            v["dim_b"] = dim.get("B", 35)
            v["dim_c"] = dim.get("C", 12)
            v["dim_d"] = dim.get("D", 12)
            l = v["dim_a"] + v["dim_b"]
            w = v["dim_c"] + v["dim_d"]
            if l > 0:
                v["length"] = l
            if w > 0:
                v["width"] = w

    elif msg_type == "StaticDataReport":
        sdr = msg_body.get("StaticDataReport", {}) if isinstance(msg_body, dict) else {}
        rep_a = sdr.get("ReportA", {})
        rep_b = sdr.get("ReportB", {})
        if rep_a.get("Valid") and rep_a.get("ShipName"):
            v["name"] = rep_a["ShipName"].strip().lstrip("@") or v["name"]
        if rep_b.get("Valid"):
            if rep_b.get("Type"):
                v["type"] = map_ship_type(rep_b["Type"])
                v["cargo_type_code"] = rep_b["Type"]
            if rep_b.get("CallSign"):
                v["call_sign"] = rep_b["CallSign"].strip()

    apply_gl_spec_enrichment(v, mmsi)

    if update_batch is not None:
        update_batch[mmsi] = v

    return mmsi


_SKIP_PLACEHOLDER_PREFIXES = ("YACHT-", "TUG RIVER-", "ATLANTIC-", "CARGO-", "VESSEL-3000")


def clean_track(raw_track):
    """Validate and bound GPS breadcrumb track points (max 20 points)."""
    if not isinstance(raw_track, list):
        return None
    cleaned = []
    for pt in raw_track[-20:]:
        if isinstance(pt, (list, tuple)) and len(pt) >= 2 and is_valid_coord(pt[0], pt[1]):
            cleaned.append([round(float(pt[0]), 5), round(float(pt[1]), 5)])
    return cleaned or None


def _parse_snapshot_payload(raw):
    """Extract validated fleet dict and newest timestamp from parsed JSON."""
    parsed = {}
    top_ts = normalize_ts(raw.get("last_updated")) if isinstance(raw, dict) else 0.0
    max_ts = top_ts
    vlist = raw.get("vessels", []) if isinstance(raw, dict) else raw
    if not isinstance(vlist, list):
        return parsed, 0.0

    now_ts = time.time()
    for v in vlist:
        if not isinstance(v, dict):
            continue
        mmsi = v.get("mmsi")
        lat = v.get("lat")
        lon = v.get("lon")
        name = (v.get("name") or "").upper()
        if not mmsi or not is_valid_coord(lat, lon):
            continue
        if name.startswith(_SKIP_PLACEHOLDER_PREFIXES):
            continue
        try:
            mmsi_int = int(mmsi)
        except (ValueError, TypeError):
            continue
        if "last_updated" not in v:
            v["last_updated"] = top_ts or now_ts
        v_ts = normalize_ts(v.get("last_updated"))
        if v_ts > max_ts:
            max_ts = v_ts
        parsed[mmsi_int] = v
    return parsed, max_ts


def load_seed_snapshot(local_paths=None, remote_url=None, logger=None):
    """Load freshest fleet snapshot from Pages URL or local disk, plus GL legends."""
    local_fleet, local_ts, local_label = {}, 0.0, None
    for path in local_paths or ():
        if not path or not os.path.exists(path):
            continue
        try:
            with open(path, "r", encoding="utf-8") as f:
                raw = json.load(f)
            parsed, ts = _parse_snapshot_payload(raw)
            if parsed:
                local_fleet, local_ts, local_label = parsed, ts, os.path.basename(path)
                break
        except Exception as e:
            if logger:
                logger.warning("Error loading local snapshot %s: %s", path, e)

    remote_fleet, remote_ts = {}, 0.0
    seed_url = (remote_url or "").strip()
    if seed_url:
        try:
            req = urllib.request.Request(seed_url, headers={"User-Agent": "ShipFinderSeed/1.0"})
            with urllib.request.urlopen(req, timeout=8) as resp:
                if resp.status == 200:
                    raw = json.loads(resp.read().decode("utf-8"))
                    remote_fleet, remote_ts = _parse_snapshot_payload(raw)
        except Exception as e:
            if logger:
                logger.info("Remote seed %s unavailable (%s); using local snapshot.", seed_url, e)

    use_remote = len(remote_fleet) >= 1000 and (len(local_fleet) < 1000 or remote_ts >= local_ts)
    if use_remote:
        fleet = remote_fleet
        source_desc = f"remote Pages snapshot ({seed_url})"
    elif local_fleet:
        fleet = local_fleet
        source_desc = f"local snapshot {local_label}"
    else:
        fleet = remote_fleet
        source_desc = f"remote snapshot ({seed_url})" if remote_fleet else "empty seed"

    if logger:
        logger.info("Loaded %d genuine vessels from %s", len(fleet), source_desc)
    seed_legends_into_fleet(fleet)
    return fleet
