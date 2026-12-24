"""Shared maritime geography, AIS parsing, and Great Lakes fleet constants."""

from datetime import datetime, timezone
import json
import os
import time
import urllib.request

DEFAULT_PAGES_SEED_URL = "https://austinz2428.github.io/ShipFinder/vessels.json"
OPENWATERS_WS_URL = "wss://ais.openwaters.io/v1/stream"
OPENWATERS_REST_URL = "https://ais.openwaters.io/v1/vessels"
OPENWATERS_USER_AGENT = "ShipFinder/2.4 (+https://github.com/AustinZ2428/ShipFinder)"
OPENWATERS_VESSEL_MSG_TYPES = {
    "PositionReport",
    "StandardClassBPositionReport",
    "ExtendedClassBPositionReport",
    "ShipStaticData",
    "StaticDataReport",
}

# Tight Open Waters anonymous boxes ([minLat, minLon, maxLat, maxLon]).
# Sum of OPENWATERS_GL_BOXES is 89.58 sq deg (< 100 sq deg anonymous WebSocket limit).
OPENWATERS_GL_BOXES = [
    [46.4, -92.3, 49.0, -84.3],  # Lake Superior (20.8)
    [41.5, -88.1, 46.6, -84.3],  # Lake Michigan + Straits of Mackinac + Soo Locks (19.38)
    [42.2, -84.5, 46.4, -79.7],  # Lake Huron + Georgian Bay + St. Clair (20.16)
    [41.3, -83.6, 43.3, -78.8],  # Lake Erie + Detroit River + Welland Canal (9.6)
    [43.1, -79.9, 44.5, -75.9],  # Lake Ontario + Thousand Islands (5.6)
    [44.5, -76.0, 47.2, -70.8],  # St. Lawrence Seaway (Kingston -> Montreal -> Quebec City) (14.04)
]

