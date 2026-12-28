import { LOCKS } from '../data/locks';
import { ageMs, dimensionsOf, headingOf, shipKind, speedOf } from './ship';
import { unitOf } from '../components/viewport/ships/fleet';
import { fetchVesselTrack24h } from './vesselTracks';

// Who is in the Soo Locks, who is coming, and who has been through, worked out from reported positions.

/** Whitefish Point to De Tour: everything a ship passes on its way to the locks. */
export const REGION = { minLat: 45.9, maxLat: 46.9, minLon: -85.2, maxLon: -83.7 };
const HERE = { lat: 46.503, lon: -84.3525 }, DEG = 60; // nautical miles in a degree
const COS = Math.cos((HERE.lat * Math.PI) / 180), MIN = 60000;
const plane = (lat, lon) => [(lon - HERE.lon) * COS * DEG, (lat - HERE.lat) * DEG];
export const milesFrom = (v) => Math.hypot(...plane(v.lat, v.lon));

// The shipping route downbound, Lake Superior first; distances are measured along it
const ROUTE = [
  [46.82, -84.92], [46.62, -84.78], [46.52, -84.64], [46.475, -84.56], [46.468, -84.46], [46.495, -84.415], [46.502, -84.37], [46.503, -84.3525],
  [46.501, -84.335], [46.488, -84.305], [46.44, -84.26], [46.36, -84.215], [46.27, -84.195], [46.19, -84.13], [46.09, -84.005], [45.98, -83.9],
].map(([a, b]) => plane(a, b));
const LOCK_AT = 7;
const RUN = ROUTE.reduce((out, p, i) => { out.push(i ? out[i - 1] + Math.hypot(p[0] - ROUTE[i - 1][0], p[1] - ROUTE[i - 1][1]) : 0); return out; }, []);

/** Miles past the locks, negative above them, and which way the river runs there. */
function along(v) {
  const [x, y] = plane(v.lat, v.lon);
  let best = null;
  for (let i = 1; i < ROUTE.length; i += 1) {
    const [ax, ay] = ROUTE[i - 1], dx = ROUTE[i][0] - ax, dy = ROUTE[i][1] - ay, len = Math.hypot(dx, dy);
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (len * len))), off = Math.hypot(x - ax - dx * t, y - ay - dy * t);
    if (!best || off < best.off) best = { off, at: RUN[i - 1] + len * t - RUN[LOCK_AT], ux: dx / len, uy: dy / len };
  }
  return best;
}
const facing = (v, ux, uy) => {
  const h = headingOf(v);
  if (h === null) return 0;
  const k = Math.sin((h * Math.PI) / 180) * ux + Math.cos((h * Math.PI) / 180) * uy;
  return k > 0.35 ? 1 : k < -0.35 ? -1 : 0;
};

const M = 1852;
export const CHAMBERS = LOCKS.sault.map(({ name, small, gates, fill, empty }, lock) => {
  const [a, b] = gates.map((g) => plane(g[2], g[3]).map((n) => n * M)), len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [p, q] = [plane(gates[0][0], gates[0][1]), plane(gates[0][4], gates[0][5])];
  return { lock, name, small, fill, empty, len, wide: Math.hypot(q[0] - p[0], q[1] - p[1]) * M, a, ux: (b[0] - a[0]) / len, uy: (b[1] - a[1]) / len };
});

/** Metres down a chamber from its upper gate, or null if the ship is not in it. */
function inside(c, v) {
  const [x, y] = plane(v.lat, v.lon).map((n) => n * M), dx = x - c.a[0], dy = y - c.a[1];
  const t = dx * c.ux + dy * c.uy, off = Math.abs(dx * c.uy - dy * c.ux);
  return off < c.wide / 2 + 14 && t > -10 && t < c.len + 10 ? { t, off } : null;
}

/** The chamber a ship is in and how far down it she lies. */
function chamberOf(v) {
  let at = null;
  CHAMBERS.forEach((c) => { const p = inside(c, v); if (p && (!at || p.off < at.off)) at = { ...p, c }; });
  return at;
}

/* ---- Water level ---- */

// Nobody broadcasts the level in a lock. It is worked out from when the ship stopped inside, which way she is bound,
// and how long that lock takes to fill or empty.
const TIE_UP = 4 * MIN; // lines ashore and gates shut before any water moves
const stays = new Map();

/** When a ship came to rest in the chamber she is in now, and whether she has moved off again. */
export function stayOf(series, lock) {
  let from = series.length;
  while (from > 0 && inside(CHAMBERS[lock], series[from - 1])) from -= 1;
  const run = series.slice(from), at = run.findIndex((p) => p.sog < 0.35);
  if (at < 0) return null;
  return { stopped: run[at].ts, left: run.slice(at).some((p) => p.sog >= 0.8 && p.ts - run[at].ts > TIE_UP) };
}

