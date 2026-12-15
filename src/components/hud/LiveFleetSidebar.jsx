import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Anchor, Navigation, Radio, Filter } from 'lucide-react';
import { isGreatLakesVessel, getVesselTimestampMs, getPingAge, isRecentVessel } from '../../utils/vesselFilters';

const TYPE_COLORS = {
  cargo: '#eab308',
  tanker: '#f97316',
  pleasure: '#d946ef',
  tug: '#0284c7',
  fishing: '#16a34a',
  other: '#94a3b8'
};

function getVesselColor(type) {
  const t = (type || '').toLowerCase();
  if (t.includes('cargo') || t.includes('carrier') || t.includes('container')) return TYPE_COLORS.cargo;
  if (t.includes('tanker') || t.includes('crude') || t.includes('oil')) return TYPE_COLORS.tanker;
  if (t.includes('pleasure') || t.includes('yacht')) return TYPE_COLORS.pleasure;
  if (t.includes('tug') || t.includes('tow')) return TYPE_COLORS.tug;
  if (t.includes('fish')) return TYPE_COLORS.fishing;
  return TYPE_COLORS.other;
}

export default function LiveFleetSidebar({
  vessels = [],
  selectedVessel,
  onSelectVessel,
  isCollapsed,
  onToggleCollapse
}) {
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedType, setSelectedType] = useState('ALL');
  const [glMode, setGlMode] = useState('ALL'); // 'ALL' | 'TOP20'
  const [liveOnly, setLiveOnly] = useState(false);

  const getUpdatedMs = (v) => getVesselTimestampMs(v) || 0;

  let processedVessels = vessels;
  if (liveOnly) {
    const nowMs = Date.now();
    processedVessels = processedVessels.filter((v) => isRecentVessel(v, 3600000, nowMs));
  }
  if (selectedType === 'GREAT_LAKES') {
    const glList = processedVessels.filter(isGreatLakesVessel);
    if (glMode === 'TOP20') {
      processedVessels = [...glList].sort((a, b) => (b.length || 0) - (a.length || 0));
    } else {
      processedVessels = [...glList].sort((a, b) => {
        const dt = getUpdatedMs(b) - getUpdatedMs(a);
        if (Math.abs(dt) > 60000) return dt;
        return (b.length || 0) - (a.length || 0);
      });
    }
  } else {
    const typeFiltered = selectedType === 'ALL'
      ? processedVessels
      : processedVessels.filter((v) => {
          const t = (v.type || '').toLowerCase();
          if (selectedType === 'CARGO' && !t.includes('cargo') && !t.includes('carrier')) return false;
          if (selectedType === 'TANKER' && !t.includes('tanker')) return false;
          if (selectedType === 'TUG' && !t.includes('tug') && !t.includes('tow')) return false;
          if (selectedType === 'YACHT' && !t.includes('pleasure') && !t.includes('yacht')) return false;
          if (selectedType === 'FISHING' && !t.includes('fish') && !t.includes('trawl')) return false;
          return true;
        });
    processedVessels = [...typeFiltered].sort((a, b) => getUpdatedMs(b) - getUpdatedMs(a));
  }

  const filteredVessels = processedVessels.filter((v) => {
    if (!filterQuery.trim()) return true;
    const q = filterQuery.toLowerCase();
    return (
      v.name?.toLowerCase().includes(q) ||
      String(v.mmsi).includes(q) ||
      String(v.imo || '').includes(q) ||
      v.type?.toLowerCase().includes(q) ||
      v.lake?.toLowerCase().includes(q) ||
      v.destination?.toLowerCase().includes(q)
    );
  });

  const displayLimit = selectedType === 'GREAT_LAKES'
    ? (glMode === 'TOP20' ? 20 : 500)
    : (filterQuery ? 350 : 200);
  const displayVessels = filteredVessels.slice(0, displayLimit);

  if (isCollapsed) {
    return (
      <div className="hidden sm:flex h-full bg-[#f4f5f7]/95 border-r border-tactical-border flex-col items-center py-3 z-30 select-none">
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded hover:bg-gray-200 text-tactical-muted hover:text-tactical-text transition-colors"
          title="Expand Live Fleet Directory"
        >
          <ChevronRight className="w-4 h-4 text-tactical-orange" />
        </button>
        <div className="mt-8 [writing-mode:vertical-lr] text-[10px] font-bold text-tactical-muted uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>FLEET DIRECTORY ({vessels.length.toLocaleString()})</span>
        </div>
      </div>
    );
  }

  return (
    <aside className="fixed sm:relative inset-y-0 left-0 w-80 max-w-[85vw] sm:w-72 h-full bg-[#f4f5f7]/98 backdrop-blur-md border-r border-tactical-border flex flex-col justify-between font-mono text-xs select-none z-40 shadow-2xl sm:shadow-sm">
      {/* Top Header */}
      <div className="p-3 border-b border-tactical-border flex flex-col gap-2.5 bg-white/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-tactical-text text-xs uppercase tracking-wider">
              FLEET DIRECTORY
            </span>
          </div>
          <button
            onClick={onToggleCollapse}
            className="p-1 rounded hover:bg-gray-200 text-tactical-muted hover:text-tactical-text transition-colors"
            title="Collapse Sidebar"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Live Search */}
        <div className="flex items-center bg-[#e2e5ea] rounded px-2 py-1 border border-tactical-border/60 focus-within:border-tactical-orange">
          <Search className="w-3.5 h-3.5 text-tactical-dim mr-1.5" />
          <input
            type="text"
            placeholder={`SEARCH ${vessels.length.toLocaleString()} VESSELS...`}
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="bg-transparent text-[11px] text-tactical-text outline-none placeholder:text-tactical-dim/70 w-full"
          />
        </div>

        {/* Category, Live Filter & Great Lakes Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none text-[9px]">
          <button
            onClick={() => setLiveOnly((prev) => !prev)}
            className={`px-2 py-0.5 rounded font-bold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${
              liveOnly
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100'
            }`}
            title="Show only ships reporting live within the last hour"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${liveOnly ? 'bg-white' : 'bg-emerald-500 animate-pulse'}`} />
            <span>LIVE &lt;1H</span>
          </button>
          <button
            onClick={() => setSelectedType('ALL')}
            className={`px-2 py-0.5 rounded font-semibold whitespace-nowrap transition-all ${
              selectedType === 'ALL'
                ? 'bg-tactical-orange text-white'
                : 'bg-gray-200 text-tactical-muted hover:bg-gray-300'
            }`}
          >
            ALL
          </button>
          <button
            onClick={() => setSelectedType('GREAT_LAKES')}
            className={`px-2 py-0.5 rounded font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
              selectedType === 'GREAT_LAKES'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-amber-100/90 text-amber-900 border border-amber-300 hover:bg-amber-200'
            }`}
            title="All Great Lakes & St. Lawrence Seaway Vessels"
          >
            <span>⚓ GREAT LAKES</span>
          </button>
          {['CARGO', 'TANKER', 'TUG', 'YACHT', 'FISHING'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-2 py-0.5 rounded font-semibold whitespace-nowrap transition-all ${
                selectedType === type
                  ? 'bg-tactical-orange text-white'
                  : 'bg-gray-200 text-tactical-muted hover:bg-gray-300'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Informational Sub-banner for Great Lakes Mode */}
        {selectedType === 'GREAT_LAKES' && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded px-2 py-1 text-[9px] text-amber-900 flex items-center justify-between gap-1 font-mono">
            <span className="font-bold truncate">GREAT LAKES ({filteredVessels.length})</span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => setGlMode('ALL')}
                className={`px-1.5 py-0.5 rounded text-[8px] font-bold transition-colors ${
                  glMode === 'ALL' ? 'bg-amber-700 text-white' : 'bg-amber-200/70 text-amber-900 hover:bg-amber-300/70'
                }`}
              >
                ALL SHIPS
              </button>
              <button
                onClick={() => setGlMode('TOP20')}
                className={`px-1.5 py-0.5 rounded text-[8px] font-bold transition-colors ${
                  glMode === 'TOP20' ? 'bg-amber-700 text-white' : 'bg-amber-200/70 text-amber-900 hover:bg-amber-300/70'
                }`}
              >
                TOP 20 LAKERS
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Real Tracked Vessels Scrollable List */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-200/60">
        {displayVessels.map((v, idx) => {
          const isSelected = selectedVessel && selectedVessel.mmsi === v.mmsi;
          const isUnderway = v.sog && v.sog >= 0.5;
          const color = getVesselColor(v.type);
          const lengthFt = v.length ? Math.round(v.length * 3.28084) : null;
          const widthFt = v.width ? Math.round(v.width * 3.28084) : null;
          const pingStr = getPingAge(v, { compact: true }).label;
          const showRank = selectedType === 'GREAT_LAKES' && glMode === 'TOP20';

          return (
            <div
              key={v.mmsi}
              onClick={() => onSelectVessel(v)}
              className={`p-2.5 flex items-center justify-between cursor-pointer transition-colors ${
                isSelected
                  ? 'bg-tactical-orangeSoft border-l-4 border-tactical-orange'
                  : 'hover:bg-black/5'
              }`}
            >
              <div className="flex items-center gap-2 overflow-hidden">
                {/* Great Lakes Rank Badge or Vessel Dot */}
                {showRank ? (
                  <span className="w-5 h-5 rounded bg-amber-500/20 text-amber-900 border border-amber-500/30 text-[9px] font-bold flex items-center justify-center flex-shrink-0">
                    #{idx + 1}
                  </span>
                ) : (
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: color }}
                  />
                )}

                <div className="flex flex-col overflow-hidden">
                  <span className="font-bold text-[11px] text-tactical-text truncate">
                    {v.name}
                  </span>
                  <div className="flex items-center gap-1.5 text-[9px] text-tactical-dim">
                    {showRank ? (
                      <>
                        <span className="font-semibold text-amber-800">{lengthFt ? `${lengthFt.toLocaleString()} FT` : '—'}</span>
                        <span>·</span>
                        <span className="text-gray-500">{widthFt ? `${widthFt} FT BEAM` : '—'}</span>
                      </>
                    ) : (
                      <>
                        <span>{v.type?.split(' ')[0] || 'Vessel'}</span>
                        <span>·</span>
                        <span>{v.flag || 'Unknown'}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Live Speed & Status */}
              <div className="flex flex-col items-end flex-shrink-0 text-right">
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${isUnderway ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
                  <span className={`font-bold text-[10px] ${isUnderway ? 'text-emerald-700 font-bold' : 'text-tactical-dim'}`}>
                    {v.sog || 0} KN
                  </span>
                </div>
                <span className="text-[8px] text-tactical-dim">
                  {v.lake || v.strait || `${v.heading || v.cog || 0}°T`} · {pingStr}
                </span>
              </div>
            </div>
          );
        })}

        {filteredVessels.length === 0 && (
          <div className="p-4 text-center text-tactical-dim text-[11px]">
            No vessels match "{filterQuery}"
          </div>
        )}
      </div>

      {/* Bottom Status Footer */}
      <div className="p-2.5 border-t border-tactical-border bg-white/70 flex flex-col gap-1 text-[10px] text-tactical-dim">
        <div className="flex items-center justify-between">
          <span>TRACKING: <strong className="text-tactical-text font-bold text-xs">{vessels.length.toLocaleString()}</strong></span>
          <span className="text-emerald-600 font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            AIS LIVE
          </span>
        </div>
        {filteredVessels.length > displayVessels.length && (
          <div className="text-[9px] text-tactical-muted">
            Showing {displayVessels.length} of {filteredVessels.length.toLocaleString()} (search to refine)
          </div>
        )}
      </div>
    </aside>
  );
}