# Key global maritime regions for Open Waters REST sync (each box strictly <= 100 sq deg).
OPENWATERS_GLOBAL_BOXES = [
    # Major chokepoints
    [49.5, -2.0, 52.0, 3.0],       # Dover Strait / English Channel (12.5)
    [40.8, 28.5, 41.5, 29.5],      # Bosphorus Strait (0.7)
    [35.0, -6.5, 37.0, -5.0],      # Strait of Gibraltar (3.0)
    [27.5, 32.0, 32.0, 33.5],      # Suez Canal (6.75)
    [1.0, 103.0, 2.0, 104.5],      # Strait of Malacca / Singapore (1.5)
    [8.0, -80.5, 10.0, -79.0],     # Panama Canal (3.0)
    # Europe
    [51.5, 2.5, 54.5, 9.0],        # Rotterdam / North Sea (19.5)
    [54.0, 9.0, 61.0, 22.0],       # Baltic Sea / Skagerrak / Oslo (91.0)
    [49.5, -10.5, 55.5, 2.0],      # UK / Ireland / Celtic Sea (75.0)
    [55.5, -8.5, 61.5, 3.0],       # Scotland / Northern North Sea (69.0)
    [59.0, 3.0, 67.5, 14.0],       # Norway Coast (93.5)
    [42.5, -10.0, 49.5, -1.0],     # Bay of Biscay / NW Spain / Brittany (63.0)
    [36.0, -10.0, 42.5, -5.5],     # Portugal / Atlantic Iberia (29.25)
    [36.5, -5.5, 44.0, 6.0],       # Western Mediterranean / Spain / France (86.25)
    [37.0, 6.0, 45.5, 16.5],       # Italy / Tyrrhenian / Adriatic (89.25)
    [34.5, 16.5, 42.0, 28.5],      # Greece / Aegean / Crete / Ionian (90.0)
    [31.0, 28.5, 37.5, 36.5],      # Eastern Mediterranean / Cyprus / Turkey (52.0)
    # North & South America
    [36.0, -77.0, 42.0, -69.5],    # US Mid-Atlantic / NY Harbor (45.0)
    [41.5, -72.0, 46.5, -59.0],    # US New England / Nova Scotia / Bay of Fundy (65.0)
    [24.5, -83.5, 36.0, -75.0],    # US Southeast / Florida / Bahamas (97.75)
    [27.5, -96.0, 30.2, -88.5],    # US Gulf / Houston / New Orleans (20.25)
    [17.5, -72.0, 24.5, -59.0],    # Caribbean / Puerto Rico / Antilles (91.0)
    [32.3, -121.0, 35.0, -116.8],  # SoCal / LA-Long Beach (11.34)
    [35.0, -125.0, 42.0, -120.5],  # San Francisco / Northern California (31.5)
    [46.5, -125.0, 49.5, -122.0],  # Puget Sound / Seattle / Vancouver (9.0)
    [49.5, -132.0, 56.5, -124.0],  # British Columbia / Inside Passage (56.0)
    [19.0, -160.0, 23.0, -154.0],  # Hawaii (24.0)
    [-25.5, -49.5, -20.0, -39.5],  # Brazil / Santos / Rio de Janeiro (55.0)
    [-36.5, -60.0, -32.0, -52.5],  # Buenos Aires / Rio de la Plata (33.75)
    # Middle East, Africa & Asia-Pacific
    [23.5, 48.0, 30.5, 59.5],      # Persian Gulf / Dubai / Strait of Hormuz (80.5)
    [-35.5, 17.5, -29.0, 32.0],    # South Africa / Cape Town / Durban (94.25)
    [16.5, 69.5, 24.0, 74.5],      # India West / Mumbai / Gujarat (37.5)
    [20.5, 112.0, 31.5, 120.5],    # South China / Hong Kong / Shanghai Approach (93.5)
    [21.5, 119.5, 32.0, 128.0],    # Taiwan / East China Sea / Yellow Sea (89.25)
    [33.5, 124.5, 40.5, 132.5],    # South Korea / Busan / Bohai Approach (56.0)
    [31.0, 129.5, 38.5, 142.0],    # Japan / Tokyo Bay / Seto Inland Sea (93.75)
    [-38.5, 144.0, -32.0, 153.5],  # Australia SE / Sydney / Melbourne (61.75)
    [-32.0, 149.5, -24.5, 156.0],  # Australia East / Brisbane / Gladstone (48.75)
    [-42.0, 170.5, -34.0, 179.0],  # New Zealand / Auckland / Wellington (68.0)
    # Additional global coasts for full Open Waters coverage (each <= 100 sq deg)
    [40.8, 27.5, 47.0, 41.8],      # Black Sea / Sea of Azov / Romania / Bulgaria (88.66)
    [11.5, 41.5, 22.0, 50.0],      # Red Sea South / Bab el-Mandeb / Gulf of Aden (89.25)
    [62.5, -25.0, 67.5, -12.0],    # Iceland / North Atlantic fishing grounds (65.0)
    [67.0, 13.0, 71.5, 34.0],      # Arctic Norway / Murmansk / Barents Coast (94.5)
    [0.0, 97.5, 9.5, 106.5],       # Sumatra / Malaysia / Gulf of Thailand (85.5)
    [-8.5, 104.5, -1.5, 117.5],    # Indonesia / Java Sea / Bali / Lombok (91.0)
    [11.5, 118.5, 21.0, 127.5],    # Philippines / Manila / Luzon Strait (85.5)
    [7.5, 105.0, 18.0, 113.5],     # Vietnam / South China Sea West (89.25)
    [2.5, 0.5, 8.5, 11.0],         # West Africa / Gulf of Guinea / Lagos (63.0)
    [-34.5, -75.0, -22.5, -70.0],  # Chile / Valparaiso / Antofagasta (60.0)
]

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
    """Normalize epoch, ISO-8601 (including ns Z timestamps), or Go-style UTC timestamp."""
    if not ts:
        return 0.0
    try:
        val = float(ts)
        return val / 1000.0 if val > 1e11 else val
    except (ValueError, TypeError):
        if isinstance(ts, str):
            raw = ts.strip()
            cleaned = raw.replace(" UTC", "").replace(" +0000", "+00:00")
            if cleaned.endswith("Z"):
                cleaned = cleaned[:-1] + "+00:00"
            if "." in cleaned and ("+" in cleaned or "-" in cleaned[10:]):
                tz_idx = cleaned.rfind("+")
                if tz_idx == -1:
                    tz_idx = cleaned.rfind("-", 10)
                if tz_idx > 0:
                    prefix, tz_part = cleaned[:tz_idx].rstrip(), cleaned[tz_idx:]
                    if "." in prefix:
                        main, frac = prefix.split(".", 1)
                        cleaned = f"{main}.{frac[:6]}{tz_part}"
            try:
                return datetime.fromisoformat(cleaned).timestamp()
            except ValueError:
                return 0.0
        return 0.0


