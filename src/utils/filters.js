import { flagCode } from './flags';
import { ageMs, shipKind, speedOf } from './ship';
import { isMooredVessel } from './vesselFilters';

// What the key hides, in one place, so the chart, the list and the counts can never disagree.

export const SPEEDS = [
  { key: 'stopped', label: 'Stopped' },
  { key: 'slow', label: 'Under 10 kn' },
  { key: 'cruise', label: '10 to 20 kn' },
  { key: 'fast', label: 'Over 20 kn' },
];

/** An empty set, or a zero age, filters nothing. */
export const NO_FILTER = { kinds: new Set(), speeds: new Set(), flags: new Set(), maxAge: 0 };

export const isFiltering = (f) => f.kinds.size > 0 || f.speeds.size > 0 || f.flags.size > 0 || f.maxAge > 0;

/** Null when a ship is moving but its transponder sends no usable speed. */
export function speedBand(v) {
  if (isMooredVessel(v)) return 'stopped';
  const s = speedOf(v);
  return s === null ? null : s < 10 ? 'slow' : s <= 20 ? 'cruise' : 'fast';
}

export function passes(v, f, now) {
  return (!f.kinds.size || f.kinds.has(shipKind(v)))
    && (!f.speeds.size || f.speeds.has(speedBand(v)))
    && (!f.flags.size || f.flags.has(flagCode(v)))
    && (!f.maxAge || ageMs(v, now) <= f.maxAge);
}

/** Ships of each kind, speed and flag here. Each count ignores its own filter, so it shows what choosing it would give. */
export function countInto(out, v, f, here) {
  const kind = shipKind(v), speed = speedBand(v), flag = flagCode(v);
  const k = !f.kinds.size || f.kinds.has(kind), s = !f.speeds.size || f.speeds.has(speed), g = !f.flags.size || f.flags.has(flag);
  if (here && s && g) out.kinds[kind] = (out.kinds[kind] || 0) + 1;
  if (here && k && g && speed) out.speeds[speed] = (out.speeds[speed] || 0) + 1;
  if (k && s && flag) {
    const n = out.flags[flag] || (out.flags[flag] = { here: 0, all: 0 });
    n.all += 1;
    if (here) n.here += 1;
  }
  return k && s && g;
}
