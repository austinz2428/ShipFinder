import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Box } from 'lucide-react';
import { Ships } from '../port/PortSheet';
import ShipGlyph from '../ui/ShipGlyph';
import { ageMs, dimensionsOf, formatAge, formatLength, kindColor, shipKind, speedOf } from '../../utils/ship';
import { recentPassages, sooTraffic } from '../../utils/soo';
import { DROP } from '../../data/locks';

const WAY = { 1: 'Downbound', '-1': 'Upbound' };
const SEA = { 1: 'towards Lake Huron', '-1': 'towards Lake Superior' };

function span(hours) {
  const min = Math.max(5, Math.round((hours * 60) / 5) * 5);
  if (min < 60) return `about ${min} min`;
  const h = Math.floor(min / 60), m = Math.round((min % 60) / 15) * 15;
  return m === 60 ? `about ${h + 1} h` : `about ${h} h${m ? ` ${m} min` : ''}`;
}
/** What the water is doing, as far as it can be worked out. */
function waterLine({ phase, dir, level, minutes }, units) {
  const above = level * DROP, height = units === 'm' ? `${above.toFixed(1)} m` : `${Math.round(above * 3.281)} ft`;
  if (phase === 'unsure') return ['Water level not known', 'no record of when this ship stopped'];
  if (phase === 'moving') return [dir > 0 ? 'Lowering' : 'Raising', `${height} above the river, ${minutes < 2 ? 'nearly done' : `about ${minutes} min left`}`];
  if (phase === 'level') return [dir > 0 ? 'Down to river level' : 'Up to lake level', 'waiting to leave'];
  if (phase === 'leaving') return [dir > 0 ? 'Down to river level' : 'Up to lake level', 'on the way out'];
  return [dir > 0 ? 'At lake level' : 'At river level', phase === 'tying' ? 'tying up before the water moves' : 'coming in'];
}
const clock = (ts) => new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const dayOf = (ts) => (new Date(ts).toDateString() === new Date().toDateString() ? 'today' : 'yesterday');

/** A chamber from above, to scale, Lake Superior on the left, with the ship where it reports itself. */
function Chamber({ lock, longest, units, dark, onPick }) {
  const { name, len, wide, ships } = lock;
  return (
    <li className="lock">
      <h3>{name}<span>{formatLength(Math.round(len), units)} between gates</span></h3>
      <svg viewBox={`-6 ${-wide / 2 - 5} ${longest + 12} ${wide + 10}`} aria-hidden="true">
        <rect className="lock-water" x="0" y={-wide / 2} width={len} height={wide} />
        <path className="lock-gate" d={`M7 ${-wide / 2}L-4 0 7 ${wide / 2}M${len + 7} ${-wide / 2}L${len - 4} 0 ${len + 7} ${wide / 2}`} />
        <path className="lock-wall" d={`M-6 ${-wide / 2 - 2}H${len + 6}M-6 ${wide / 2 + 2}H${len + 6}`} />
        {ships.map(({ v, t, dir }) => {
          const d = dimensionsOf(v), l = Math.min(d.length || 30, len - 8), b = Math.min(d.beam || l / 7, wide - 4), x = Math.max(l / 2 + 4, Math.min(len - l / 2 - 4, t));
          return <path key={v.mmsi} fill={kindColor(shipKind(v), dark)} transform={`translate(${x} 0) scale(${dir < 0 ? -1 : 1} 1)`} d={`M${l / 2} 0Q${l / 2 - b * 0.5} ${b / 2} ${l / 2 - b} ${b / 2}H${-l / 2}V${-b / 2}H${l / 2 - b}Q${l / 2 - b * 0.5} ${-b / 2} ${l / 2} 0Z`} />;
        })}
      </svg>
      {ships.length ? ships.map(({ v, dir, water }) => {
        const speed = speedOf(v), [now, rest] = water ? waterLine(water, units) : [];
        return (
          <React.Fragment key={v.mmsi}>
          <button type="button" className="lock-ship" onClick={() => onPick(v)}>
            <span className="ship-row-main">
              <span className="ship-row-name">{v.name || v.mmsi}</span>
              <span className="ship-row-sub">{dir ? `${WAY[dir]}, ${SEA[dir]}` : v.type}</span>
            </span>
            <span className="ship-row-side"><span>{speed >= 0.5 ? `${speed.toFixed(1)} kn` : 'Stopped'}</span><span className="ship-row-sub">{formatAge(ageMs(v))}</span></span>
          </button>
          {water && (
            <div className="lock-level">
              {water.phase !== 'unsure' && <i aria-hidden="true"><b style={{ transform: `scaleY(${water.level})` }} /></i>}
              <p><b>{now}</b>, {rest}{water.phase !== 'unsure' && <span>Water level estimated</span>}</p>
            </div>
          )}
          </React.Fragment>
        );
      }) : <p className="quiet">No ship reporting from inside</p>}
    </li>
  );
}

