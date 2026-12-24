import React, { useMemo } from 'react';
import { Route } from 'lucide-react';

function formatShortTime(tsMs) {
  if (!tsMs) return '';
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(tsMs));
  } catch {
    return '';
  }
}

export default function VoyageTrackSection({ trackState }) {
  const status = trackState?.status || 'idle';
  const track = trackState?.data || null;

  const chartModel = useMemo(() => {
    const series = track?.sogStats?.series || [];
    if (series.length < 2) return null;

    const minTs = series[0].ts;
    const maxTs = series[series.length - 1].ts;
    if (maxTs <= minTs) return null;

    const maxSogRaw = track.sogStats.max ?? 0;
    const yMax = Math.max(4, Math.ceil((maxSogRaw * 1.15) / 2) * 2);

    const W = 320;
    const H = 74;
    const xOf = (ts) => ((ts - minTs) / Math.max(1, maxTs - minTs)) * W;
    const yOf = (sog) => H - (Math.max(0, Math.min(yMax, sog)) / yMax) * H;

    // Split SVG line/area paths per contiguous segment so signal gaps appear as clean breaks
    const segGroups = [];
    for (const pt of series) {
      const last = segGroups[segGroups.length - 1];
      if (!last || last.segIdx !== pt.segIdx) {
        segGroups.push({ segIdx: pt.segIdx, pts: [pt] });
      } else {
        last.pts.push(pt);
      }
    }

    const linePaths = [];
    const areaPaths = [];
    const gapXs = [];
    for (let i = 0; i < segGroups.length; i++) {
      const pts = segGroups[i].pts;
      if (i > 0) {
        const prevEnd = segGroups[i - 1].pts[segGroups[i - 1].pts.length - 1];
        gapXs.push((xOf(prevEnd.ts) + xOf(pts[0].ts)) / 2);
      }
      if (pts.length === 1) continue;
      const lp = pts
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${xOf(p.ts).toFixed(1)},${yOf(p.sog).toFixed(1)}`)
        .join(' ');
      linePaths.push(lp);
      const startX = xOf(pts[0].ts).toFixed(1);
      const endX = xOf(pts[pts.length - 1].ts).toFixed(1);
      areaPaths.push(`${lp} L${endX},${H} L${startX},${H} Z`);
    }

    const lastPt = series[series.length - 1];
    return {
      W,
      H,
      yMax,
      linePaths,
      areaPaths,
      gapXs,
      endX: xOf(lastPt.ts),
      endY: yOf(lastPt.sog),
    };
  }, [track]);

  const distanceNm = track?.distanceNm ?? 0;
  const distanceMi = distanceNm * 1.15078;
  const avgSog = track?.sogStats?.avg;
  const maxSog = track?.sogStats?.max;

  return (
    <div className="bg-white rounded-lg border border-tactical-border p-3.5 shadow-sm flex flex-col gap-2.5 shrink-0">
      {/* Header */}
      <div className="text-[10px] text-tactical-dim font-bold tracking-wide border-b border-gray-100 pb-1.5 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-3 bg-tactical-orange rounded-sm" />
          Voyage Track (24h)
        </span>
        {status === 'ready' && track && (
          <span className="text-[10px] font-semibold text-tactical-muted">
            {track.points} pts{track.breakCount > 0 ? ` · ${track.breakCount} ${track.breakCount === 1 ? 'gap' : 'gaps'}` : ''}
          </span>
        )}
      </div>

      {/* Loading */}
      {status === 'loading' && (
        <div className="py-3.5 flex items-center justify-center gap-1.5 text-[11px] text-tactical-dim animate-pulse">
          <Route className="w-3.5 h-3.5" />
          <span>Loading 24h track history...</span>
        </div>
      )}

      {/* Unavailable / Empty */}
      {(status === 'none' || status === 'error') && (
        <div className="text-[11px] text-tactical-muted leading-relaxed">
          {status === 'error'
            ? 'Unable to load 24h track history right now.'
            : 'No 24h track points reported yet for this vessel.'}
        </div>
      )}

      {/* Ready */}
      {status === 'ready' && track && (
        <>
          {/* Compact KPI Strip */}
          <div className="grid grid-cols-3 gap-1.5">
            <div className="bg-gray-50 border border-gray-100 rounded px-2 py-1.5 flex flex-col">
              <span className="text-[9px] text-tactical-dim">Distance</span>
              <span className="text-[11px] font-bold text-tactical-text">
                {distanceNm >= 1 ? `${distanceNm.toFixed(1)} nm` : `${distanceNm.toFixed(2)} nm`}
              </span>
              <span className="text-[9px] text-tactical-muted">{distanceMi.toFixed(1)} mi</span>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded px-2 py-1.5 flex flex-col">
              <span className="text-[9px] text-tactical-dim">Avg speed</span>
              <span className="text-[11px] font-bold text-tactical-text">
                {avgSog !== null ? `${avgSog.toFixed(1)} kn` : '—'}
              </span>
              <span className="text-[9px] text-tactical-muted">
                {avgSog !== null ? `${(avgSog * 1.852).toFixed(0)} km/h` : 'No data'}
              </span>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded px-2 py-1.5 flex flex-col">
              <span className="text-[9px] text-tactical-dim">Max speed</span>
              <span className="text-[11px] font-bold text-tactical-text">
                {maxSog !== null ? `${maxSog.toFixed(1)} kn` : '—'}
              </span>
              <span className="text-[9px] text-tactical-muted">
                {maxSog !== null ? `${(maxSog * 1.852).toFixed(0)} km/h` : 'No data'}
              </span>
            </div>
          </div>

          {/* 24h Speed Curve */}
          {chartModel ? (
            <div className="relative bg-gray-50 border border-gray-100 rounded p-1.5">
              <svg
                viewBox={`0 0 ${chartModel.W} ${chartModel.H}`}
                className="w-full h-[72px] block overflow-visible"
                aria-label="24-hour vessel speed history"
              >
                <defs>
                  <linearGradient id="speedFillGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff4d15" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#ff4d15" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {/* Midpoint reference line */}
                <line
                  x1={0}
                  y1={chartModel.H / 2}
                  x2={chartModel.W}
                  y2={chartModel.H / 2}
                  stroke="#cbd5e1"
                  strokeOpacity="0.45"
                  strokeWidth="0.8"
                  strokeDasharray="2 3"
                />
                {chartModel.gapXs.map((gx, idx) => (
                  <line
                    key={`gap-${idx}`}
                    x1={gx}
                    y1={0}
                    x2={gx}
                    y2={chartModel.H}
                    stroke="#94a3b8"
                    strokeOpacity="0.4"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                ))}
                {chartModel.areaPaths.map((ap, idx) => (
                  <path key={`a-${idx}`} d={ap} fill="url(#speedFillGrad)" />
                ))}
                {chartModel.linePaths.map((lp, idx) => (
                  <path
                    key={`l-${idx}`}
                    d={lp}
                    fill="none"
                    stroke="#ff4d15"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                ))}
                <circle
                  cx={chartModel.endX}
                  cy={chartModel.endY}
                  r="3.5"
                  fill="#ff4d15"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </svg>
              <div className="flex justify-between text-[9px] text-tactical-dim mt-1">
                <span>0 – {chartModel.yMax} kn scale</span>
                <span>
                  {track.breakCount > 0 ? 'Dashed lines mark signal gaps' : 'Continuous track'}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-[10px] text-tactical-muted">
              Only a single position fix is available in the last 24 hours.
            </div>
          )}

          {/* Time Range Footer */}
          {(track.fromTime || track.toTime) && (
            <div className="flex items-center justify-between gap-2 text-[9px] text-tactical-dim">
              <span className="truncate">
                {formatShortTime(track.fromTime)} → {formatShortTime(track.toTime)}
              </span>
              <span className="shrink-0 text-tactical-orange font-medium">Shown on map</span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
