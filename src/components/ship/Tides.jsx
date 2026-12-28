import React, { useEffect, useMemo, useState } from 'react';
import { fetchNearestTideData, formatDistance, formatStationTime } from '../../utils/tidesClient';

const W = 332;
const H = 104;

export default function Tides({ vessel, units }) {
  const [state, setState] = useState({ status: 'loading' });
  const api = units === 'm' ? 'meters' : 'feet';
  const lat = Math.round(vessel.lat * 20);
  const lon = Math.round(vessel.lon * 20);

  useEffect(() => {
    const ctl = new AbortController();
    setState({ status: 'loading' });
    fetchNearestTideData(vessel.lat, vessel.lon, api, ctl.signal).then((res) => {
      if (res && !ctl.signal.aborted) setState(res);
    });
    return () => ctl.abort();
    // Refetch only when the ship has moved about 5 km.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vessel.mmsi, lat, lon, api]);

  const m = useMemo(() => {
    if (state.status !== 'ready') return null;
    const pts = state.timeline.map((t) => ({ ts: Date.parse(t.time), level: Number(t.level) })).filter((t) => Number.isFinite(t.ts) && Number.isFinite(t.level));
    if (pts.length < 2) return null;
    const t0 = pts[0].ts;
    const span = pts[pts.length - 1].ts - t0;
    const lo = Math.min(...pts.map((t) => t.level));
    const range = Math.max(0.2, Math.max(...pts.map((t) => t.level)) - lo);
    const x = (ts) => ((ts - t0) / span) * W;
    const y = (l) => 76 - ((l - lo) / range) * 48;
    const now = Date.now();
    const i = Math.max(1, Math.min(pts.length - 1, pts.findIndex((t) => t.ts >= now)));
    const [a, b] = [pts[i - 1], pts[i]];
    const level = a.level + (b.level - a.level) * Math.max(0, Math.min(1, (now - a.ts) / (b.ts - a.ts)));
    const line = pts.map((t, j) => `${j ? 'L' : 'M'}${x(t.ts).toFixed(1)},${y(t.level).toFixed(1)}`).join('');
    const turns = state.extremes.map((e) => ({ x: x(Date.parse(e.time)), y: y(Number(e.level)), high: e.high, level: Number(e.level), time: e.time }))
      .filter((e) => e.x > 24 && e.x < W - 24);
    return { line, level, rising: b.level >= a.level, nowX: x(now), nowY: y(level), turns };
  }, [state]);

  if (state.status === 'loading') return <div className="skeleton" style={{ height: 150 }} role="status" aria-label="Loading tides" />;
  if (!m) return <p className="quiet">{state.message || 'No tide predictions here.'}</p>;
  const unit = units === 'm' ? 'm' : 'ft';
  const far = formatDistance(state.distanceKm, api);
  return (
    <div className="tide">
      <p className="trace-readout"><b>{m.level.toFixed(1)} {unit}</b> <span>and {m.rising ? 'rising' : 'falling'} at {state.station.name}{far ? `, ${far} away` : ''}</span></p>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={m.turns.map((t) => `${t.high ? 'High' : 'Low'} ${t.level.toFixed(1)} ${unit} at ${formatStationTime(t.time, state.station.timezone)}`).join(', ')}>
        <path className="tide-area" d={`${m.line}L${W},${H}L0,${H}Z`} />
        <path className="tide-line" d={m.line} />
        {m.turns.map((t) => (
          <g key={t.time} className="tide-turn" transform={`translate(${t.x} ${t.y})`}>
            <circle r="2.2" />
            <text y={t.high ? -17 : 14} className="tide-level">{t.level.toFixed(1)}</text>
            <text y={t.high ? -7 : 24}>{formatStationTime(t.time, state.station.timezone)}</text>
          </g>
        ))}
        <circle className="tide-dot" cx={m.nowX} cy={m.nowY} r="4.5" />
      </svg>
      <p className="fine">Station time. Heights above {state.datum}, from <a href="https://github.com/openwatersio/slackwater-database" target="_blank" rel="noreferrer">Slackwater</a>.</p>
    </div>
  );
}
