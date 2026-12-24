import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Bookmark, X } from 'lucide-react';
import { isGreatLakesVessel, isMooredVessel, getVesselTimestampMs, getPingAge, isRecentVessel } from '../../utils/vesselFilters';
import VesselDetailDrawer from './VesselDetailDrawer';

const TYPE_COLORS = {
  cargo: '#eab308',
  tanker: '#f97316',
  passenger: '#6366f1',
  pleasure: '#d946ef',
  sailboat: '#14b8a6',
  tug: '#0284c7',
  fishing: '#16a34a',
  military: '#ef4444',
  other: '#94a3b8'
};

function getVesselColor(type, vessel = null) {
  const t = (type || '').toLowerCase();
  const n = (vessel?.name || '').toLowerCase();
  const combined = `${t} ${n}`;
  if (
    t.includes('military') ||
    t.includes('navy') ||
    t.includes('warship') ||
    t.includes('coast guard') ||
    t.includes('destroyer') ||
    t.includes('frigate') ||
    t.includes('corvette') ||
    t.includes('patrol') ||
    /\b(uss|hms|hmcs|uscg|uscgc|hnlms|fgs|hmas|hnzms)\b/.test(n)
  ) return TYPE_COLORS.military;
  if (t.includes('tanker') || t.includes('crude') || t.includes('oil') || t.includes('chemical') || t.includes('lng') || t.includes('lpg')) return TYPE_COLORS.tanker;
  if (
    t.includes('sail') ||
    combined.includes('sailboat') ||
    combined.includes('catamaran') ||
    combined.includes('trimaran') ||
    combined.includes('windcat') ||
    combined.includes('fastcat') ||
    combined.includes('seacat') ||
    combined.includes('schooner') ||
    combined.includes('ketch') ||
    combined.includes('sloop') ||
    /\b(s\/v|sv|s\/c)\b/.test(n)
  ) return TYPE_COLORS.sailboat;
  if (t.includes('passenger') || t.includes('ferry') || t.includes('cruise') || combined.includes('liner') || combined.includes('ro-pax')) return TYPE_COLORS.passenger;
  if (t.includes('pleasure') || t.includes('yacht')) return TYPE_COLORS.pleasure;
  if (t.includes('tug') || t.includes('tow') || t.includes('pilot') || t.includes('dredger') || t.includes('special') || t.includes('supply') || t.includes('barge')) return TYPE_COLORS.tug;
  if (t.includes('fish') || t.includes('trawler')) return TYPE_COLORS.fishing;
  if (t.includes('cargo') || t.includes('carrier') || t.includes('container') || t.includes('freighter') || t.includes('bulk')) return TYPE_COLORS.cargo;
  return TYPE_COLORS.other;
}