def is_moored_vessel(v):
    """Return True when a vessel is stationary (moored, anchored, aground, or < 0.5 kn)."""
    if not isinstance(v, dict):
        return False
    nav = str(v.get("nav_status") or "").lower()
    if "moor" in nav or "anchor" in nav or "aground" in nav:
        return True
    try:
        sog = float(v.get("sog", 0) or 0)
    except (ValueError, TypeError):
        sog = 0.0
    return sog < 0.5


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


ISO_COUNTRY_NAMES = {
    "AG": "Antigua & Barbuda", "AR": "Argentina", "AU": "Australia", "BB": "Barbados",
    "BD": "Bangladesh", "BE": "Belgium", "BG": "Bulgaria", "BH": "Bahrain",
    "BM": "Bermuda", "BR": "Brazil", "BS": "Bahamas", "BZ": "Belize",
    "CA": "Canada", "CL": "Chile", "CM": "Cameroon", "CN": "China",
    "CO": "Colombia", "CY": "Cyprus", "DE": "Germany", "DK": "Denmark",
    "EE": "Estonia", "EG": "Egypt", "ES": "Spain", "FI": "Finland",
    "FR": "France", "GB": "United Kingdom", "GI": "Gibraltar", "GR": "Greece",
    "HK": "Hong Kong", "HR": "Croatia", "ID": "Indonesia", "IE": "Ireland",
    "IL": "Israel", "IM": "Isle of Man", "IN": "India", "IS": "Iceland",
    "IT": "Italy", "JP": "Japan", "KH": "Cambodia", "KN": "St. Kitts & Nevis",
    "KR": "South Korea", "KW": "Kuwait", "KY": "Cayman Islands", "LK": "Sri Lanka",
    "LR": "Liberia", "LT": "Lithuania", "LV": "Latvia", "MH": "Marshall Islands",
    "MM": "Myanmar", "MT": "Malta", "MU": "Mauritius", "MX": "Mexico",
    "MY": "Malaysia", "NG": "Nigeria", "NL": "Netherlands", "NO": "Norway",
    "NZ": "New Zealand", "OM": "Oman", "PA": "Panama", "PE": "Peru",
    "PH": "Philippines", "PK": "Pakistan", "PL": "Poland", "PT": "Portugal",
    "PW": "Palau", "QA": "Qatar", "RO": "Romania", "RU": "Russia",
    "SA": "Saudi Arabia", "SC": "Seychelles", "SE": "Sweden", "SG": "Singapore",
    "SL": "Sierra Leone", "SN": "Senegal", "TG": "Togo", "TH": "Thailand",
    "TR": "Turkey", "TW": "Taiwan", "TZ": "Tanzania", "UA": "Ukraine",
    "US": "USA", "VC": "St. Vincent", "VG": "British Virgin Islands",
    "VN": "Vietnam", "VU": "Vanuatu", "ZA": "South Africa",
}


def resolve_flag_name(flag_code, fallback="International"):
    if not isinstance(flag_code, str):
        return fallback
    code = flag_code.strip().upper()
    if len(code) != 2 or not code.isalpha():
        return fallback
    return ISO_COUNTRY_NAMES.get(code, code)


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


