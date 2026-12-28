import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Select } from '../ui/controls';
import { distanceTo, onGreatLakes } from '../../utils/ports';

const SORTS = [
  { value: 'busy', label: 'Busiest' },
  { value: 'near', label: 'Nearest' },
  { value: 'name', label: 'A to Z' },
];

const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function PortList({ traffic, query, center, loading, onPick }) {
  const [sort, setSort] = useState('busy');
  const list = useRef(null);
  const q = plain(query.trim());
  const rows = useMemo(() => {
    const hits = q ? traffic.filter(({ port: p }) => plain([p.name, p.place, p.code, ...p.alias].join(' ')).includes(q)) : traffic.slice();
    const key = {
      busy: (r) => -r.here.length,
      near: (r) => (center ? distanceTo(r.port, center.lat, center.lon) : 0),
      name: () => 0,
    }[sort];
    return hits.sort((a, b) => key(a) - key(b) || a.port.name.localeCompare(b.port.name));
  }, [traffic, q, sort, center]);

  useEffect(() => { if (list.current) list.current.scrollTop = 0; }, [q, sort]);

  // Up and down walk the list, as in the ship list
  const onKeyDown = (e) => {
    const all = [...list.current.querySelectorAll('button')], at = all.indexOf(document.activeElement);
    const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: all.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    all[Math.max(0, Math.min(all.length - 1, to))]?.focus();
  };

  const item = ({ port, here, bound }) => (
            <li key={port.id}>
              <button type="button" className="port-row" onClick={() => onPick(port.id)}>
                <span className="ship-row-main">
                  <span className="ship-row-name">{port.name}</span>
                  <span className="ship-row-sub">{port.place}</span>
                </span>
                {loading ? <span className="skeleton port-wait" /> : (
                  <span className="ship-row-side">
                    <span data-still={!here.length || undefined}>{here.length ? `${here.length.toLocaleString()} ${here.length === 1 ? 'ship' : 'ships'}` : 'None heard'}</span>
                    <span className="ship-row-sub">{bound.length ? `${bound.length} on the way` : ''}</span>
                  </span>
                )}
              </button>
            </li>
  );
  const lakes = rows.filter((r) => onGreatLakes(r.port)), rest = rows.filter((r) => !onGreatLakes(r.port));

  return (
    <>
      <div className="fleet-bar">
        <h2 aria-live="polite">{rows.length} {rows.length === 1 ? 'port' : 'ports'}</h2>
        {rows.length > 1 && <Select label="Sort ports" options={SORTS} value={sort} onChange={setSort} />}
      </div>
      {rows.length ? (
        <ul ref={list} className="fleet-scroll port-list" onKeyDown={onKeyDown}>
          {lakes.length > 0 && <li className="port-group"><h3 id="ports-lakes">Great Lakes</h3><ul aria-labelledby="ports-lakes">{lakes.map(item)}</ul></li>}
          {rest.length > 0 && <li className="port-group"><h3 id="ports-sea">Seaports</h3><ul aria-labelledby="ports-sea">{rest.map(item)}</ul></li>}
        </ul>
      ) : (
        <div className="empty"><h3>No port matches “{query.trim()}”</h3><p>Try a city, a country or a port code such as NLRTM.</p></div>
      )}
    </>
  );
}
