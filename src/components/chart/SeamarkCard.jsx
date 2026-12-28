import React from 'react';
import { X } from 'lucide-react';
import { computeBearingAndDistance, computeDraftCheck, formatDepthUnit } from '../../utils/seamarkInfo';
import { dimensionsOf, formatAngle, formatPosition } from '../../utils/ship';

const WIDTH = 280;

export default function SeamarkCard({ mark, size, ship, depthUnit, insets, onClose }) {
  const { draught } = ship ? dimensionsOf(ship) : {};
  const clearance = mark.depthMeters && draught ? computeDraftCheck(mark.depthMeters, draught, depthUnit) : null;
  const from = ship ? computeBearingAndDistance(ship.lat, ship.lon, mark.lat, mark.lon) : null;
  const title = mark.isDepthHeadline ? `${formatDepthUnit(mark.depthMeters, depthUnit)} deep` : mark.title;
  const W = size?.x || window.innerWidth;
  const below = mark.y < 330;
  const left = Math.max((insets.left || 0) + 10, Math.min(mark.x - WIDTH / 2, W - WIDTH - (W >= 1000 ? 256 : 32)));
  return (
    <section className="seamark surface pop" data-below={below || undefined} aria-label={title} style={{ left, top: mark.y, width: WIDTH }}>
      <header>
        <div>
          <h2>{title}</h2>
          {mark.subtitle && <p>{mark.subtitle}</p>}
        </div>
        <button type="button" className="icon-button" aria-label="Close" onClick={onClose}><X size={16} /></button>
      </header>
      <p className="seamark-summary">{mark.summary}</p>
      {clearance && <p className="note" data-tone={clearance.tone}>{clearance.label.replace('draft', `${ship.name}'s draught`)}</p>}
      <dl className="facts">
        {from && from.distNm > 0.01 && (
          <div><dt>From {ship.name}</dt><dd>{from.distNm < 10 ? from.distNm.toFixed(1) : Math.round(from.distNm)} nm, {formatAngle(from.bearingDeg)}</dd></div>
        )}
        {mark.rows.map(([k, val]) => (
          <div key={k}><dt>{k}</dt><dd>{k === 'Location' ? formatPosition(mark.lat, mark.lon) : k === 'Depth' && mark.depthMeters ? formatDepthUnit(mark.depthMeters, depthUnit) : val}</dd></div>
        ))}
      </dl>
    </section>
  );
}
