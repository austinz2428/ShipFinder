import React, { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import ShipGlyph from '../ui/ShipGlyph';
import { ageMs, destinationOf, dimensionsOf, flagOf, formatAge, formatLength, speedOf } from '../../utils/ship';
import { isMooredVessel } from '../../utils/vesselFilters';

export const ROW = 58;

function Marked({ text, query }) {
  const q = query.trim().toLowerCase();
  const at = q ? text.toLowerCase().indexOf(q) : -1;
  if (at < 0) return text;
  return <>{text.slice(0, at)}<mark>{text.slice(at, at + q.length)}</mark>{text.slice(at + q.length)}</>;
}

const Row = memo(function Row({ v, index, active, query, metric, units, dark, idPrefix, total, onPick }) {
  const still = isMooredVessel(v);
  const dest = destinationOf(v);
  const speed = speedOf(v);
  const motion = still ? 'Stopped' : `${speed?.toFixed(1) ?? '?'} kn`;
  const length = formatLength(dimensionsOf(v).length, units);
  return (
    <li
      id={`${idPrefix}-${index}`}
      role="option"
      aria-selected={active}
      aria-setsize={total}
      aria-posinset={index + 1}
      className="ship-row"
      style={{ transform: `translateY(${index * ROW}px)` }}
      onClick={() => onPick(v)}
    >
      <ShipGlyph vessel={v} dark={dark} />
      <span className="ship-row-main">
        <span className="ship-row-name"><Marked text={v.name || String(v.mmsi)} query={query} /></span>
        <span className="ship-row-sub">{[v.type, dest ? `to ${dest}` : flagOf(v)].filter(Boolean).join(', ')}</span>
      </span>
      <span className="ship-row-side">
        <span data-still={(metric !== 'length' && still) || undefined}>{metric === 'length' ? length || 'No size' : motion}</span>
        <span className="ship-row-sub">{metric === 'length' ? motion : formatAge(ageMs(v), { short: true })}</span>
      </span>
    </li>
  );
});

/** Windowed listbox: only visible rows exist in the DOM, so it can hold the whole fleet. */
export default function FleetList({ ships, active, onActive, query, metric, units, dark, idPrefix, label, onPick, resetKey }) {
  const ref = useRef(null);
  const [view, setView] = useState({ top: 0, height: 600 });

  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(() => setView((s) => ({ ...s, height: el.clientHeight })));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    ref.current.scrollTop = 0;
    setView((s) => ({ ...s, top: 0 }));
  }, [resetKey]);

  useEffect(() => {
    const el = ref.current;
    if (active < 0) return;
    const y = active * ROW;
    if (y < el.scrollTop) el.scrollTop = y;
    else if (y + ROW > el.scrollTop + el.clientHeight) el.scrollTop = y + ROW - el.clientHeight;
  }, [active]);

  const onKeyDown = (e) => {
    const page = Math.max(1, Math.floor(view.height / ROW) - 1);
    const last = ships.length - 1;
    const moves = {
      ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last,
      PageDown: Math.min(active + page, last), PageUp: Math.max(active - page, 0),
    };
    if (e.key in moves) {
      e.preventDefault();
      onActive(moves[e.key]);
    } else if ((e.key === 'Enter' || e.key === ' ') && ships[active]) {
      e.preventDefault();
      onPick(ships[active]);
    }
  };

  const first = Math.max(0, Math.floor(view.top / ROW) - 4);
  const slice = ships.slice(first, first + Math.ceil(view.height / ROW) + 8);
  return (
    <div
      ref={ref}
      className="fleet-scroll"
      role="listbox"
      id={`${idPrefix}-list`}
      aria-label={label}
      tabIndex={0}
      aria-activedescendant={active >= first && active < first + slice.length ? `${idPrefix}-${active}` : undefined}
      onKeyDown={onKeyDown}
      onScroll={(e) => {
        const top = e.currentTarget.scrollTop;
        if (Math.abs(top - view.top) > ROW) setView((s) => ({ ...s, top }));
      }}
    >
      <ul role="presentation" style={{ height: ships.length * ROW }}>
        {slice.map((v, i) => (
          <Row
            key={v.mmsi} v={v} index={first + i} active={first + i === active} query={query} metric={metric}
            units={units} dark={dark} idPrefix={idPrefix} total={ships.length} onPick={onPick}
          />
        ))}
      </ul>
    </div>
  );
}
