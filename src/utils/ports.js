import { GREAT_LAKES, PORTS } from '../data/ports';
import { ageMs, destinationOf, dimensionsOf } from './ship';
import { isMooredVessel } from './vesselFilters';

const DAY = 86400000;
const kmBetween = (aLat, aLon, bLat, bLon) => {
  const dx = ((((bLon - aLon + 540) % 360) + 360) % 360 - 180) * Math.cos(((aLat + bLat) / 2) * (Math.PI / 180));
  return Math.hypot(dx, bLat - aLat) * 111.32;
};

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const MATCH = PORTS.map((p) => {
  const code = p.code ? [`${p.code.slice(0, 2)}\\s?${p.code.slice(2)}`] : [];
  // Crews write "USLAX>USLGB" for a voyage; only the last leg is where the ship is going
  return new RegExp(`(^|[^A-Z])(${[...code, ...p.alias.map(escape)].join('|')})($|[^A-Z])`);
});
const lakes = new Set(GREAT_LAKES.map((p) => p.id));
export const onGreatLakes = (port) => lakes.has(port.id);
const cache = new Map();

export function boundFor(destination) {
  if (!destination) return -1;
  if (cache.has(destination)) return cache.get(destination);
  const leg = destination.toUpperCase().split(/>+|<+|\bTO\b/).pop().trim();
  const i = leg ? MATCH.findIndex((re) => re.test(leg)) : -1;
  if (cache.size > 20000) cache.clear();
  cache.set(destination, i);
  return i;
}

/** Ships heard in the last day, sorted into the port they are in and the port they are heading for. */
export function portTraffic(vessels, now = Date.now()) {
  const rows = PORTS.map((port) => ({ port, here: [], bound: [], still: 0 }));
  vessels.forEach((v) => {
    if (ageMs(v, now) > DAY) return;
    let at = -1, min = Infinity;
    PORTS.forEach((p, i) => {
      if (Math.abs(p.lat - v.lat) > 0.12) return;
      const d = kmBetween(p.lat, p.lon, v.lat, v.lon);
      if (d <= p.r && d < min) { min = d; at = i; }
    });
    if (at >= 0) {
      rows[at].here.push(v);
      if (isMooredVessel(v)) rows[at].still += 1;
    }
    const to = boundFor(destinationOf(v));
    if (to >= 0 && to !== at && !isMooredVessel(v)) rows[to].bound.push(v);
  });
  const size = (v) => dimensionsOf(v).length || 0;
  rows.forEach((r) => {
    r.here.sort((a, b) => size(b) - size(a));
    r.bound.sort((a, b) => kmBetween(r.port.lat, r.port.lon, a.lat, a.lon) - kmBetween(r.port.lat, r.port.lon, b.lat, b.lon));
  });
  return rows;
}

export const distanceTo = (port, lat, lon) => kmBetween(port.lat, port.lon, lat, lon) / 1.852;

/** The port whose drawn harbour a ship is inside. A ship already shown in one keeps it a little past the edge. */
export function harbourAt(v, current = null) {
  if (!Number.isFinite(v?.lat) || !Number.isFinite(v?.lon)) return null;
  let best = null, min = Infinity;
  PORTS.forEach((p) => {
    if (Math.abs(p.lat - v.lat) > 0.06) return;
    const km = kmBetween(p.lat, p.lon, v.lat, v.lon), reach = p === current ? 5 : 4.4;
    if (km < reach && km < min) { min = km; best = p; }
  });
  return best;
}