def prune_stale_vessels(
    fleet,
    max_age_hours=36,
    gl_max_age_hours=24,
    underway_max_age_minutes=45,
    min_total=1500,
    min_gl=20,
    logger=None,
):
    """Keep moored ships up to 24–36h, but strictly expire outdated underway/moving positions."""
    now_ts = time.time()
    gl_moored_cutoff = now_ts - (gl_max_age_hours * 3600)
    global_moored_cutoff = now_ts - (max_age_hours * 3600)
    underway_cutoff = now_ts - (underway_max_age_minutes * 60)
    hard_cutoff = now_ts - (72 * 3600)

    gl_kept = []
    gl_moored_all = []
    other_kept = []
    other_moored_all = []
    dropped_underway = 0

    for k, v in fleet.items():
        ts = normalize_ts(v.get("last_updated"))
        moored = is_moored_vessel(v)
        is_gl = is_great_lakes_vessel(v)

        if not moored:
            # Never keep outdated moving ships on the water
            if ts >= underway_cutoff:
                (gl_kept if is_gl else other_kept).append((k, v))
            else:
                dropped_underway += 1
            continue

        if is_gl:
            gl_moored_all.append((k, v))
            if ts >= gl_moored_cutoff:
                gl_kept.append((k, v))
        else:
            other_moored_all.append((k, v))
            if ts >= global_moored_cutoff:
                other_kept.append((k, v))

    # Only fall back to slightly older moored ships if basin count is tiny (never revive stale underway boats)
    if len(gl_kept) < min_gl:
        gl_moored_all.sort(key=lambda kv: normalize_ts(kv[1].get("last_updated")), reverse=True)
        existing_keys = {k for k, _ in gl_kept}
        for k, v in gl_moored_all:
            if k in existing_keys:
                continue
            if normalize_ts(v.get("last_updated")) < hard_cutoff and len(gl_kept) >= min_gl:
                break
            gl_kept.append((k, v))
            existing_keys.add(k)
            if len(gl_kept) >= min_gl:
                break

    if len(other_kept) < min_total:
        other_moored_all.sort(key=lambda kv: normalize_ts(kv[1].get("last_updated")), reverse=True)
        existing_keys = {k for k, _ in other_kept}
        for k, v in other_moored_all:
            if k in existing_keys:
                continue
            if normalize_ts(v.get("last_updated")) < hard_cutoff and len(other_kept) >= min_total:
                break
            other_kept.append((k, v))
            existing_keys.add(k)
            if len(other_kept) >= min_total:
                break

    gl_kept.sort(key=lambda kv: normalize_ts(kv[1].get("last_updated")), reverse=True)
    other_kept.sort(key=lambda kv: normalize_ts(kv[1].get("last_updated")), reverse=True)

    if logger and (len(fleet) != len(gl_kept) + len(other_kept) or dropped_underway > 0):
        logger.info(
            "Pruned stale vessels (dropped_underway>%dm=%d, kept_GL=%d, kept_Global=%d, moored_cutoff=%dh/%dh).",
            underway_max_age_minutes, dropped_underway, len(gl_kept), len(other_kept), gl_max_age_hours, max_age_hours,
        )

    rebuilt = {}
    for k, v in gl_kept:
        rebuilt[k] = v
    for k, v in other_kept:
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
    parsed_packet_ts = normalize_ts(time_utc_str)
    packet_ts = parsed_packet_ts if (now_ts - 86400 <= parsed_packet_ts <= now_ts + 300) else now_ts
    is_pos_report = msg_type in (
        "PositionReport", "StandardClassBPositionReport", "ExtendedClassBPositionReport"
    )
    msg_body = data.get("Message", {})
    pos = msg_body.get(msg_type, {}) if isinstance(msg_body, dict) and is_pos_report else {}

    raw_lat = pos.get("Latitude") if pos.get("Latitude") is not None else meta.get("latitude")
    raw_lon = pos.get("Longitude") if pos.get("Longitude") is not None else meta.get("longitude")
    has_valid_coords = is_valid_coord(raw_lat, raw_lon)

    if mmsi not in vessels_db:
        if not has_valid_coords or not is_pos_report:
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
            "last_updated": packet_ts,
        }
        if lake_name:
            rec["lake"] = lake_name
        vessels_db[mmsi] = rec

    v = vessels_db[mmsi]
    # Only refresh position timestamp when an authentic position packet with valid coordinates arrives
    if is_pos_report and has_valid_coords:
        if packet_ts < normalize_ts(v.get("last_updated")):
            return None
        v["last_updated"] = packet_ts
        v["time_utc"] = time_utc_str
        v["ais_status"] = "LIVE"

    if meta.get("ShipName"):
        name = meta["ShipName"].strip().lstrip("@")
        if name:
            v["name"] = name
    if isinstance(meta.get("source"), str) and meta["source"].strip():
        v["source"] = meta["source"].strip()
    if isinstance(meta.get("station"), str) and meta["station"].strip():
        v["station"] = meta["station"].strip()

    if is_pos_report:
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
            sog_val = float(pos["Sog"])
            if 0.0 <= sog_val < 102.0:  # 102.3 is AIS "not available" sentinel
                v["sog"] = round(sog_val, 1)
        if "Cog" in pos and pos["Cog"] is not None:
            cog_val = float(pos["Cog"])
            if 0.0 <= cog_val < 360.0:  # 360.0 is AIS "not available" sentinel
                v["cog"] = round(cog_val, 1)
        if "TrueHeading" in pos and pos["TrueHeading"] not in (None, 511):
            hdg_val = float(pos["TrueHeading"])
            if 0.0 <= hdg_val < 360.0:
                v["heading"] = round(hdg_val, 1)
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
            for src_key, dst_key in (("A", "to_bow"), ("B", "to_stern"), ("C", "to_port"), ("D", "to_starboard")):
                val = dim.get(src_key)
                if isinstance(val, (int, float)) and val >= 0:
                    v[dst_key] = int(round(val))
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


