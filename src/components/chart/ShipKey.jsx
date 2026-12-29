import React from 'react';
import { ChevronDown } from 'lucide-react';
import ShipGlyph from '../ui/ShipGlyph';
import { Segmented } from '../ui/controls';
import { FlagFilter, SpeedFilter } from './Filters';
import { SHIP_KINDS, kindColor } from '../../utils/ship';
import { NO_FILTER, isFiltering } from '../../utils/filters';

export const AGES = [
  { value: 600000, label: '10 min' },
  { value: 3600000, label: '1 hour' },
  { value: 0, label: 'Any' },
];

/** The chart's key doubles as its filter, and each bar shows how much of the fleet on screen is that kind. */
export default function ShipKey({ counts, filter, onFilter, dark, open, onOpen, mobile }) {
  const { kinds } = filter;
  const most = Math.max(1, ...Object.values(counts.kinds));
  const set = (change) => onFilter((f) => ({ ...f, ...change }));
  const toggle = (key) => {
    const next = new Set(kinds);
    if (!next.delete(key)) next.add(key);
    set({ kinds: next.size === SHIP_KINDS.length ? new Set() : next });
  };
  const all = isFiltering(filter) && <button type="button" className="text-button" onClick={() => onFilter(NO_FILTER)}>Show all</button>;
  const more = (
    <div className="key-more">
      {mobile && all}
      <SpeedFilter speeds={filter.speeds} counts={counts.speeds} onChange={(speeds) => set({ speeds })} />
      <FlagFilter flags={filter.flags} counts={counts.flags} onChange={(flags) => set({ flags })} />
    </div>
  );
  return (
    <section className="key surface" data-open={open || undefined} aria-label="Key and filters">
      <header>
        <button type="button" className="key-toggle" aria-expanded={open} onClick={() => onOpen(!open)}>
          <h2>Key</h2>
          <ChevronDown size={16} aria-hidden="true" />
        </button>
        {!mobile && all}
      </header>
      <div className="key-body" inert={open ? undefined : ''}>
        <div>
          {mobile && more}
          <ul>
            {SHIP_KINDS.map((k) => (
              <li key={k.key}>
                <button type="button" aria-pressed={kinds.has(k.key)} data-off={(kinds.size > 0 && !kinds.has(k.key)) || undefined} onClick={() => toggle(k.key)} title={kinds.has(k.key) ? `Stop filtering by ${k.label.toLowerCase()}` : `Show only ${k.label.toLowerCase()}`}>
                  <ShipGlyph kind={k.key} dark={dark} size={18} />
                  <span className="key-label">{k.label}</span>
                  <span className="key-count">{(counts.kinds[k.key] || 0).toLocaleString()}</span>
                  <span className="key-bar" style={{ background: kindColor(k.key, dark), transform: `scaleX(${(counts.kinds[k.key] || 0) / most})` }} />
                </button>
              </li>
            ))}
          </ul>
          {!mobile && more}
          <div className="key-age">
            <span>Heard within</span>
            <Segmented label="Heard within" options={AGES} value={filter.maxAge} onChange={(maxAge) => set({ maxAge })} />
          </div>
        </div>
      </div>
    </section>
  );
}
