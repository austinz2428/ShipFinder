import React, { useRef } from 'react';
import { formatAngle } from '../../utils/ship';

// Unwraps angles so a turn from 350° to 10° rotates 20°, not back through 340°.
function useUnwrapped(deg) {
  const ref = useRef(deg ?? 0);
  if (deg !== null && deg !== undefined) {
    const delta = ((deg - ref.current + 540) % 360) - 180;
    ref.current += delta < -180 ? delta + 360 : delta;
  }
  return ref.current;
}

const TICKS = Array.from({ length: 72 }, (_, i) => i * 5);

export default function CompassDial({ heading, course, moving, color }) {
  const h = useUnwrapped(heading);
  const c = useUnwrapped(course);
  const text = heading === null ? 'Heading not reported' : `Heading ${formatAngle(heading)}`;
  return (
    <svg className="dial" viewBox="-70 -70 140 140" role="img" aria-label={text}>
      <g className="dial-rose">
        {TICKS.map((t) => (
          <line key={t} y1={-66} y2={t % 30 === 0 ? -57 : t % 10 === 0 ? -61 : -63.5} transform={`rotate(${t})`} strokeWidth={t % 30 === 0 ? 1.4 : 0.8} />
        ))}
        <path d="M0-52 4.5-43H-4.5Z" stroke="none" />
      </g>
      {[['E', 47, 0], ['S', 0, 48], ['W', -47, 0]].map(([l, x, y]) => <text key={l} x={x} y={y}>{l}</text>)}
      {moving && course !== null && (
        <line className="dial-course" y1={0} y2={-55} style={{ transform: `rotate(${c}deg)` }} />
      )}
      <path
        className="dial-hull"
        data-unknown={heading === null || undefined}
        d="M0-31C6-23 8.5-16 8.5-8V25Q8.5 29 5 29H-5Q-8.5 29-8.5 25V-8C-8.5-16-6-23 0-31Z"
        fill={color}
        style={{ transform: `rotate(${h}deg)` }}
      />
    </svg>
  );
}