export default function LiveFleetSidebar({
  vessels = [],
  selectedVessel,
  onSelectVessel,
  isCollapsed,
  onToggleCollapse,
  savedFleet = [],
  savedMmsis = new Set(),
  onToggleSaveVessel,
  sidebarMode = 'list',
  onBackToList,
  onSwitchToTopographical,
  onCenterMap,
  alerts = [],
  trackState = { status: 'idle', data: null },
}) {
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedType, setSelectedType] = useState('ALL');
  const [glMode, setGlMode] = useState('ALL'); // 'ALL' | 'TOP20'
  const [liveOnly, setLiveOnly] = useState(false);

  const getUpdatedMs = (v) => getVesselTimestampMs(v) || 0;

  let processedVessels = vessels;
  if (selectedType === 'MY_FLEET') {
    const liveMap = new Map(vessels.map((v) => [String(v.mmsi), v]));
    processedVessels = savedFleet.map((saved) => liveMap.get(String(saved.mmsi)) || saved);
    if (liveOnly) {
      const nowMs = Date.now();
      processedVessels = processedVessels.filter((v) => isRecentVessel(v, 3600000, nowMs));
    }
    processedVessels = [...processedVessels].sort((a, b) => getUpdatedMs(b) - getUpdatedMs(a));
  } else {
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
      processedVessels = [...processedVessels].sort((a, b) => getUpdatedMs(b) - getUpdatedMs(a));
    }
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
        <div className="mt-8 [writing-mode:vertical-lr] text-[10px] font-bold text-tactical-muted tracking-wide flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Fleet Directory ({vessels.length.toLocaleString()})</span>
        </div>
      </div>
    );
  }

  const showingDetails = sidebarMode === 'details' && Boolean(selectedVessel);

  return (
    <aside
      className={`fixed sm:relative inset-y-0 left-0 w-[92vw] max-w-[380px] sm:max-w-none ${
        showingDetails ? 'sm:w-[368px]' : 'sm:w-[310px]'
      } sm:transition-[width] sm:duration-200 h-full pt-[env(safe-area-inset-top)] sm:pt-0 bg-[#f4f5f7] border-r border-tactical-border flex flex-col justify-between font-mono text-xs select-none z-[70] sm:z-40 shadow-2xl sm:shadow-sm overflow-hidden`}
    >
      {/* Inline Ship Details View */}
      {showingDetails && (
        <VesselDetailDrawer
          embedded
          vessel={selectedVessel}
          onBackToList={onBackToList}
          onClose={onToggleCollapse}
          onSwitchToTopographical={onSwitchToTopographical}
          onCenterMap={onCenterMap}
          alerts={alerts}
          isSaved={savedMmsis.has(String(selectedVessel.mmsi))}
          onToggleSave={onToggleSaveVessel}
          trackState={trackState}
        />
      )}

      {/* Fleet Directory List View (kept mounted via hidden class so tab, search & scroll stay preserved) */}
      <div className={showingDetails ? 'hidden' : 'flex flex-col flex-1 min-h-0 justify-between'}>
      {/* Top Header */}
      <div className="p-3 border-b border-tactical-border flex flex-col gap-2.5 bg-white/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-tactical-text text-xs tracking-wide">
              Fleet Directory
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
            placeholder={`Search ${vessels.length.toLocaleString()} vessels...`}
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
            <span>Live &lt;1h</span>
          </button>
          <button
            onClick={() => setSelectedType('ALL')}
            className={`px-2 py-0.5 rounded font-semibold whitespace-nowrap transition-all ${
              selectedType === 'ALL'
                ? 'bg-tactical-orange text-white'
                : 'bg-gray-200 text-tactical-muted hover:bg-gray-300'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedType('GREAT_LAKES')}
            className={`px-2 py-0.5 rounded font-bold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${
              selectedType === 'GREAT_LAKES'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-amber-100/90 text-amber-900 border border-amber-300 hover:bg-amber-200'
            }`}
            title="All Great Lakes & St. Lawrence Seaway Vessels"
          >
            <span>⚓ Great Lakes</span>
          </button>
          <button
            onClick={() => setSelectedType('MY_FLEET')}
            className={`px-2 py-0.5 rounded font-semibold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${
              selectedType === 'MY_FLEET'
                ? 'bg-tactical-orange text-white shadow-sm'
                : 'bg-gray-200 text-tactical-text hover:bg-gray-300'
            }`}
            title="Bookmarked ships in your personal fleet"
          >
            <Bookmark className={`w-2.5 h-2.5 ${selectedType === 'MY_FLEET' ? 'fill-white' : 'text-tactical-orange'}`} />
            <span>My Fleet{savedFleet.length > 0 ? ` (${savedFleet.length})` : ''}</span>
          </button>
        </div>

        {/* Informational Sub-banner for Great Lakes Mode */}
        {selectedType === 'GREAT_LAKES' && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded px-2 py-1 text-[9px] text-amber-900 flex items-center justify-between gap-1 font-mono">
            <span className="font-bold truncate">Great Lakes ({filteredVessels.length})</span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => setGlMode('ALL')}
                className={`px-1.5 py-0.5 rounded text-[8px] font-bold transition-colors ${
                  glMode === 'ALL' ? 'bg-amber-700 text-white' : 'bg-amber-200/70 text-amber-900 hover:bg-amber-300/70'
                }`}
              >
                All ships
              </button>
              <button
                onClick={() => setGlMode('TOP20')}
                className={`px-1.5 py-0.5 rounded text-[8px] font-bold transition-colors ${
                  glMode === 'TOP20' ? 'bg-amber-700 text-white' : 'bg-amber-200/70 text-amber-900 hover:bg-amber-300/70'
                }`}
              >
                Top 20 lakers
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Real Tracked Vessels Scrollable List */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-200/60">
        {displayVessels.map((v, idx) => {
          const isSelected = selectedVessel && selectedVessel.mmsi === v.mmsi;
          const isUnderway = !isMooredVessel(v);
          const color = getVesselColor(v.type, v);
          const lengthFt = v.length ? Math.round(v.length * 3.28084) : null;
          const widthFt = v.width ? Math.round(v.width * 3.28084) : null;
          const pingStr = getPingAge(v, { compact: true }).label;
          const showRank = selectedType === 'GREAT_LAKES' && glMode === 'TOP20';
          const isSaved = savedMmsis.has(String(v.mmsi));

          return (
            <div
              key={v.mmsi}
              onClick={() => onSelectVessel(v)}
              className={`group p-2.5 flex items-center justify-between cursor-pointer transition-colors ${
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
                  <div className="flex items-center gap-1 min-w-0">
                    <span className="font-bold text-[11px] text-tactical-text truncate">
                      {v.name}
                    </span>
                    {isSaved && (
                      <Bookmark className="w-2.5 h-2.5 text-tactical-orange fill-tactical-orange shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] text-tactical-dim">
                    {showRank ? (
                      <>
                        <span className="font-semibold text-amber-800">{lengthFt ? `${lengthFt.toLocaleString()} ft` : '—'}</span>
                        <span>·</span>
                        <span className="text-gray-500">{widthFt ? `${widthFt} ft beam` : '—'}</span>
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
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="flex flex-col items-end text-right">
                  <div className="flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${isUnderway ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
                    <span className={`font-bold text-[10px] ${isUnderway ? 'text-emerald-700 font-bold' : 'text-tactical-dim'}`}>
                      {v.sog || 0} kn
                    </span>
                  </div>
                  <span className="text-[8px] text-tactical-dim">
                    {v.lake || v.strait || `${v.heading || v.cog || 0}°T`} · {pingStr}
                  </span>
                </div>
                {selectedType === 'MY_FLEET' && onToggleSaveVessel && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSaveVessel(v);
                    }}
                    title="Remove from Fleet"
                    aria-label={`Remove ${v.name} from Fleet`}
                    className="p-1 rounded text-tactical-dim hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {filteredVessels.length === 0 && (
          <div className="p-5 text-center text-tactical-dim text-[11px] leading-relaxed">
            {selectedType === 'MY_FLEET' && !filterQuery.trim()
              ? 'No bookmarked ships yet. Click any vessel and select "Add to Fleet" to save it here.'
              : `No vessels match "${filterQuery}"`}
          </div>
        )}
      </div>

      {/* Bottom Status Footer */}
      <div className="p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] border-t border-tactical-border bg-white/70 flex flex-col gap-1 text-[10px] text-tactical-dim">
        <div className="flex items-center justify-between">
          <span>Tracking: <strong className="text-tactical-text font-bold text-xs">{vessels.length.toLocaleString()}</strong></span>
          <span className="text-emerald-600 font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            AIS Live
          </span>
        </div>
        {filteredVessels.length > displayVessels.length && (
          <div className="text-[9px] text-tactical-muted">
            Showing {displayVessels.length} of {filteredVessels.length.toLocaleString()} (search to refine)
          </div>
        )}
      </div>
      </div>
    </aside>
  );
}
