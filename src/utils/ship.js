import { getVesselTimestampMs, isMooredVessel } from './vesselFilters';

// One source for ship kinds: chart markers, list glyphs and the key all read from here.
// The selected ship is marked by a dark-cased light-blue ring, never by its own colour.
export const SHIP_KINDS = [
  { key: 'cargo', label: 'Cargo', day: '#a86c00', night: '#f2b632' },
  { key: 'tanker', label: 'Tanker', day: '#d4450c', night: '#ff8a4c' },
  { key: 'passenger', label: 'Passenger', day: '#3450d1', night: '#8ea2ff' },
  { key: 'yacht', label: 'Yacht', day: '#8246cc', night: '#c39bff' },
  { key: 'sail', label: 'Sail', day: '#0b8277', night: '#45d6c6' },
  { key: 'tug', label: 'Tug and pilot', day: '#0a70ab', night: '#56bdf5' },
  { key: 'fishing', label: 'Fishing', day: '#2b7d3c', night: '#6fd07e' },
  { key: 'military', label: 'Military', day: '#b3152f', night: '#ff6b7d' },
  { key: 'other', label: 'Other', day: '#5d6c76', night: '#9fb0bb' },
];

const KIND_BY_KEY = Object.fromEntries(SHIP_KINDS.map((k) => [k.key, k]));

const RULES = [
  ['military', /military|navy|warship|coast guard|destroyer|frigate|corvette|patrol/, /\b(uss|hms|hmcs|uscg|uscgc|hnlms|fgs|hmas|hnzms)\b|^(cgc?|ccgs)\b/],
  ['tanker', /tanker|crude|oil|chemical|lng|lpg/, null],
  ['sail', /sail|catamaran|trimaran|schooner|ketch|sloop/, /sailboat|catamaran|trimaran|windcat|fastcat|seacat|schooner|ketch|sloop|\b(s\/v|sv|s\/c)\b/],
  ['passenger', /passenger|ferry|cruise|liner|ro-pax/, /liner|ro-pax/],
  ['yacht', /pleasure|yacht/, null],
  ['tug', /tug|tow|pilot|dredger|special|supply|barge/, null],
  ['fishing', /fish|trawler/, null],
  ['cargo', /cargo|carrier|container|freighter|bulk/, null],
];

const kindCache = new WeakMap();

export function shipKind(v) {
  if (!v) return 'other';
  const hit = kindCache.get(v);
  if (hit) return hit;
  const type = String(v.type || '').toLowerCase();
  const name = String(v.name || '').toLowerCase();
  let kind = 'other';
  for (const [key, typeRe, nameRe] of RULES) {
    if (typeRe.test(type) || (nameRe && nameRe.test(name))) {
      kind = key;
      break;
    }
  }
  kindCache.set(v, kind);
  return kind;
}

export function kindColor(kind, dark) {
  const k = KIND_BY_KEY[kind] || KIND_BY_KEY.other;
  return dark ? k.night : k.day;
}

const num = (x) => (typeof x === 'number' && Number.isFinite(x) ? x : null);
const inCircle = (x) => num(x) !== null && x >= 0 && x <= 360;

/** Speed in knots, or null when the transponder sent "not available". */
export function speedOf(v) {
  const s = num(v?.sog);
  return s !== null && s >= 0 && s < 70 ? s : null;
}

export function courseOf(v) {
  return inCircle(v?.cog) ? v.cog % 360 : null;
}

/** True heading, falling back to course. A still ship reporting 0/0 has no usable heading. */
export function headingOf(v) {
  const h = inCircle(v?.heading) ? v.heading % 360 : null;
  const c = courseOf(v);
  if (!h && !c && isMooredVessel(v)) return null;
  return h ? h : (c ?? h);
}

/**
 * Dimensions as reported, in metres. The relay substitutes stock values when a ship
 * sends none (180 x 28, 185 x 28, draught 8.0/8.5/9.5), so those are treated as absent,
 * as is anything longer than the largest ships of that kind afloat (mistyped dimensions are common).
 */
const LONGEST = { yacht: 200, sail: 145, tug: 240, fishing: 150 };

export function dimensionsOf(v) {
  let length = num(v?.length);
  let beam = num(v?.width);
  const stock = beam === 28 && (length === 180 || length === 185);
  if (stock || !length || length <= 0 || length > (LONGEST[shipKind(v)] || 400.5)) length = null;
  if (stock || !beam || beam <= 0 || beam > 130) beam = null;
  if (length && beam && beam > length) beam = null;
  let draught = num(v?.draft);
  if (!draught || draught <= 0 || draught > 26 || draught === 8 || draught === 8.5 || draught === 9.5) draught = null;
  if (draught && length && draught > length / 4) draught = null;
  return { length, beam, draught };
}

export function antennaOf(v) {
  const bow = num(v?.to_bow ?? v?.dim_a);
  const stern = num(v?.to_stern ?? v?.dim_b);
  const port = num(v?.to_port ?? v?.dim_c);
  const starboard = num(v?.to_starboard ?? v?.dim_d);
  if ([bow, stern, port, starboard].some((n) => n === null || n < 0)) return null;
  if (bow + stern <= 0 || port + starboard <= 0) return null;
  return { bow, stern, port, starboard };
}

