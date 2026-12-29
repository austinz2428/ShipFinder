import { DOCKS, GRAIN_PORTS, LOADING_PORTS, ORE_PORTS } from '../data/docks';
import { lakerOf, unitOf } from '../components/viewport/ships/fleet';
import { destinationOf, dimensionsOf, formatAge, shipKind } from './ship';
import { crossings } from './soo';
import { isGreatLakesVessel, isMooredVessel } from './vesselFilters';

// Nobody broadcasts what a ship carries. On the lakes it can often be worked out: a few cargoes move between the same
// docks all season. This weighs where a ship stopped in the last day, which way it came and where it says it is bound.
// Draught only ever adds a remark, because crews often leave the last trip's figure in place.

const HOUR = 3600000;
const km = (a, b) => Math.hypot((a.lon - b.lon) * Math.cos((a.lat * Math.PI) / 180), a.lat - b.lat) * 111.32;
const dockAt = (p) => DOCKS.map((d) => ({ d, off: km(d, p) })).filter((x) => x.off <= x.d.r).sort((a, b) => a.off - b.off)[0]?.d || null;
const find = (list, text) => (text ? list.find(([re]) => re.test(text)) || null : null);

/** Every stop of an hour or more at a known dock, oldest first. */
export function dockCalls(series) {
  const out = [];
  for (let i = 0; i < series.length; i += 1) {
    if (series[i].sog >= 0.5) continue;
    let j = i;
    while (j + 1 < series.length && series[j + 1].sog < 0.5 && km(series[i], series[j + 1]) < 0.7) j += 1;
    const from = series[i].ts, to = series[j].ts, dock = to - from >= HOUR && dockAt(series[j]);
    if (dock) {
      const last = out[out.length - 1];
      if (last?.dock === dock) last.to = to;
      else out.push({ dock, from, to });
    }
    i = j;
  }
  return out;
}

const CEMENT = /^(alpena|petit forte|sea eagle|tamarack|nacc |samuel de champlain|g\.? ?l\.? ostrander|prentiss brown|bradshaw mckee|caroline mckee)/;
const BOXES = /^(msc |cma cgm|oceanex|maersk|hapag)|\bexpress$/;
const ASPHALT = /asphalt|^leo a\.? mcarthur/;

/** 1 riding deep, -1 riding light, 0 if the draught is missing or in between. */
function depth(v) {
  const { length, draught } = dimensionsOf(v);
  if (!draught || !length || length < 180) return 0;
  const [light, deep] = length >= 290 ? [7, 7.9] : [6.7, 7.6];
  return draught >= deep ? 1 : draught <= light ? -1 : 0;
}

/**
 * The likely cargo of a Great Lakes ship: { text, basis, why }, or null for ships it makes no sense to ask about.
 * `basis` is 'type' (built for one cargo), 'estimate' or 'unknown'. `series` is the last day's track, if there is one.
 */