export function lockage(v, now = Date.now()) {
  const id = String(v.mmsi), at = ageMs(v, now) < 30 * MIN ? chamberOf(v) : null;
  if (!at) { stays.delete(id); return null; }
  const { c } = at, seen = now - ageMs(v, now), speed = speedOf(v) || 0;
  let s = stays.get(id);
  if (!s || s.lock !== c.lock) {
    // `blind`: she was already lying there when first seen, so only her track can say since when
    s = { lock: c.lock, dir: 0, stopped: null, left: false, blind: speed < 0.35, first: at.t / c.len, moving: speed >= 0.35, ask: 0 };
    stays.set(id, s);
  }
  if (now >= s.ask) {
    s.ask = Infinity;
    const mine = s;
    fetchVesselTrack24h(v.mmsi).then((t) => {
      const past = t && stayOf(t.sogStats.series, c.lock);
      if (!past) return;
      mine.blind = false;
      mine.stopped = Math.min(past.stopped, mine.stopped ?? Infinity);
      mine.left = mine.left || past.left;
    }).catch(() => { mine.ask = Date.now() + MIN; });
  }
  s.dir = s.dir || facing(v, c.ux, c.uy);
  if (!s.dir) return null;
  if (speed < 0.35 && s.stopped === null) s.stopped = seen;
  if (speed >= 0.8 && s.stopped !== null && seen - s.stopped > TIE_UP) s.left = true;
  const minutes = s.dir > 0 ? c.empty : c.fill, begun = s.stopped === null ? -1 : (now - s.stopped - TIE_UP) / (minutes * MIN);
  // First seen under way in the far half of the chamber: she is on her way out, not in
  const out = s.left || (s.stopped === null && s.moving && (s.dir > 0 ? s.first > 0.6 : s.first < 0.4));
  const unsure = s.blind && !out && begun < 1, done = out ? 1 : unsure ? 0 : Math.max(0, Math.min(1, begun));
  return {
    lock: c.lock, dir: s.dir, level: s.dir > 0 ? 1 - done : done, minutes: Math.ceil((1 - done) * minutes),
    phase: out ? 'leaving' : unsure ? 'unsure' : s.stopped === null ? 'entering' : begun < 0 ? 'tying' : done < 1 ? 'moving' : 'level',
  };
}

const isShip = (v) => {
  const { length } = dimensionsOf(v);
  return (length >= 60 || Boolean(unitOf(v))) && !/ISLANDER/i.test(v.name || '') && !['tug', 'fishing', 'military'].includes(unitOf(v) ? '' : shipKind(v));
};

export function sooTraffic(ships, now = Date.now()) {
  const locks = CHAMBERS.map((c) => ({ ...c, ships: [] })), coming = [];
  ships.forEach((v) => {
    if (v.lat < REGION.minLat || v.lat > REGION.maxLat || v.lon < REGION.minLon || v.lon > REGION.maxLon || ageMs(v, now) > 30 * MIN) return;
    const at = chamberOf(v);
    if (at) {
      const water = lockage(v, now);
      locks[at.c.lock].ships.push({ v, t: at.t, dir: water?.dir || 0, water });
      return;
    }
    const speed = speedOf(v) || 0;
    if (!isShip(v) || /moored/i.test(v.nav_status || '')) return;
    const r = along(v), dir = facing(v, r.ux, r.uy), miles = Math.abs(r.at);
    if (r.off > (r.at < -8 ? 9 : 2.5) || !dir || dir * r.at > 0) return;
    if (speed >= 1.5) coming.push({ v, dir, miles, hours: miles / speed });
    else if (miles < 6) coming.push({ v, dir, miles, hours: null });
  });
  coming.sort((a, b) => a.miles - b.miles);
  return { locks: locks.filter((c) => !c.small || c.ships.length), down: coming.filter((s) => s.dir > 0), up: coming.filter((s) => s.dir < 0) };
}

/** Each time a day's track crosses the line of the locks: when, and which way. */
export function crossings(series) {
  const out = [];
  for (let i = 1; i < series.length; i += 1) {
    const a = series[i - 1], b = series[i];
    if ((a.lon < HERE.lon) === (b.lon < HERE.lon) || b.ts - a.ts > 2 * 60 * MIN) continue;
    const k = (HERE.lon - a.lon) / (b.lon - a.lon), lat = a.lat + (b.lat - a.lat) * k;
    if (lat < 46.4995 || lat > 46.5055) continue;
    const dir = b.lon > a.lon ? 1 : -1, last = out[out.length - 1], ts = a.ts + (b.ts - a.ts) * k;
    // A ship tied up in the chamber wobbles to and fro over the line
    if (last && ts - last.ts < 90 * MIN) { out.pop(); if (last.dir !== dir) continue; }
    out.push({ ts, dir });
  }
  return out;
}

/** Ships still within reach of the locks that went through in the last day, newest first. */
export async function recentPassages(ships, signal, within = 200) {
  const jobs = ships.filter((v) => isShip(v) && milesFrom(v) < within), found = [];
  let failed = 0;
  const total = jobs.length;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (jobs.length && !signal.aborted) {
      const v = jobs.shift();
      try {
        const track = await fetchVesselTrack24h(v.mmsi, signal);
        crossings(track?.sogStats.series || []).forEach((c) => found.push({ v, ...c }));
      } catch { failed += 1; }
    }
  }));
  if (total && failed === total) throw new Error('No tracks');
  return found;
}
