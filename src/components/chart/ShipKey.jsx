import React from 'react';
import { ChevronDown } from 'lucide-react';
import ShipGlyph from '../ui/ShipGlyph';
import { Segmented } from '../ui/controls';
import { SHIP_KINDS, kindColor } from '../../utils/ship';

export const AGES = [
  { value: 600000, label: '10 min' },
  { value: 3600000, label: '1 hour' },
  { value: 0, label: 'Any' },
];

/** The chart's key doubles as its filter, and each bar shows how much of the fleet on screen is that kind. */
export default function ShipKey({ counts, kinds, onKinds, maxAge, onMaxAge, dark, open, onOpen }) {
  const most = Math.max(1, ...Object.values(counts));
  const toggle = (key) => {
    const next = new Set(kinds);
    if (!next.delete(key)) next.add(key);
    onKinds(next.size === SHIP_KINDS.length ? new Set() : next);
  };
  return (
    <section className="key surface" data-open={open || undefined} aria-label="Key and filters">
      <header>
        <button type="button" className="key-toggle" aria-expanded={open} onClick={() => onOpen(!open)}>
          <h2>Key</h2>
          <ChevronDown size={16} aria-hidden="true" />
        </button>
        {(kinds.size > 0 || maxAge > 0) && <button type="button" className="text-button" onClick={() => { onKinds(new Set()); onMaxAge(0); }}>Show all</button>}
      </header>
      <div className="key-body" inert={open ? undefined : ''}>
        <div>
          <ul>
            {SHIP_KINDS.map((k) => (
              <li key={k.key}>
                <button type="button" aria-pressed={kinds.has(k.key)} data-off={(kinds.size > 0 && !kinds.has(k.key)) || undefined} onClick={() => toggle(k.key)} title={kinds.has(k.key) ? `Stop filtering by ${k.label.toLowerCase()}` : `Show only ${k.label.toLowerCase()}`}>
                  <ShipGlyph kind={k.key} dark={dark} size={18} />
                  <span className="key-label">{k.label}</span>
                  <span className="key-count">{(counts[k.key] || 0).toLocaleString()}</span>
                  <span className="key-bar" style={{ background: kindColor(k.key, dark), transform: `scaleX(${(counts[k.key] || 0) / most})` }} />
                </button>
              </li>
            ))}
          </ul>
          <div className="key-age">
            <span>Heard within</span>
            <Segmented label="Heard within" options={AGES} value={maxAge} onChange={onMaxAge} />
          </div>
        </div>
      </div>
    </section>
  );
}
