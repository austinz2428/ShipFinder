import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Box, ChevronUp, LocateFixed } from 'lucide-react';
import ShipGlyph from '../ui/ShipGlyph';
import Tides from '../ship/Tides';
import { distanceTo, onGreatLakes } from '../../utils/ports';
import { SHIP_KINDS, dimensionsOf, etaOf, formatLength, kindColor, shipKind, speedOf } from '../../utils/ship';
import { isMooredVessel } from '../../utils/vesselFilters';

const FIRST = 8;

export function Ships({ ships, side, dark, units, onPick }) {
  const [all, setAll] = useState(false);
  const rows = all ? ships.slice(0, 150) : ships.slice(0, FIRST);
  return (
    <>
      <ul className="port-ships">
        {rows.map((v) => (
          <li key={v.mmsi}>
            <button type="button" onClick={() => onPick(v)}>
              <ShipGlyph vessel={v} dark={dark} size={20} />
              <span className="ship-row-main">
                <span className="ship-row-name">{v.name || v.mmsi}</span>
                <span className="ship-row-sub">{[v.type, formatLength(dimensionsOf(v).length, units)].filter(Boolean).join(', ')}</span>
              </span>
              <span className="ship-row-side">{side(v)}</span>
            </button>
          </li>
        ))}
      </ul>
      {ships.length > FIRST && !all && <button type="button" className="secondary" onClick={() => setAll(true)}>Show {ships.length > 150 ? 'the 150 largest' : `all ${ships.length}`}</button>}
    </>
  );
}

export default function PortSheet({ row, units, dark, collapsed, onBack, onCenter, onOpen3D, onPick, onExpand }) {
  const { port, here, bound, still } = row;
  const title = useRef(null);
  const scroller = useRef(null);
  useEffect(() => { title.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { if (collapsed) scroller.current.scrollTop = 0; }, [collapsed]);

  const kinds = useMemo(() => {
    const n = {};
    here.forEach((v) => { const k = shipKind(v); n[k] = (n[k] || 0) + 1; });
    return SHIP_KINDS.filter((k) => n[k.key]).map((k) => ({ ...k, n: n[k.key] })).sort((a, b) => b.n - a.n);
  }, [here]);
  const spot = useMemo(() => ({ lat: port.lat, lon: port.lon, mmsi: port.id }), [port]);
  const total = `${here.length.toLocaleString()} ${here.length === 1 ? 'ship' : 'ships'}`;

  return (
    <article className="ship" aria-labelledby="port-name">
      <header className="ship-bar">
        <button type="button" className="text-button" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" />Ports</button>
        <span className="spacer" />
        <button type="button" className="icon-button" onClick={onCenter} aria-label="Center on chart" title="Center on chart"><LocateFixed size={17} /></button>
      </header>
      <div ref={scroller} className="ship-scroll">
        <div className="ship-title" onClick={collapsed ? onExpand : undefined}>
          <h1 id="port-name" ref={title} tabIndex={-1}>{port.name}</h1>
          <p>{port.place}</p>
          {collapsed && (
            <p className="ship-peek"><b>{total}</b> in port<button type="button" className="text-button" onClick={onExpand}><ChevronUp size={16} aria-hidden="true" />Details</button></p>
          )}
        </div>
        <div className="ship-details" inert={collapsed ? '' : undefined}>
          <section>
            <h2>In port now</h2>
            {here.length ? (
              <>
                <p className="port-count">{here.length.toLocaleString()}<span>{still.toLocaleString()} stopped, {(here.length - still).toLocaleString()} moving</span></p>
                <div className="port-mix" aria-hidden="true">{kinds.map((k) => <i key={k.key} style={{ flexGrow: k.n, background: kindColor(k.key, dark) }} />)}</div>
                <ul className="port-kinds">{kinds.map((k) => <li key={k.key}><ShipGlyph kind={k.key} dark={dark} size={15} />{k.label} <b>{k.n}</b></li>)}</ul>
                <Ships ships={here} units={units} dark={dark} onPick={onPick} side={(v) => (isMooredVessel(v) ? <span data-still>Stopped</span> : `${speedOf(v)?.toFixed(1) ?? '?'} kn`)} />
              </>
            ) : <p className="quiet">No ships heard here in the last day.</p>}
          </section>
          {bound.length > 0 && (
            <section>
              <h2>On the way, {bound.length.toLocaleString()}</h2>
              <Ships
                ships={bound} units={units} dark={dark} onPick={onPick}
                side={(v) => <><span>{Math.round(distanceTo(port, v.lat, v.lon)).toLocaleString()} nm</span><span className="ship-row-sub">{etaOf(v)?.split(',')[0]}</span></>}
              />
            </section>
          )}
          {!onGreatLakes(port) && port.id !== 'montreal' && <section><h2>Tide</h2><Tides vessel={spot} units={units} /></section>}
        </div>
      </div>
      <footer className="ship-foot">
        <button type="button" className="primary" onClick={onOpen3D}><Box size={17} aria-hidden="true" />View port in 3D</button>
      </footer>
    </article>
  );
}