def process_openwaters_event(ev, vessels_db, update_batch=None):
    """Parse one Open Waters AIS /v1/stream event frame and update vessels_db."""
    if not isinstance(ev, dict) or ev.get("type") != "event":
        return None
    msg_type = ev.get("msg_type")
    if msg_type not in OPENWATERS_VESSEL_MSG_TYPES:
        return None

    mmsi_raw = ev.get("mmsi")
    try:
        mmsi = int(mmsi_raw)
    except (ValueError, TypeError):
        return None
    if mmsi < 100000000:
        # Skip 7-digit base stations and non-vessel AtoNs
        return None

    body = ev.get("message") if isinstance(ev.get("message"), dict) else {}
    adapted = {
        "MessageType": msg_type,
        "MetaData": {
            "MMSI": mmsi,
            "time_utc": ev.get("time") or "",
            "latitude": ev.get("lat"),
            "longitude": ev.get("lon"),
            "ShipName": body.get("Name") or body.get("ShipName") or "",
            "source": ev.get("source") or "",
            "station": ev.get("station") or "",
        },
        "Message": {msg_type: body},
    }
    return process_ais_payload(adapted, vessels_db, update_batch=update_batch)


def process_openwaters_feature(feature, vessels_db, update_batch=None):
    """Parse one GeoJSON Feature from Open Waters GET /v1/vessels and update vessels_db."""
    if not isinstance(feature, dict):
        return None
    props = feature.get("properties")
    geom = feature.get("geometry")
    if not isinstance(props, dict) or not isinstance(geom, dict):
        return None
    if props.get("kind") and props.get("kind") != "vessel":
        return None

    mmsi_raw = props.get("mmsi") or feature.get("id")
    try:
        mmsi = int(mmsi_raw)
    except (ValueError, TypeError):
        return None
    if mmsi < 100000000:
        return None

    coords = geom.get("coordinates")
    if not isinstance(coords, (list, tuple)) or len(coords) < 2:
        return None
    raw_lon, raw_lat = coords[0], coords[1]
    if not is_valid_coord(raw_lat, raw_lon):
        return None

    now_ts = time.time()
    seen_str = props.get("seen") or ""
    parsed_ts = normalize_ts(seen_str)
    if parsed_ts <= 0.0 or parsed_ts > now_ts + 300:
        return None

    cur_lat = round(float(raw_lat), 5)
    cur_lon = round(float(raw_lon), 5)
    existing = vessels_db.get(mmsi)
    if existing and parsed_ts < normalize_ts(existing.get("last_updated")):
        return None

    strait_name, lake_name = detect_strait_or_lake(cur_lat, cur_lon)
    if existing is None:
        v = {
            "mmsi": mmsi,
            "name": f"VESSEL-{mmsi}",
            "imo": 0,
            "flag": get_country_from_mmsi(mmsi),
            "type": "Cargo Ship",
            "cargo": "Commercial Cargo",
            "lat": cur_lat,
            "lon": cur_lon,
            "sog": 0.0,
            "cog": 0.0,
            "heading": 0.0,
            "draft": 8.0,
            "length": 180,
            "width": 28,
            "last_port": "EN ROUTE",
            "eta": "--:--",
            "ais_status": "LIVE",
            "nav_status": "Moored / At anchor",
            "score": 85,
            "strait": strait_name,
            "direction": "En Route",
            "track": [[cur_lat, cur_lon]],
            "time_utc": seen_str,
            "last_updated": parsed_ts,
        }
        vessels_db[mmsi] = v
    else:
        v = existing
        v["lat"] = cur_lat
        v["lon"] = cur_lon
        v["strait"] = strait_name
        v["time_utc"] = seen_str
        v["last_updated"] = parsed_ts
        v["ais_status"] = "LIVE"
        if not v.get("track"):
            v["track"] = [[cur_lat, cur_lon]]
        else:
            last_pt = v["track"][-1]
            if abs(last_pt[0] - cur_lat) > 0.0005 or abs(last_pt[1] - cur_lon) > 0.0005:
                v["track"].append([cur_lat, cur_lon])
                if len(v["track"]) > 30:
                    v["track"] = v["track"][-30:]

    if lake_name:
        v["lake"] = lake_name
    else:
        v.pop("lake", None)

    raw_name = props.get("name")
    if isinstance(raw_name, str):
        clean_name = raw_name.strip().lstrip("@")
        if clean_name:
            v["name"] = clean_name
    if props.get("imo"):
        try:
            v["imo"] = int(props["imo"])
        except (ValueError, TypeError):
            pass
    if isinstance(props.get("callsign"), str) and props["callsign"].strip():
        v["call_sign"] = props["callsign"].strip()
    raw_flag = props.get("flag")
    if isinstance(raw_flag, str):
        code = raw_flag.strip().upper()
        if len(code) == 2 and code.isalpha():
            v["flag_code"] = code
            v["flag"] = resolve_flag_name(code, fallback=v.get("flag") or get_country_from_mmsi(mmsi))
    if isinstance(props.get("source"), str) and props["source"].strip():
        v["source"] = props["source"].strip()
    if isinstance(props.get("station"), str) and props["station"].strip():
        v["station"] = props["station"].strip()
    for key in ("to_bow", "to_stern", "to_port", "to_starboard"):
        raw_dim = props.get(key)
        if raw_dim is not None:
            try:
                dim_val = int(round(float(raw_dim)))
                if 0 <= dim_val <= 600:
                    v[key] = dim_val
            except (ValueError, TypeError):
                pass
    if props.get("type"):
        v["type"] = map_ship_type(props["type"])
        v["cargo_type_code"] = props["type"]
    if props.get("length"):
        try:
            length_val = int(round(float(props["length"])))
            if length_val > 0:
                v["length"] = length_val
        except (ValueError, TypeError):
            pass
    if props.get("beam"):
        try:
            beam_val = int(round(float(props["beam"])))
            if beam_val > 0:
                v["width"] = beam_val
        except (ValueError, TypeError):
            pass
    if props.get("draught"):
        try:
            draft_val = float(props["draught"])
            if 0.0 < draft_val < 30.0:
                v["draft"] = round(draft_val, 1)
        except (ValueError, TypeError):
            pass
    if isinstance(props.get("destination"), str) and props["destination"].strip():
        v["destination"] = props["destination"].strip()
    if isinstance(props.get("eta"), str) and props["eta"].strip():
        v["eta"] = props["eta"].strip()

    sog_raw = props.get("sog")
    if sog_raw is not None:
        try:
            sog_val = float(sog_raw)
            if 0.0 <= sog_val < 102.0:
                v["sog"] = round(sog_val, 1)
        except (ValueError, TypeError):
            pass
    cog_raw = props.get("cog")
    if cog_raw is not None:
        try:
            cog_val = float(cog_raw)
            if 0.0 <= cog_val < 360.0:
                v["cog"] = round(cog_val, 1)
        except (ValueError, TypeError):
            pass
    hdg_raw = props.get("heading")
    if hdg_raw is not None and hdg_raw != 511:
        try:
            hdg_val = float(hdg_raw)
            if 0.0 <= hdg_val < 360.0:
                v["heading"] = round(hdg_val, 1)
        except (ValueError, TypeError):
            pass
    else:
        v["heading"] = v.get("cog", 0.0)

    nav_code = props.get("nav_status")
    if nav_code is not None:
        v["nav_status_code"] = nav_code
        v["nav_status"] = NAV_STATUS_MAP.get(
            nav_code,
            "Underway" if v.get("sog", 0) >= 0.5 else "Moored",
        )
    elif v.get("sog", 0) < 0.6:
        v["nav_status"] = "Moored / At anchor"
    else:
        v["nav_status"] = "Underway using engine"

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
