import React from 'react';
import { headingOf, kindColor, shipKind } from '../../utils/ship';
import { isMooredVessel } from '../../utils/vesselFilters';

/** The chart marker, reused in lists: hull shape pointing along the ship's heading, or a dot when still. */
export default function ShipGlyph({ vessel, kind, dark, size = 22 }) {
  const color = kindColor(kind || shipKind(vessel), dark);
  const still = vessel && isMooredVessel(vessel);
  return (
    <svg width={size} height={size} viewBox="-11 -11 22 22" aria-hidden="true" className="glyph">
      {still
        ? <circle r="4.4" fill={color} />
        : <path d="M0-9.5 4.2-3.2V8.2H-4.2V-3.2Z" fill={color} style={{ transform: `rotate(${headingOf(vessel) ?? 0}deg)` }} />}
    </svg>
  );
}
