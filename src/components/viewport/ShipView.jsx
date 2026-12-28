import React, { Suspense, lazy, useRef, useState } from 'react';
import { harbourAt } from '../../utils/ports';

const ShipInPort = lazy(() => import('../port/ShipInPort'));

const metres = (a, b) => Math.hypot((((b.lon - a.lon + 540) % 360) - 180) * Math.cos((a.lat * Math.PI) / 180), b.lat - a.lat) * 111320;

/** The scene a ship stands in: a listed port if it is in one, otherwise the surroundings of where it is, redrawn once it has sailed on. */
export default function ShipView({ vessel, ...rest }) {
  const last = useRef(null);
  const [missed, setMissed] = useState(null);
  const port = harbourAt(vessel, last.current);
  let place = port && port.id !== missed ? port : null;
  if (!place) {
    const { lat, lon } = vessel, held = last.current;
    place = held?.live && metres(held, vessel) < 2200 ? held : { id: `${lat.toFixed(4)},${lon.toFixed(4)}`, live: true, name: '', lat, lon };
  }
  // Held at once, so a second render never starts a second place
  last.current = place;
  return (
    <Suspense fallback={<div className="scene-loading" role="status">Building the scene</div>}>
      <ShipInPort port={place} vessel={vessel} {...rest} onMissing={() => setMissed(place.id)} />
    </Suspense>
  );
}
