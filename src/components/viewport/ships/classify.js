import { clamp } from './kit';
import { guardShip, lakerOf, unitOf } from './fleet';
import { mmsiMid } from '../../../utils/vesselBranding';

// AIS gives one broad type per ship, so "Cargo Ship" covers a 400 m container ship and an 85 m
// Rhine barge alike. Size, name, flag and status narrow it down to a model that looks like the ship.

// [label, default length, length range, length-to-beam range, default draught as a share of beam]
export const MODELS = {
  container: ['Container ship', 260, [100, 400], [5.4, 8], 0.32],
  bulker: ['Bulk carrier', 200, [110, 340], [5.2, 7.2], 0.38],
  carCarrier: ['Vehicle carrier', 200, [120, 230], [5.2, 6.8], 0.28],
  coaster: ['General cargo ship', 95, [38, 150], [4.6, 8], 0.38],
  dredger: ['Dredger', 90, [35, 180], [3.8, 7], 0.34],
  riverBarge: ['Inland barge', 100, [30, 140], [5.5, 12], 0.25],
  riverTanker: ['Inland tanker', 100, [30, 140], [5.5, 12], 0.25],
  laker: ['Great Lakes self-unloader', 225, [150, 310], [8, 10.2], 0.3],
  lakerClassic: ['Classic Great Lakes freighter', 210, [140, 310], [8, 10.2], 0.3],
  lakerBulk: ['Great Lakes bulk carrier', 222, [150, 310], [8, 10.2], 0.3],
  tugBarge: ['Tug and barge', 170, [80, 275], [5, 11.4], 0.32],
  tanker: ['Tanker', 180, [55, 340], [5, 7.2], 0.38],
  gasCarrier: ['Gas carrier', 230, [80, 345], [5.2, 7], 0.27],
  cruise: ['Cruise ship', 270, [120, 365], [6.2, 8.6], 0.23],
  ferry: ['Ferry', 110, [42, 230], [3.8, 7.4], 0.24],
  tourBoat: ['Passenger boat', 26, [9, 55], [3.2, 5.5], 0.22],
  yacht: ['Motor yacht', 24, [7, 130], [3.1, 6.6], 0.2],
  sailboat: ['Sailing yacht', 13, [6, 60], [3, 4.8], 0.25],
  catamaran: ['Sailing catamaran', 14, [8, 32], [1.75, 2.3], 0.1],
  tug: ['Tug', 29, [10, 48], [2.3, 3.5], 0.36],
  supply: ['Offshore supply vessel', 75, [40, 170], [3.8, 5.4], 0.3],
  trawler: ['Fishing vessel', 26, [8, 130], [2.9, 5.8], 0.4],
  warship: ['Warship', 145, [55, 200], [6.6, 9], 0.3],
  cutter: ['Patrol ship', 60, [24, 130], [4.8, 7.4], 0.3],
  buoyTender: ['Coast Guard buoy tender', 53, [18, 75], [3.6, 5.2], 0.29],
  iceTug: ['Coast Guard icebreaking tug', 42.7, [18, 46], [3.2, 4], 0.33],
  icebreaker: ['Icebreaker', 73, [30, 135], [3.7, 5.6], 0.31],
  pilot: ['Pilot boat', 16, [7, 45], [2.9, 4.2], 0.18],
  rescue: ['Rescue boat', 15, [6, 45], [2.8, 4], 0.18],
  patrol: ['Patrol boat', 16, [6, 30], [3, 4.6], 0.18],
  workboat: ['Harbour service boat', 15, [6, 50], [2.6, 4], 0.24],
};

