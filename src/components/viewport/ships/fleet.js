// What is known about particular ships that AIS doesn't say: whose colours they wear, how big they are
// when the transponder leaves it out, and which barge a lake tug is normally joined to.

const WHITE = 0xeef0ef;

// topside, white bands at the ends ("sheer"), forecastle, funnel and its bands, taken from photographs
export const FLEETS = {
  interlake: { topside: 0x6e2822, bow: 0x5c211d, fc: 'step', stack: 0x1c1f22, bands: [[0.42, 0.72, 0xe07a2a]], twin: 'pair', boom: 0x8a3a30 },
  american: { topside: 0x1d2124, sheer: WHITE, fc: 'swept', stack: 0x1c1f22, bands: [[0.36, 0.46, 0xe9ecec], [0.46, 0.56, 0xb23a30], [0.56, 0.66, 0xe9ecec]], twin: 'wide', boom: 0xe3e6e6 },
  greatLakes: { topside: 0x8f2f28, sheer: WHITE, fc: 'swept', slash: [0x23282b, 0x9a9b98], stack: 0x9aa0a4, cap: 0.62, bands: [], twin: 'wide', boom: 0xe3e6e6 },
  csl: { topside: 0x8c1f28, sheer: WHITE, fc: 'step', stack: 0x1c1f22, bands: [[0.02, 0.34, 0xc4502c], [0.34, 0.52, 0xf1f3f2]], text: 'CANADA STEAMSHIP LINES', boom: 0xcfd5d7 },
  algoma: { topside: 0x1e3048, sheer: WHITE, fc: 'step', stack: 0x1e3048, bands: [[0.38, 0.72, 0xeef0ef]], text: null, boom: 0xe3e6e6 },
  burns: { topside: 0x7a332a, bow: 0x1d2124, sheer: WHITE, fc: 'swept', stack: 0x1c1f22, bands: [[0.4, 0.7, 0x7a332a]], twin: 'wide', boom: 0xe3e6e6 },
  alpena: { topside: 0xc9c19a, fc: 'step', stack: 0x1c1f22, bands: [[0.2, 0.42, 0xa8322a], [0.42, 0.52, 0xf1f3f2]], darkText: true, gear: false, boom: 0xe3e6e6 },
  vanEnkevort: { topside: 0x1d2124, sheer: WHITE, stack: 0x1d2124, bands: [[0.4, 0.7, WHITE]], boom: 0xe3e6e6 },
  plain: { topside: 0x1d2124, stack: 0x1d2124, bands: [[0.4, 0.7, WHITE]], boom: 0xe3e6e6 },
};

// name, fleet, length and beam in metres, and whether the ship carries unloading gear
const LAKERS = [
  [/^paul r\.? tregurtha/, 'interlake', 308.9, 32], [/^james r\.? barker/, 'interlake', 306, 32], [/^mesabi miner/, 'interlake', 306, 32], [/^hon\.? james l\.? oberstar/, 'interlake', 245.7, 22.9],
  [/^lee a\.? tregurtha/, 'interlake', 251.8, 22.9], [/^kaye e\.? barker/, 'interlake', 233.8, 21.3], [/^herbert c\.? jackson/, 'interlake', 210.3, 22.9], [/^mark w\.? barker/, 'interlake', 194.8, 23.8], [/^stewart j\.? cort/, 'interlake', 304.8, 32],
  [/^american century/, 'american', 304.8, 32], [/^american integrity/, 'american', 304.8, 32], [/^american spirit/, 'american', 306, 32], [/^walter j\.? mccarthy/, 'american', 304.8, 32], [/^indiana harbor/, 'american', 304.8, 32],
  [/^american courage/, 'american', 193.9, 23.8], [/^american mariner/, 'american', 222.5, 23.8], [/^h\.? lee white/, 'american', 214.6, 23.8], [/^sam laud/, 'american', 193.5, 20.7], [/^john j\.? boland/, 'american', 207.3, 23.8],
  [/^edwin h\.? gott/, 'greatLakes', 306, 32], [/^edgar b\.? speer/, 'greatLakes', 306, 32], [/^presque isle/, 'greatLakes', 304.8, 31.9], [/^roger blough/, 'greatLakes', 261.5, 32], [/^great republic/, 'greatLakes', 193.4, 20.7],
  [/^arthur m\.? anderson/, 'greatLakes', 233.8, 21.3], [/^cason j\.? callaway/, 'greatLakes', 233.8, 21.3], [/^philip r\.? clarke/, 'greatLakes', 233.8, 21.3], [/^john g\.? munson/, 'greatLakes', 234.2, 22],
  [/^burns harbor/, 'burns', 304.8, 32], [/^alpena$/, 'alpena', 158.3, 20.4],
  [/^calumet$/, null, 192, 20.7], [/^manitowoc$/, null, 192, 20.7], [/^joseph l\.? block/, null, 221.9, 23.8], [/^wilfred sykes/, null, 206.7, 21.3],
  [/^algoma (equinox|harvester|guardian|strongfield|discovery)$/, 'algoma', 225.6, 23.8, false], [/^(tim s\.? dool|john d\.? leitch|radcliffe r\.? latimer)$/, 'algoma', 222.5, 23.8], [/^algoma /, 'algoma', 225.6, 23.8],
  [/^csl (welland|st-?laurent)$/, 'csl', 225.5, 23.8, false], [/^(oakglen|spruceglen|pineglen|cedarglen)$/, 'csl', 222.5, 23.2, false],
  [/^(csl |rt\.? hon\.? paul j|baie (comeau|st)|whitefish bay|thunder bay|frontenac$|atlantic huron|nukumi)/, 'csl', 225.5, 23.8],
  [/^g3 marquis/, null, 225.6, 23.8, false],
];