export function cargoOf(v, series = [], now = Date.now()) {
  if (!isGreatLakesVessel(v)) return null;
  const unit = unitOf(v), kind = shipKind(v), length = unit?.L || dimensionsOf(v).length || 0, name = String(v.name || '').trim().toLowerCase();
  const cement = CEMENT.test(name) || (unit?.cargo === 'cement' && unit.barge);
  if (!cement && ((!unit && kind !== 'cargo' && kind !== 'tanker') || length < 100)) return null;

  if (cement) return { text: 'Cement', basis: 'type', why: 'Built to carry only cement. It may be sailing empty.' };
  if (kind === 'tanker') return { text: ASPHALT.test(name) ? 'Asphalt' : 'Liquids, usually fuel', basis: 'type', why: 'Judged from the ship alone. It may be sailing empty.' };
  if (BOXES.test(name)) return { text: 'Containers', basis: 'type', why: 'Container ship.' };

  const ride = depth(v);
  const say = (what, why) => {
    const odd = ride < 0 ? ' Its reported draft is shallow for a loaded ship, but crews don’t always update it.' : '';
    return { text: `Likely ${what}`, basis: 'estimate', why: `${why}${ride > 0 ? ', sitting deep' : ''}.${odd}` };
  };
  const empty = (why) => ({ text: 'Probably empty', basis: 'estimate', why: `${why}${ride < 0 ? ', sitting high' : ''}.${ride > 0 ? ' Its reported draft is deep for an empty ship, but crews don’t always update it.' : ''}` });

  const written = (destinationOf(v) || '').toUpperCase(), legs = written.split(/>+/).map((s) => s.trim()).filter(Boolean);
  const dest = legs[legs.length - 1] || '', loads = find(LOADING_PORTS, dest), mill = find(ORE_PORTS, dest);
  const still = isMooredVessel(v), calls = dockCalls(series), here = still ? dockAt(v) : null;
  const past = calls.filter((c) => !(here && c.dock === here)), last = past[past.length - 1];
  const loadsAt = (d) => d.load && (!d.shuttle || length < 200), takesAt = (d) => d.take && !(d.shuttle && length < 200);
  const superior = (p) => p.lat > 46.35 && p.lon < -84.45;
  const passed = crossings(series).pop()?.dir || 0;
  const down = passed > 0 || (series.length > 0 && superior(series[0]) && !superior(v));
  // Too long for the locks to the lower St. Lawrence, a thousand-footer works the ore trade and a little coal
  const giant = length >= 290;

  if (here && loadsAt(here) && here.load !== 'cement') return say(here.load, `At ${here.name}, where ships load it`);
  if (here && takesAt(here)) {
    if (last && loadsAt(last.dock) && last.dock.load !== 'cement') return say(last.dock.load, `At ${here.name}, after loading at ${last.dock.name}`);
    if (giant) return say(here.take, `At ${here.name}, where ships this size bring it`);
    if (passed > 0) return say(here.take, `At ${here.name}, after coming down from Lake Superior`);
    return { text: 'Not known', basis: 'unknown', why: `At ${here.name}, which takes both ore and limestone.` };
  }
  if (last) {
    const when = formatAge(now - last.to);
    if (loadsAt(last.dock) && last.dock.load !== 'cement') return say(last.dock.load, `Left ${last.dock.name} ${when}`);
    if (takesAt(last.dock) && (loads || last.to - last.from > 5 * HOUR)) return empty(`Left ${last.dock.name} ${when}${loads ? `, bound for ${loads[1]} to load` : ''}`);
  }
  // Some crews write both ends of the voyage
  const origin = legs.length > 1 ? find(LOADING_PORTS, legs[legs.length - 2]) : null;
  if (origin?.[2] && origin !== loads) return say(origin[2], `Reports sailing from ${origin[1]}, where most ships load it`);
  if (loads && !still) {
    if (loads[3] || giant || ride < 0) return empty(`Bound for ${loads[1]}, where ${loads[3] ? 'ships go' : 'most ships this size go'} to load`);
    return { text: 'Not known', basis: 'unknown', why: `${loads[1]} both loads and receives cargo.` };
  }
  // Gone up through the Soo since: the destination is left over from the trip before
  if (mill && passed < 0) return { text: 'Not known', basis: 'unknown', why: 'Its destination looks left over from an earlier trip.' };
  if (mill && !still && !superior(v) && down) return say('iron ore pellets', `Came down from Lake Superior, bound for ${mill[1]}`);
  if (mill && !still && superior(v)) return say('iron ore pellets', `On Lake Superior, bound for ${mill[1]}`);
  if (mill && !still && giant) return say('iron ore pellets', `Bound for ${mill[1]}, where ships this size bring it`);
  // Lakers without unloading gear need an elevator or a crane at the far end, which in practice means grain
  if (lakerOf(v)?.gear === false && GRAIN_PORTS.test(dest) && v.lon < -73.5 && !still) return say('grain', 'A laker without its own unloading gear, bound for the St. Lawrence elevators');
  return { text: 'Not known', basis: 'unknown', why: 'Its last day’s track and destination don’t point to one cargo.' };
}
