import React, { useEffect, useMemo, useState } from 'react';
import { Waves, TrendingUp, TrendingDown, ExternalLink } from 'lucide-react';
import { fetchNearestTideData, formatDistance, formatStationTime } from '../../utils/tidesClient';
import { isGreatLakesVessel } from '../../utils/vesselFilters';

export default function TideSection({ vessel }) {
  const [units, setUnits] = useState('feet');
  const [tideState, setTideState] = useState({ status: 'idle', data: null });

  const hasCoords = typeof vessel?.lat === 'number' && typeof vessel?.lon === 'number'
    && Number.isFinite(vessel.lat) && Number.isFinite(vessel.lon);

  useEffect(() => {
    if (!hasCoords) {
      setTideState({ status: 'error', data: { message: 'No vessel coordinates available.' } });
      return;
    }
    const controller = new AbortController();
    setTideState({ status: 'loading', data: null });
    fetchNearestTideData(vessel.lat, vessel.lon, units, controller.signal)
      .then((res) => {
        if (!res || controller.signal.aborted) return;
        setTideState({ status: res.status, data: res });
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setTideState({ status: 'error', data: { message: 'Unable to load tide data.' } });
        }
      });
    return () => controller.abort();
  }, [vessel?.mmsi, hasCoords ? Math.round(vessel.lat * 20) : null, hasCoords ? Math.round(vessel.lon * 20) : null, units]);

  const unitShort = units === 'feet' ? 'ft' : 'm';

  const chartModel = useMemo(() => {
    if (tideState.status !== 'ready' || !tideState.data?.timeline?.length) return null;
    const { timeline, extremes, station } = tideState.data;
    const nowMs = Date.now();
    const pts = timeline
      .map((p) => ({ ts: new Date(p.time).getTime(), level: Number(p.level) }))
      .filter((p) => Number.isFinite(p.ts) && Number.isFinite(p.level));
    if (pts.length < 2) return null;

    const minTs = pts[0].ts;
    const maxTs = pts[pts.length - 1].ts;
    const levels = pts.map((p) => p.level);
    const minLvl = Math.min(...levels);
    const maxLvl = Math.max(...levels);
    const range = Math.max(0.2, maxLvl - minLvl);
    const padMin = minLvl - range * 0.14;
    const padMax = maxLvl + range * 0.16;
    const span = padMax - padMin;

    const W = 320;
    const H = 84;
    const xOf = (ts) => ((ts - minTs) / Math.max(1, maxTs - minTs)) * W;
    const yOf = (lvl) => H - ((lvl - padMin) / span) * H;

    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(p.ts).toFixed(1)},${yOf(p.level).toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${W},${H} L0,${H} Z`;

    // Interpolate current height & slope around now
    let curIdx = pts.findIndex((p) => p.ts >= nowMs);
    if (curIdx <= 0) curIdx = 1;
    if (curIdx >= pts.length) curIdx = pts.length - 1;
    const prevPt = pts[curIdx - 1];
    const nextPt = pts[curIdx];
    const frac = Math.max(0, Math.min(1, (nowMs - prevPt.ts) / Math.max(1, nextPt.ts - prevPt.ts)));
    const currentLevel = prevPt.level + (nextPt.level - prevPt.level) * frac;
    const isRising = nextPt.level >= prevPt.level;
    const nowX = xOf(Math.max(minTs, Math.min(maxTs, nowMs)));
    const nowY = yOf(currentLevel);

    const upcoming = extremes
      .filter((ex) => new Date(ex.time).getTime() >= nowMs - 5 * 60 * 1000)
      .slice(0, 4);

    return {
      W,
      H,
      linePath,
      areaPath,
      nowX,
      nowY,
      currentLevel,
      isRising,
      minLvl,
      maxLvl,
      range: maxLvl - minLvl,
      upcoming,
      timeZone: station?.timezone || null,
    };
  }, [tideState]);

  const station = tideState.data?.station;
  const distLabel = formatDistance(tideState.data?.distanceKm, units);
  const isFreshwater = isGreatLakesVessel(vessel) && !String(vessel?.lake || '').includes('St. Lawrence');

  return (
    <div className="bg-white rounded-lg border border-tactical-border p-3.5 shadow-sm flex flex-col gap-2.5 shrink-0">
      {/* Header */}
      <div className="text-[10px] text-tactical-dim font-bold tracking-wide border-b border-gray-100 pb-1.5 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-3 bg-tactical-orange rounded-sm" />
          Tides
        </span>
        <div className="flex items-center gap-1 font-semibold">
          <button
            onClick={() => setUnits('feet')}
            className={`px-1.5 py-0.5 rounded text-[9px] cursor-pointer transition-colors ${
              units === 'feet' ? 'bg-tactical-orange text-white' : 'bg-gray-100 text-tactical-muted hover:bg-gray-200'
            }`}
          >
            ft
          </button>
          <button
            onClick={() => setUnits('meters')}
            className={`px-1.5 py-0.5 rounded text-[9px] cursor-pointer transition-colors ${
              units === 'meters' ? 'bg-tactical-orange text-white' : 'bg-gray-100 text-tactical-muted hover:bg-gray-200'
            }`}
          >
            m
          </button>
        </div>
      </div>

      {/* Loading */}
      {tideState.status === 'loading' && (
        <div className="py-4 flex items-center justify-center gap-1.5 text-[11px] text-tactical-dim animate-pulse">
          <Waves className="w-3.5 h-3.5" />
          <span>Loading nearest tide station...</span>
        </div>
      )}

      {/* Restricted / Error */}
      {(tideState.status === 'error' || tideState.status === 'restricted') && (
        <div className="text-[11px] text-tactical-muted leading-relaxed">
          {tideState.data?.message || 'No tide prediction available.'}
        </div>
      )}

      {/* Ready */}
      {tideState.status === 'ready' && chartModel && station && (
        <>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-tactical-text truncate">
                {station.name}
              </div>
              <div className="text-[10px] text-tactical-muted truncate">
                {[station.locality, station.region_code || station.country].filter(Boolean).join(', ')}
                {distLabel ? ` · ${distLabel} away` : ''}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs font-bold text-tactical-text">
                {chartModel.currentLevel.toFixed(1)} {unitShort}
              </div>
              <div className={`text-[9px] font-semibold flex items-center justify-end gap-0.5 ${chartModel.isRising ? 'text-sky-700' : 'text-amber-700'}`}>
                {chartModel.isRising ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                <span>{chartModel.isRising ? 'Rising' : 'Falling'}</span>
              </div>
            </div>
          </div>

          {/* 30-hour SVG Tide Curve */}
          <div className="relative bg-sky-50/50 border border-sky-100 rounded p-1.5">
            <svg
              viewBox={`0 0 ${chartModel.W} ${chartModel.H}`}
              className="w-full h-20 block overflow-visible"
              aria-label={`Tide curve for ${station.name}`}
            >
              <defs>
                <linearGradient id="tideFillGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path d={chartModel.areaPath} fill="url(#tideFillGrad)" />
              <path d={chartModel.linePath} fill="none" stroke="#0284c7" strokeWidth="2" strokeLinejoin="round" />
              <line
                x1={chartModel.nowX}
                y1={0}
                x2={chartModel.nowX}
                y2={chartModel.H}
                stroke="#ff4d15"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={chartModel.nowX}
                cy={chartModel.nowY}
                r="4"
                fill="#ff4d15"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            </svg>
            <div className="flex justify-between text-[9px] text-tactical-dim mt-1">
              <span>Range: {chartModel.minLvl.toFixed(1)} to {chartModel.maxLvl.toFixed(1)} {unitShort}</span>
              <span>Datum: {tideState.data.datum}</span>
            </div>
          </div>

          {/* Upcoming High / Low Tides */}
          {chartModel.upcoming.length > 0 && (
            <div className="grid grid-cols-2 gap-1.5">
              {chartModel.upcoming.map((ex, idx) => (
                <div
                  key={`${ex.time}-${idx}`}
                  className="bg-gray-50 border border-gray-100 rounded px-2 py-1 flex items-center justify-between gap-1 text-[10px]"
                >
                  <span className={`font-semibold ${ex.high ? 'text-sky-700' : 'text-amber-700'}`}>
                    {ex.high ? 'High' : 'Low'}
                  </span>
                  <span className="text-tactical-text font-semibold">
                    {Number(ex.level).toFixed(1)} {unitShort}
                  </span>
                  <span className="text-tactical-dim text-[9px]">
                    {formatStationTime(ex.time, chartModel.timeZone)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Freshwater / Attribution Footer */}
          <div className="flex items-center justify-between gap-2 text-[9px] text-tactical-dim pt-0.5">
            {isFreshwater ? (
              <span className="text-amber-700">Great Lakes are largely non-tidal freshwater</span>
            ) : (
              <span>Station local time</span>
            )}
            <a
              href="https://github.com/openwatersio/slackwater-database"
              target="_blank"
              rel="noreferrer"
              className="hover:underline flex items-center gap-0.5 shrink-0"
            >
              <span>Slackwater</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </>
      )}
    </div>
  );
}