// tug, barge, cargo, overall length and beam of the two joined, fleet
const UNITS = [
  [/^dorothy ann/, 'Pathfinder', 'ore', 216.8, 21.3, 'interlake'],
  [/^joyce l\.? van ?enkevort/, 'Great Lakes Trader', 'ore', 257.3, 23.8, 'vanEnkevort'],
  [/^clyde s\.? van ?enkevort/, 'Erie Trader', 'ore', 257.3, 23.8, 'vanEnkevort'],
  [/^dirk s\.? van ?enkevort/, 'Michigan Trader', 'ore', 257, 23.8, 'vanEnkevort'],
  [/^defiance$/, 'Ashtabula', 'ore', 214, 23.8, 'american'],
  [/^samuel de champlain/, 'Innovation', 'cement', 165.8, 21.3, 'plain'],
  [/^g\.? ?l\.? ostrander/, 'Integrity', 'cement', 165.5, 21.3, 'plain'],
  [/^undaunted$/, 'Pere Marquette 41', 'ore', 150.6, 17.7, 'plain'],
  [/^prentiss brown/, 'St. Marys Challenger', 'cement', 168, 17, 'plain'],
  [/^bradshaw mckee/, 'St. Marys Conquest', 'cement', 133, 16.8, 'plain'],
  [/^caroline mckee/, 'Commander', 'cement', 150, 22, 'plain'],
];

const nameOf = (v) => String(v?.name || '').toLowerCase().replace(/\s+/g, ' ').trim();

/** Names repeat round the world, so the lake fleets are only recognised on the lakes and the river below them. */
export function onLakes(v) {
  const lat = Number(v?.lat), lon = Number(v?.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return false;
  return (lat > 41.2 && lat < 49.1 && lon > -92.5 && lon < -76) || (lat > 43.8 && lat < 50.5 && lon >= -76 && lon < -64);
}

/** A laker known by name: { fleet, L, B, gear }, or null. */
export function lakerOf(v) {
  if (!onLakes(v)) return null;
  const n = nameOf(v), hit = LAKERS.find(([re]) => re.test(n));
  return hit ? { fleet: hit[1], L: hit[2], B: hit[3], gear: hit[4] !== false } : null;
}

/**
 * A tug and barge joined as one vessel: { barge, cargo, L, B, fleet, aft }. `aft` is how far the tug's own middle
 * sits behind the middle of the pair, because its transponder reports the tug alone.
 */
export function unitOf(v) {
  const L = Number(v?.length) || 0, B = Number(v?.width) || 0, stock = B === 28 && (L === 180 || L === 185);
  const type = String(v?.type || '');
  if (/pleasure|passenger|sail|fish|military/i.test(type)) return null;
  const hit = onLakes(v) && UNITS.find(([re]) => re.test(nameOf(v)));
  if (hit) {
    const whole = !stock && L > 80;
    return { barge: hit[1], cargo: hit[2], L: whole ? L : hit[3], B: hit[4], fleet: hit[5], aft: whole ? 0 : hit[3] / 2 - (!stock && L > 15 ? L : TUG) / 2 };
  }
  // A tug sending the length of a ship is sending the length of what it pushes
  if (/tug|tow/i.test(type) && !stock && L >= 110 && L <= 270 && B >= 14 && L / B > 4.5) return { barge: null, cargo: 'cement', L, B, fleet: 'plain', aft: 0 };
  return null;
}
export const TUG = 38;

const JUNIPER = /\b(juniper|willow|kukui|elm|walnut|spar|maple|aspen|sycamore|cypress|oak|hickory|fir|hollyhock|sequoia|alder)\b/;
const KEEPER = /\b(ida lewis|katherine walker|abbie burgess|marcus hanna|james rankin|joshua appleby|frank drew|anthony petit|barbara mabrity|william tate|harry claiborne|maria bray|henry blake|george cobb)\b/;
const INLAND = /\b(buckthorn|bluebell|ouachita|cimarron|obion|scioto|osage|sangamon|chippewa|cheyenne|kickapoo|kanawha|patoka|chena|muskingum|wyaconda|smilax|gasconade|wedge|sumac|elderberry|bayberry)\b/;
const BAY = /\b(katmai|bristol|mobile|biscayne|neah|morro|penobscot|thunder|sturgeon) bay\b/;
const HARBOUR = /\b(hawser|sledge|line|wire|capstan|chock|swivel|tackle|bridle|pendant|shackle|cleat)\b/;

/** Coast guard ships that aren't white patrol cutters: [model, length, beam]. */
export function guardShip(v, guard) {
  if (!guard) return null;
  const n = nameOf(v), us = !/^ccgs/.test(n);
  if (us && /\bhealy\b/.test(n)) return ['icebreaker', 128, 25];
  if (us && /\bpolar (star|sea)\b/.test(n)) return ['icebreaker', 122, 25.5];
  if (us && /\bstoris\b/.test(n)) return ['icebreaker', 110, 24.4];
  if (us && /\bmackinaw\b/.test(n)) return ['icebreaker', 73, 17.8];
  if (us && JUNIPER.test(n)) return ['buoyTender', 68.6, 14];
  if (us && KEEPER.test(n)) return ['buoyTender', 53.3, 11];
  if (us && INLAND.test(n)) return ['buoyTender', 30, 7.3];
  if (us && BAY.test(n)) return ['iceTug', 42.7, 11.4];
  if (us && HARBOUR.test(n)) return ['iceTug', 19.8, 5.8];
  if (!us) return [Number(v?.length) && Number(v?.length) < 30 && Number(v?.width) !== 28 ? 'rescue' : 'icebreaker', 72, 14];
  return null;
}
