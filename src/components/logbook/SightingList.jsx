import React, { useMemo } from 'react';
import ShipGlyph from '../ui/ShipGlyph';

const monthFmt = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' });
const weekday = new Intl.DateTimeFormat(undefined, { weekday: 'short' });
const clock = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });

/** Every sighting, newest first, under the month it was made in. */
export default function SightingList({ sightings, dark, onOpen }) {
  const months = useMemo(() => {
    const out = [];
    sightings.forEach((s) => {
      const name = monthFmt.format(s.seen);
      if (out[out.length - 1]?.name !== name) out.push({ name, list: [] });
      out[out.length - 1].list.push(s);
    });
    return out;
  }, [sightings]);

  return (
    <div className="sighting-list" role="region" aria-label="Sightings" tabIndex={0}>
      {months.map((m) => (
        <section key={m.name} className="port-group" style={{ containIntrinsicSize: `auto ${36 + m.list.length * 64}px` }}>
          <h3>{m.name}</h3>
          <ul>
            {m.list.map((s) => (
              <li key={s.id}>
                <button type="button" className="sighting-row" onClick={() => onOpen(s)}>
                  <span className="sighting-day"><b>{new Date(s.seen).getDate()}</b>{weekday.format(s.seen)}</span>
                  <span className="ship-row-main">
                    <span className="ship-row-name">{s.ship.name || s.mmsi}</span>
                    <span className="ship-row-sub">{[clock.format(s.seen), s.place || s.note].filter(Boolean).join(', ')}</span>
                  </span>
                  <ShipGlyph vessel={s.ship} dark={dark} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
