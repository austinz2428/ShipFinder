import React from 'react';
import { antennaOf, dimensionsOf, formatDraught, formatLength } from '../../utils/ship';

/** Plan view drawn to scale from the ship's own reported dimensions. */
export default function HullPlan({ vessel, units, color }) {
  const { length, beam, draught } = dimensionsOf(vessel);
  if (!length || !beam) {
    return <p className="quiet">This ship hasn't reported its size{draught ? `. Draught is ${formatDraught(draught, units)}.` : '.'}</p>;
  }
  const W = 332;
  const px = Math.min((W - 74) / length, 64 / beam);
  const L = length * px;
  const B = Math.max(5, beam * px);
  const x0 = (W - 62 - L) / 2;
  const top = 12;
  const mid = top + B / 2;
  const end = x0 + L;
  const bow = Math.min(L * 0.3, B * 1.5);
  const a = antennaOf(vessel);
  const base = top + B + 20;
  const hull = `M${x0 + 3},${top} H${end - bow} Q${end - bow * 0.35},${top + B * 0.06} ${end},${mid} Q${end - bow * 0.35},${top + B * 0.94} ${end - bow},${top + B} H${x0 + 3} Q${x0},${top + B} ${x0},${top + B - 3} V${top + 3} Q${x0},${top} ${x0 + 3},${top}Z`;
  const ax = a ? x0 + (a.stern / (a.bow + a.stern)) * L : 0;
  const ay = a ? top + (a.port / (a.port + a.starboard)) * B : 0;
  return (
    <figure className="hull">
      <svg viewBox={`0 0 ${W} ${base + 16}`} role="img" aria-label={`Drawn to scale: ${formatLength(length, units)} long, ${formatLength(beam, units)} wide`}>
        <path d={hull} fill={color} fillOpacity=".16" stroke={color} strokeWidth="1.4" />
        <line x1={x0} x2={end} y1={mid} y2={mid} className="hull-centre" />
        {a && <circle cx={ax} cy={ay} r="3.6" className="hull-antenna" />}
        <g className="hull-dim">
          <path d={`M${x0},${base - 5}V${base + 5}M${end},${base - 5}V${base + 5}M${x0},${base}H${end}`} />
          <path d={`M${end + 10},${top}H${end + 20}M${end + 10},${top + B}H${end + 20}M${end + 15},${top}V${top + B}`} />
        </g>
        <text x={x0 + L / 2} y={base + 4} className="hull-label" textAnchor="middle">{formatLength(length, units)}</text>
        <text x={end + 25} y={mid + 4} className="hull-label">{formatLength(beam, units)}</text>
      </svg>
      <figcaption>
        {draught && <span>Draws {formatDraught(draught, units)}</span>}
        {a && <span><i className="antenna-dot" /> AIS antenna</span>}
      </figcaption>
    </figure>
  );
}