function usePassages(ships, loading) {
  const [state, setState] = useState({ status: 'loading', list: [] });
  const latest = useRef(ships);
  latest.current = ships;
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (loading) return undefined;
    const ctl = new AbortController();
    const seen = new Map();
    let first = true;
    const run = async () => {
      if (document.hidden && !first) return;
      try {
        // Every ship that could have been through once; after that only those close by
        const found = await recentPassages(latest.current, ctl.signal, first ? 200 : 25);
        if (ctl.signal.aborted) return;
        first = false;
        found.forEach((p) => seen.set(`${p.v.mmsi} ${Math.round(p.ts / 3600000)}`, p));
        const list = [...seen.values()].filter((p) => Date.now() - p.ts < 86400000).sort((a, b) => b.ts - a.ts);
        setState({ status: 'ready', list });
      } catch {
        if (!ctl.signal.aborted) setState((s) => (s.list.length ? s : { status: 'error', list: [] }));
      }
    };
    setState((s) => (s.list.length ? s : { status: 'loading', list: [] }));
    run();
    const id = setInterval(run, 300000);
    return () => { ctl.abort(); clearInterval(id); };
  }, [loading, turn]);
  return [state, () => setTurn((n) => n + 1)];
}

/** The locks are shut for repairs from 15 January to 25 March. */
function winterNote(now = new Date()) {
  const m = now.getMonth(), d = now.getDate();
  if (m === 11 && d >= 15 || m === 0 && d < 15) return 'The locks normally close for the winter on January 15 and reopen on March 25.';
  if (m === 0 || m === 1 || m === 2 && d < 25) return 'The locks are normally closed for the winter until March 25.';
  return null;
}

export default function SooBoard({ ships, loading, units, dark, onPick, chart, onOpen3D }) {
  const { locks, down, up } = useMemo(() => sooTraffic(ships), [ships]);
  const [passed, retry] = usePassages(ships, loading);
  const longest = Math.max(...locks.map((l) => l.len));
  const note = winterNote();
  // A ship still in the chamber has crossed the line but isn't through yet
  const held = new Set(locks.flatMap((l) => l.ships.map((q) => String(q.v.mmsi))));
  const through = passed.list.filter((p) => !held.has(String(p.v.mmsi)) || Date.now() - p.ts > 3 * 3600000);
  const list = (dir, rows) => (
    <section>
      <h2>{WAY[dir]}<span>{SEA[dir]}</span></h2>
      {rows.length ? (
        <Ships
          ships={rows.map((r) => r.v)} units={units} dark={dark} onPick={onPick}
          side={(v) => { const r = rows.find((q) => q.v === v); return <><span>{r.miles < 1 ? 'Under 1' : Math.round(r.miles)} nm</span><span className="ship-row-sub">{r.hours === null ? 'Waiting' : span(r.hours)}</span></>; }}
        />
      ) : <p className="quiet">No ships on the way</p>}
    </section>
  );
  return (
    <>
      <div className="soo" tabIndex={-1}>
        {loading ? <div className="fleet-skeleton" aria-label="Finding ships" role="status">{Array.from({ length: 7 }, (_, i) => <div key={i} className="skeleton" />)}</div> : <>
          <section>
            <h2>In the locks now</h2>
            <ul>{locks.map((l) => <Chamber key={l.name} lock={l} longest={longest} units={units} dark={dark} onPick={onPick} />)}</ul>
            <p className="soo-ends" aria-hidden="true"><span>Lake Superior</span><span>Lake Huron</span></p>
          </section>
          {list(1, down)}
          {list(-1, up)}
          {[...down, ...up].some((r) => r.hours !== null) && <p className="fine">Times to the locks assume each ship keeps its present speed.</p>}
          <section>
            <h2>Passed through</h2>
            {through.length ? (
              <ul className="port-ships">
                {through.map(({ v, ts, dir }) => (
                  <li key={`${v.mmsi}${ts}`}>
                    <button type="button" onClick={() => onPick(v)}>
                      <ShipGlyph vessel={v} dark={dark} size={20} />
                      <span className="ship-row-main"><span className="ship-row-name">{v.name || v.mmsi}</span><span className="ship-row-sub">{WAY[dir]}</span></span>
                      <span className="ship-row-side"><span>{clock(ts)}</span><span className="ship-row-sub">{dayOf(ts)}</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : passed.status === 'loading' ? <p className="quiet" role="status">Reading the last day’s tracks</p>
              : passed.status === 'error' ? <p className="quiet">The tracks couldn’t be loaded. <button type="button" className="text-button" onClick={retry}>Try again</button></p>
                : <p className="quiet">None found in the last 24 hours</p>}
          </section>
          {note && <p className="fine">{note}</p>}
        </>}
      </div>
      {chart && <footer className="ship-foot"><button type="button" className="primary" onClick={onOpen3D}><Box size={17} aria-hidden="true" />View locks in 3D</button></footer>}
    </>
  );
}