const MARINE = {
  container: /\b(maersk|msc|cma cgm|ever [a-z]+|cosco|oocl|hmm|yang ming|ym|zim|hapag|express|one [a-z]+|x-press|gsl|seaspan|apl|wan hai|kmtc|sitc|evergreen|hyundai|cscl|tsingtao|samskip|containerships|teu)\b/,
  car: /\b(highway|höegh|hoegh|autoliner|car carrier|ro-?ro|vehicle|grande [a-z]+|morning [a-z]+|glovis|arc (independence|integrity|resolve)|tonsberg|leader|wallenius|ace)\b/,
  bulk: /\b(bulk(er)?|ore|berge|pacific [a-z]+|navios|star [a-z]+|genco|eagle)\b/,
  gas: /\b(lng|lpg|gas|methane|arctic (lady|princess|voyager))\b/,
  ferry: /\b(ferry|ferries|seaways|finlines|finn[a-z]+|viking (line|grace|glory)|stena|wsf|spirit of|pride of|queen of|isle of|connector|express|bc|mv coho|badger)\b/,
  sail: /\b(s\/?v|sy|s\/y|sailing|schooner|ketch|sloop|yawl|cutter rig)\b/,
  cat: /\b(catamaran|trimaran|s\/?cat|lagoon \d+|leopard \d+)\b/,
  dredge: /\b(dredg\w*|hopper|trailing suction)\b/,
};

// Lakers still in service (or preserved) with the pilothouse forward
const CLASSIC = /^(stewart j\.? cort|edward l\.? ryerson|arthur m\.? anderson|cason j\.? callaway|philip r\.? clarke|john g\.? munson|wilfred sykes|alpena|kaye e\.? barker|lee a\.? tregurtha|herbert c\.? jackson|hon\.? james l\.? oberstar|roger blough|cuyahoga|mississagi|ojibway|saginaw|manitowoc|william a\.? irvin|split rock silver|col\.? james m\.? schoonmaker|s\.?s\.? valley camp)\b/;

const INLAND_MID = new Set([203, 205, 207, 211, 218, 226, 227, 228, 244, 245, 246, 243, 253, 264, 267, 269, 270, 279]);

const real = (n) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : null);

/** Reported size, or null where the relay filled in stock figures. */
function size(v) {
  let L = real(v?.length), B = real(v?.width);
  if (B === 28 && (L === 180 || L === 185)) return [null, null];
  if (L && (L < 5 || L > 460)) L = null;
  if (B && (B < 1.5 || B > 80 || (L && B > L))) B = null;
  return [L, B];
}

