import React, { useEffect, useMemo, useRef, useState } from 'react';

const W = 332;
const H = 92;
const timeFmt = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
const dayFmt = new Intl.DateTimeFormat(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' });

/** Speed over the last day. Scrubbing it moves a marker along the ship's track on the chart. */
export default function SpeedTrace({ state, onScrub }) {
  const [at, setAt] = useState(null);
  const svg = useRef(null);
  const { status, data } = state;
  const series = data?.sogStats?.series;

  const m = useMemo(() => {
    if (!series || series.length < 2) return null;
    const t0 = series[0].ts;
    const span = series[series.length - 1].ts - t0;
    if (span <= 0) return null;
    const top = Math.max(4, Math.ceil(((data.sogStats.max || 0) * 1.1) / 2) * 2);
    const x = (ts) => ((ts - t0) / span) * W;
    const y = (s) => H - (Math.min(top, s) / top) * (H - 4);
    const groups = [];
    series.forEach((pt) => {
      const g = groups[groups.length - 1];
      if (g && g[0].segIdx === pt.segIdx) g.push(pt);
      else groups.push([pt]);
    });
    const lines = groups.filter((g) => g.length > 1).map((g) => {
      const d = g.map((pt, i) => `${i ? 'L' : 'M'}${x(pt.ts).toFixed(1)},${y(pt.sog).toFixed(1)}`).join('');
      return { d, area: `${d}L${x(g[g.length - 1].ts).toFixed(1)},${H}L${x(g[0].ts).toFixed(1)},${H}Z` };
    });
    return { x, y, top, lines, t0, span };
  }, [series, data]);

  useEffect(() => {
    setAt(null);
    onScrub(null);
    return () => onScrub(null);
  }, [data, onScrub]);

  const move = (i) => {
    setAt(i);
    onScrub(i === null ? null : { lat: series[i].lat, lon: series[i].lon });
  };

  if (status === 'loading') return <div className="skeleton" style={{ height: 132 }} role="status" aria-label="Loading track" />;
  if (status === 'error') return <p className="quiet">The track couldn't be loaded. Choose the ship again to retry.</p>;
  if (status !== 'ready' || !data) return <p className="quiet">No positions recorded for this ship in the last 24 hours.</p>;

  const top = data.sogStats?.max;
  if (series?.length && top !== null && top < 0.5 && data.distanceNm < 0.5) return <p className="quiet">Hasn't moved.</p>;

  const pt = at === null ? null : series[at];
  const { avg, max } = data.sogStats;
  const onPointer = (e) => {
    const r = svg.current.getBoundingClientRect();
    const t = m.t0 + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * m.span;
    let best = 0;
    series.forEach((s, i) => { if (Math.abs(s.ts - t) < Math.abs(series[best].ts - t)) best = i; });
    if (best !== at) move(best);
  };
  const onKeyDown = (e) => {
    const now = at ?? series.length - 1;
    const big = Math.max(1, Math.round(series.length / 10));
    const last = series.length - 1;
    const moves = { ArrowLeft: now - 1, ArrowDown: now - 1, ArrowRight: now + 1, ArrowUp: now + 1, PageDown: now - big, PageUp: now + big, Home: 0, End: last };
    if (!(e.key in moves)) return;
    e.preventDefault();
    move(Math.max(0, Math.min(last, moves[e.key])));
  };

  return (
    <div className="trace">
      <p className="trace-readout" data-live={pt ? '' : undefined}>
        {pt
          ? <><b>{pt.sog.toFixed(1)} kn</b> <span>at {dayFmt.format(pt.ts)}</span></>
          : <><b>{data.distanceNm.toFixed(data.distanceNm < 10 ? 1 : 0)} nm</b> <span>travelled{avg !== null ? `, averaging ${avg.toFixed(1)} kn with a top speed of ${max.toFixed(1)}` : ''}</span></>}
      </p>
      {m && (
        <>
          <div
            className="trace-plot"
            role="slider"
            tabIndex={0}
            aria-label="Speed history"
            aria-valuemin={0}
            aria-valuemax={series.length - 1}
            aria-valuenow={at ?? series.length - 1}
            aria-valuetext={`${(pt || series[series.length - 1]).sog.toFixed(1)} knots at ${dayFmt.format((pt || series[series.length - 1]).ts)}`}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); onPointer(e); }}
            onPointerMove={onPointer}
            onPointerLeave={() => move(null)}
            onPointerCancel={() => move(null)}
            onKeyDown={onKeyDown}
            onBlur={() => move(null)}
          >
            <svg ref={svg} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
              <line className="grid" x1="0" x2={W} y1={m.y(m.top / 2)} y2={m.y(m.top / 2)} />
              <line className="axis" x1="0" x2={W} y1={H - 0.5} y2={H - 0.5} />
              {m.lines.map((l) => <path key={l.d} className="area" d={l.area} />)}
              {m.lines.map((l) => <path key={l.d} className="line" d={l.d} pathLength="1" />)}
            </svg>
            <span className="trace-scale" style={{ top: `${(m.y(m.top / 2) / H) * 100}%` }}>{m.top / 2} kn</span>
            {pt && (
              <span className="trace-cursor" style={{ left: `${(m.x(pt.ts) / W) * 100}%` }}>
                <i style={{ top: `${(m.y(pt.sog) / H) * 100}%` }} />
              </span>
            )}
          </div>
          <div className="trace-axis"><span>{timeFmt.format(series[0].ts)}</span><span>{timeFmt.format(series[series.length - 1].ts)}</span></div>
        </>
      )}
    </div>
  );
}