export function destinationOf(v) {
  const d = String(v?.destination || '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  if (!d || /^(en route|last update time|none|n\/?a|unknown|not reported|[-.@0\s]+)$/i.test(d)) return null;
  return d;
}

/** AIS sends arrival as "MM-DD HH:mm" in UTC with no year. */
export function etaOf(v) {
  const raw = String(v?.eta || '').trim();
  const m = raw.match(/^(\d{2})-(\d{2}) (\d{2}):(\d{2})$/);
  if (!m) return null;
  const [mo, day, h, min] = m.slice(1).map(Number);
  if (mo < 1 || mo > 12 || day < 1 || day > 31 || h > 23 || min > 59) return null;
  // AIS sends no year, so take the nearest one. Crews often leave the last voyage's time in place: drop it.
  const now = new Date();
  const [date] = [-1, 0, 1]
    .map((d) => new Date(Date.UTC(now.getUTCFullYear() + d, mo - 1, day, h, min)))
    .sort((a, b) => Math.abs(a - now) - Math.abs(b - now));
  if (now - date > 2 * 86400000) return null;
  return `${new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(date)}, ${m[3]}:${m[4]} UTC`;
}

let regionNames = null;
try {
  regionNames = new Intl.DisplayNames(undefined, { type: 'region' });
} catch {
  regionNames = null;
}

export function flagOf(v) {
  const flag = String(v?.flag || '').trim();
  const code = /^[A-Z]{2}$/i.test(flag) ? flag : null;
  if (code && regionNames) {
    try {
      return regionNames.of(code.toUpperCase()) || flag;
    } catch {
      return flag;
    }
  }
  return !flag || /^(unknown|international)$/i.test(flag) ? null : flag;
}

export function areaOf(v) {
  const a = v?.lake || v?.strait;
  return a && a !== 'High Seas' ? a : null;
}

export function imoOf(v) {
  const imo = Number(v?.imo);
  return Number.isInteger(imo) && imo >= 1000000 && imo <= 9999999 ? imo : null;
}

export function statusOf(v) {
  return v?.nav_status || (isMooredVessel(v) ? 'Moored or at anchor' : 'Under way');
}

export function ageMs(v, now = Date.now()) {
  const ts = getVesselTimestampMs(v);
  return ts ? Math.max(0, now - ts) : Infinity;
}

export function formatAge(ms, { short = false } = {}) {
  if (!Number.isFinite(ms)) return short ? '' : 'Time not reported';
  const s = Math.floor(ms / 1000);
  const [n, unit] = s < 60 ? [s, 's'] : s < 3600 ? [Math.floor(s / 60), 'min'] : s < 86400 ? [Math.floor(s / 3600), 'h'] : [Math.floor(s / 86400), 'd'];
  return short ? `${n} ${unit}` : `${n} ${unit} ago`;
}

export function formatLength(m, units = 'ft') {
  if (m === null || m === undefined) return null;
  return units === 'm' ? `${Math.round(m).toLocaleString()} m` : `${Math.round(m * 3.28084).toLocaleString()} ft`;
}

export function formatDraught(m, units = 'ft') {
  if (m === null || m === undefined) return null;
  return units === 'm' ? `${m.toFixed(1)} m` : `${(m * 3.28084).toFixed(1)} ft`;
}

export function formatAngle(deg) {
  return deg === null || deg === undefined ? null : `${String(Math.round(deg) % 360).padStart(3, '0')}°`;
}

/** Degrees and decimal minutes, the way positions are written on a chart. */
export function formatPosition(lat, lon) {
  if (num(lat) === null || num(lon) === null) return null;
  const part = (val, pos, neg, pad) => {
    const abs = Math.abs(val);
    let d = Math.floor(abs);
    let m = (abs - d) * 60;
    if (m >= 59.995) {
      d += 1;
      m = 0;
    }
    return `${String(d).padStart(pad, '0')}°${m.toFixed(2).padStart(5, '0')}′${val >= 0 ? pos : neg}`;
  };
  const wrapped = ((((lon + 180) % 360) + 360) % 360) - 180;
  return `${part(lat, 'N', 'S', 2)} ${part(wrapped, 'E', 'W', 3)}`;
}

export function buildReport(v, units, cargo) {
  const { length, beam, draught } = dimensionsOf(v);
  const lines = [
    v.name,
    `Type: ${v.type || 'Not reported'}`,
    `Flag: ${flagOf(v) || 'Not reported'}`,
    `MMSI: ${v.mmsi}`,
    `IMO: ${imoOf(v) || 'Not reported'}`,
    `Size: ${length && beam ? `${formatLength(length, units)} x ${formatLength(beam, units)}` : 'Not reported'}`,
    `Draught: ${formatDraught(draught, units) || 'Not reported'}`,
    `Position: ${formatPosition(v.lat, v.lon) || 'Not reported'}`,
    `Speed: ${speedOf(v) ?? 'Not reported'}${speedOf(v) !== null ? ' kn' : ''}`,
    `Heading: ${formatAngle(headingOf(v)) || 'Not reported'}`,
    `Destination: ${destinationOf(v) || 'Not reported'}`,
    ...(cargo ? [`Cargo: ${cargo.text}${cargo.basis === 'estimate' ? ' (estimated)' : ''}`] : []),
    `Status: ${statusOf(v)}`,
    `Last signal: ${formatAge(ageMs(v))}`,
  ];
  return lines.join('\n');
}