export function shipModelKey(v) {
  const type = String(v?.type || '').toLowerCase(), name = String(v?.name || '').toLowerCase().trim();
  const status = String(v?.nav_status || '').toLowerCase();
  const [L, B] = size(v), len = L || 0;
  const ratio = L && B ? L / B : 0;
  const has = (re) => re.test(name);
  // Crews of coast guard ships often send "cargo ship", so an unmistakable name outranks the reported type
  const cutter = /^(uscgc?|cgc|cg|ccgs)\b|\bcoast ?guard\b/.test(name) || /^cg[ _]?\d+/.test(name);
  const guard = cutter || /\b(uscgc?|cgc|cg|ccgs|guardia|kustwacht|police|polizei|politi[ea]?|customs|border|douane|zoll|sheriff)\b/.test(name);
  const special = guardShip(v, cutter);
  if (special) return special[0];

  if (/military|navy|warship|destroyer|frigate|corvette|naval/.test(type) || /\b(uss|hms|hmcs|hnlms|fgs|hmas|hmnzs|warship|usns)\b/.test(name)) {
    if (guard) return len >= 24 ? 'cutter' : 'patrol';
    return len && len < 24 ? 'patrol' : len && len < 55 ? 'cutter' : 'warship';
  }
  if (/law|coast guard|patrol|police/.test(type) || (cutter && !/pleasure/.test(type)) || (guard && !/cargo|tanker|passenger|pleasure/.test(type))) return len >= 24 ? 'cutter' : 'patrol';
  if (unitOf(v)) return 'tugBarge';
  if (/search|rescue/.test(type)) return len >= 46 ? 'cutter' : 'rescue';
  if (/pilot/.test(type)) return len > 45 ? 'supply' : 'pilot';
  if (/tender/.test(type)) return len > 50 ? 'supply' : 'workboat';
  if (/dredg/.test(type) || has(MARINE.dredge)) return 'dredger';
  if (/tug|tow|barge/.test(type)) return len > 48 ? (len < 120 ? 'supply' : 'tug') : 'tug';
  if (/supply|offshore|special|anti-pollution|work/.test(type)) return len > 40 ? 'supply' : 'workboat';
  if (/fish|trawl/.test(type)) return 'trawler';
  if (/catamaran|trimaran/.test(type) || has(MARINE.cat)) return len > 32 ? 'ferry' : 'catamaran';
  if (/sail/.test(type) || (/pleasure|yacht/.test(type) && (status.includes('sailing') || has(MARINE.sail)))) return 'sailboat';
  if (/pleasure|yacht/.test(type)) return ratio && ratio < 2.3 && len > 8 && len < 30 ? 'catamaran' : 'yacht';
  if (/passenger|ferry|cruise|liner/.test(type)) {
    if (len && len < 42) return 'tourBoat';
    if (/cruise|liner/.test(type)) return 'cruise';
    if (/ferry/.test(type) || has(MARINE.ferry) || len < 160) return 'ferry';
    return len > 205 || ratio > 7.4 ? 'cruise' : 'ferry';
  }

  const inland = INLAND_MID.has(mmsiMid(v?.mmsi)) && len >= 30 && len <= 140 && (B ? B <= 17.5 : true) && ratio > 6.6 && !(real(v?.imo) >= 1000000);
  if (/tanker|crude|oil|chemical|gas|lng|lpg/.test(type)) {
    if (/gas|lng|lpg/.test(type) || has(MARINE.gas)) return 'gasCarrier';
    return inland ? 'riverTanker' : 'tanker';
  }
  if (/commercial|other/.test(type) || !type) {
    // Dredging, diving and unspecified craft: judge by size
    if (len > 130) return 'coaster';
    if (inland) return 'riverBarge';
    return len > 45 ? 'supply' : 'workboat';
  }
  if (inland) return 'riverBarge';
  const known = lakerOf(v);
  if (CLASSIC.test(name)) return 'lakerClassic';
  if (known) return known.gear ? 'laker' : 'lakerBulk';
  if (/laker/.test(type) || ((v?.is_great_lakes || v?.lake) && len >= 140 && ratio > 7.7)) return 'laker';
  if (len && len < 32) return 'workboat';
  if (/container/.test(type) || has(MARINE.container)) return len && len < 100 ? 'coaster' : 'container';
  if (/vehicle|ro-ro/.test(type) || (has(MARINE.car) && len > 120)) return 'carCarrier';
  if (/bulk|ore/.test(type)) return len && len < 110 ? 'coaster' : 'bulker';
  if (len && len < 125) return 'coaster';
  if (has(MARINE.bulk)) return 'bulker';
  if (len > 300 || real(v?.sog) > 16) return 'container';
  return 'bulker';
}

/** Model dimensions in metres: the ship's own, kept within what the design can plausibly be. */
export function shipDimensions(v, key = shipModelKey(v)) {
  const [, defL, [minL, maxL], [minR, maxR], dr] = MODELS[key];
  const known = unitOf(v) || lakerOf(v), special = guardShip(v, true);
  let [rl, rb] = size(v);
  if (key === 'tugBarge') { rl = known.L; rb = known.B; } else if (known && /^laker/.test(key)) { rl = rl || known.L; rb = rb || known.B; } else if (special && special[0] === key) { [, rl, rb] = special; }
  const L = clamp(rl || defL, minL, maxL);
  const B = clamp(rb || L / ((minR + maxR) / 2), L / maxR, L / minR);
  // The locks at the Soo and Welland set how deep a laker can load
  return { L, B, T: /^laker/.test(key) ? clamp(B * 0.34, 5.5, 8.8) : B * dr };
}
