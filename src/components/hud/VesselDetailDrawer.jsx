import React, { useRef, useEffect, useState } from 'react';
import L from 'leaflet';
import {
  X, Mountain, Navigation, Copy, Check, AlertTriangle
} from 'lucide-react';
import { getPingAge } from '../../utils/vesselFilters';

export default function VesselDetailDrawer({
  vessel,
  onClose,
  onSwitchToTopographical,
  onCenterMap,
  alerts = []
}) {
  const drawerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  // Isolate scroll and click events from underlying map
  useEffect(() => {
    const el = drawerRef.current;
    if (!el) return;

    if (L && L.DomEvent) {
      L.DomEvent.disableScrollPropagation(el);
      L.DomEvent.disableClickPropagation(el);
    }
  }, []);

  if (!vessel) return null;

  // Safe data accessors (avoid inventing dimensions or voyage values when unreported)
  const hasLat = typeof vessel.lat === 'number' && Number.isFinite(vessel.lat);
  const hasLon = typeof vessel.lon === 'number' && Number.isFinite(vessel.lon);
  const lat = hasLat ? vessel.lat : 0;
  const lon = hasLon ? vessel.lon : 0;
  const sog = typeof vessel.sog === 'number' ? vessel.sog : 0;
  const heading = typeof vessel.heading === 'number' && vessel.heading !== 511
    ? vessel.heading
    : (typeof vessel.cog === 'number' ? vessel.cog : 0);

  const lengthFt = typeof vessel.length === 'number' && vessel.length > 0 ? Math.round(vessel.length * 3.28084) : null;
  const widthFt = typeof vessel.width === 'number' && vessel.width > 0 ? Math.round(vessel.width * 3.28084) : null;
  const draftFt = typeof vessel.draft === 'number' && vessel.draft > 0 ? (vessel.draft * 3.28084).toFixed(1) : null;

  const isMoored = sog < 0.6;
  const statusText = vessel.nav_status?.toUpperCase() || (isMoored ? 'MOORED / AT ANCHOR' : 'UNDERWAY');
  const pingInfo = getPingAge(vessel);

  const destinationLabel = vessel.destination || 'Not reported';
  const etaLabel = vessel.eta || 'Not reported';
  const sectorLabel = vessel.lake || vessel.strait || 'Open Water';
  const imoLabel = vessel.imo || 'Not reported';
  const callSignLabel = vessel.call_sign || 'Not reported';
  const flagLabel = vessel.flag || 'Unknown';

  const toDMS = (coord, isLat) => {
    if (typeof coord !== 'number' || isNaN(coord)) {
      return isLat ? "00° 00' 00\" N" : "00° 00' 00\" W";
    }
    const dir = isLat ? (coord >= 0 ? 'N' : 'S') : (coord >= 0 ? 'E' : 'W');
    const abs = Math.abs(coord);
    const deg = Math.floor(abs);
    const minFloat = (abs - deg) * 60;
    const min = Math.floor(minFloat);
    const sec = Math.round((minFloat - min) * 60);
    return `${deg}° ${min}' ${sec}" ${dir}`;
  };

  const handleCopyTelemetry = () => {
    const dimText = lengthFt && widthFt ? `${lengthFt.toLocaleString()} ft × ${widthFt} ft` : 'Not reported';
    const text = `Vessel: ${vessel.name || 'VESSEL'}\nType: ${vessel.type || 'Commercial Vessel'}\nFlag: ${flagLabel}\nMMSI: ${vessel.mmsi}\nIMO: ${imoLabel}\nDimensions: ${dimText}\nDraught: ${draftFt ? `${draftFt} ft` : 'Not reported'}\nPosition: ${hasLat ? `${lat.toFixed(5)}, ${lon.toFixed(5)}` : 'Unavailable'}\nSpeed: ${sog} KN\nHeading: ${Math.round(heading)}°T\nDestination: ${destinationLabel}\nStatus: ${statusText}\nLast Ping: ${pingInfo.label}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      ref={drawerRef}
      onWheel={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      className="fixed sm:absolute inset-x-0 bottom-0 top-auto sm:inset-y-0 sm:right-0 sm:left-auto w-full sm:w-[420px] max-h-[75vh] sm:max-h-full sm:max-w-[95vw] bg-[#f8f9fa] border-t sm:border-t-0 sm:border-l border-tactical-border rounded-t-2xl sm:rounded-none shadow-2xl flex flex-col font-mono text-xs z-50 overflow-hidden select-none"
    >
      {/* Mobile Top Drag Handle */}
      <div className="sm:hidden w-full flex justify-center pt-2 pb-0.5 bg-white cursor-pointer" onClick={onClose}>
        <div className="w-10 h-1 bg-gray-300 rounded-full" />
      </div>

      {/* 1. Header */}
      <div className="p-3 border-b border-tactical-border flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-tactical-orange animate-ping-slow flex-shrink-0" />
          <span className="text-[11px] font-bold text-tactical-text uppercase tracking-wider truncate">
            SHIP DETAILS · MMSI {vessel.mmsi}
          </span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close ship details"
          className="p-1 rounded hover:bg-gray-200 text-tactical-muted hover:text-tactical-text transition-colors flex-shrink-0 cursor-pointer"
          title="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Scrollable Content */}
      <div
        className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-3.5 overscroll-contain"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: '#cbd5e1 transparent'
        }}
      >
        {/* Active Alert Banner if present */}
        {(() => {
          const activeAlert = (alerts || []).find(
            (a) => a.mmsi === vessel?.mmsi || (a.mmsi && String(a.mmsi) === String(vessel?.mmsi)) || a.vessel === vessel?.name
          );
          if (!activeAlert) return null;
          return (
            <div className={`p-3 rounded-lg border flex items-start gap-2.5 shadow-xs ${
              activeAlert.level === 'CRIT'
                ? 'bg-red-500/10 border-red-500/30 text-red-900'
                : activeAlert.level === 'WARN'
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-900'
                : 'bg-blue-500/10 border-blue-500/30 text-blue-900'
            }`}>
              <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${
                activeAlert.level === 'CRIT' ? 'text-red-600' : 'text-amber-600'
              }`} />
              <div className="flex flex-col gap-0.5">
                <div className="font-bold text-[11px] tracking-wide flex items-center gap-1.5">
                  <span>{activeAlert.level} · {activeAlert.title}</span>
                </div>
                <div className="text-[10px] opacity-90 leading-snug">
                  {activeAlert.details}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Vessel Name & Flag Card */}
        <div className="bg-white p-3 rounded-lg border border-tactical-border shadow-sm flex items-center justify-between gap-2">
          <div className="flex flex-col gap-0.5 truncate">
            <h2 className="text-lg font-bold text-tactical-text tracking-wide truncate">
              {vessel.name || 'VESSEL'}
            </h2>
            <div className="flex items-center gap-2 text-[11px] text-tactical-muted">
              <span className="font-semibold text-tactical-text">{vessel.type || 'Commercial Vessel'}</span>
              <span>·</span>
              <span>MMSI: {vessel.mmsi}</span>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-tactical-orangeSoft border border-tactical-orangeBorder text-tactical-orange flex-shrink-0">
            {flagLabel}
          </span>
        </div>

        {/* Navigation Telemetry Card */}
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-3.5 rounded-lg border border-slate-700/80 shadow-md flex flex-col gap-3 font-mono">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${isMoored ? 'bg-amber-400' : 'bg-emerald-400'} animate-ping`} />
              <span className={`text-[10px] font-bold tracking-wider truncate ${isMoored ? 'text-amber-400' : 'text-emerald-400'}`}>
                {statusText}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] shrink-0">
              <span className={pingInfo.isRecent ? 'text-emerald-400 font-bold' : 'text-amber-400 font-semibold'}>
                {pingInfo.isRecent ? '●' : '○'} {pingInfo.label}
              </span>
            </div>
          </div>

          {/* Coordinates Grid */}
          <div className="grid grid-cols-2 gap-2 bg-black/40 p-2.5 rounded border border-white/5">
            <div className="flex flex-col">
              <span className="text-[9px] text-slate-400 font-bold tracking-wider">LATITUDE</span>
              <span className="text-sm font-bold text-white tracking-wide">
                {hasLat ? `${Math.abs(lat).toFixed(5)}° ${lat >= 0 ? 'N' : 'S'}` : '—'}
              </span>
              <span className="text-[9px] text-slate-500">
                {hasLat ? toDMS(lat, true) : 'Unavailable'}
              </span>
            </div>
            <div className="flex flex-col border-l border-white/10 pl-2.5">
              <span className="text-[9px] text-slate-400 font-bold tracking-wider">LONGITUDE</span>
              <span className="text-sm font-bold text-white tracking-wide">
                {hasLon ? `${Math.abs(lon).toFixed(5)}° ${lon >= 0 ? 'E' : 'W'}` : '—'}
              </span>
              <span className="text-[9px] text-slate-500">
                {hasLon ? toDMS(lon, false) : 'Unavailable'}
              </span>
            </div>
          </div>

          {/* AIS Timestamp Info */}
          {vessel.time_utc && (
            <div className="text-[9px] text-slate-400 flex items-center justify-between border-t border-slate-800 pt-1">
              <span>LAST REPORT (UTC):</span>
              <span className="text-slate-200 font-semibold">{vessel.time_utc}</span>
            </div>
          )}

          {/* Heading & Speed Readout */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full border border-slate-600 bg-slate-950 flex items-center justify-center">
                <span className="absolute top-0 text-[7px] text-slate-400 font-bold">N</span>
                <div
                  className="w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-b-[12px] border-b-tactical-orange transition-transform duration-300"
                  style={{ transform: `rotate(${heading}deg)` }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-400 font-bold">HEADING</span>
                <span className="text-xs font-bold text-slate-100">
                  {String(Math.round(heading)).padStart(3, '0')}° TRUE
                </span>
              </div>
            </div>

            <div className="text-right flex flex-col">
              <span className="text-[9px] text-slate-400 font-bold">SPEED</span>
              <span className="text-sm font-bold text-emerald-400">
                {sog} KN <span className="text-[9px] text-slate-400 font-normal">({(sog * 1.852).toFixed(1)} km/h)</span>
              </span>
            </div>
          </div>
        </div>

        {/* Voyage & Destination */}
        <div className="bg-white rounded-lg border border-tactical-border p-3.5 shadow-sm flex flex-col gap-2.5">
          <div className="text-[10px] text-tactical-dim font-bold uppercase tracking-wider border-b border-gray-100 pb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-3 bg-tactical-orange rounded-sm" />
              VOYAGE & DESTINATION
            </span>
          </div>

          <div className="grid grid-cols-2 gap-y-2 text-[11px]">
            <div className="text-tactical-dim">Destination Port</div>
            <div className={`font-semibold text-right truncate ${vessel.destination ? 'text-tactical-text font-bold' : 'text-gray-400'}`}>
              {destinationLabel}
            </div>

            <div className="text-tactical-dim">Estimated Arrival</div>
            <div className={`font-semibold text-right ${vessel.eta ? 'text-tactical-text' : 'text-gray-400'}`}>
              {etaLabel}
            </div>

            <div className="text-tactical-dim">Draught (Depth)</div>
            <div className={`font-semibold text-right ${draftFt ? 'text-tactical-text' : 'text-gray-400'}`}>
              {draftFt ? `${draftFt} FT` : 'Not reported'}
            </div>

            <div className="text-tactical-dim">Waterway / Area</div>
            <div className="font-semibold text-tactical-text text-right truncate">
              {sectorLabel}
            </div>
          </div>
        </div>

        {/* Vessel Specifications */}
        <div className="bg-white rounded-lg border border-tactical-border p-3.5 shadow-sm flex flex-col gap-2.5">
          <div className="text-[10px] text-tactical-dim font-bold uppercase tracking-wider border-b border-gray-100 pb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-3 bg-tactical-orange rounded-sm" />
              VESSEL DETAILS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-y-2 text-[11px]">
            <div className="text-tactical-dim">MMSI</div>
            <div className="font-semibold text-tactical-text text-right">{vessel.mmsi}</div>

            <div className="text-tactical-dim">IMO Number</div>
            <div className={`font-semibold text-right ${vessel.imo ? 'text-tactical-text' : 'text-gray-400'}`}>
              {imoLabel}
            </div>

            <div className="text-tactical-dim">Radio Call Sign</div>
            <div className={`font-semibold text-right ${vessel.call_sign ? 'text-tactical-text' : 'text-gray-400'}`}>
              {callSignLabel}
            </div>

            <div className="text-tactical-dim">Length × Width</div>
            <div className={`font-semibold text-right ${lengthFt && widthFt ? 'text-tactical-text' : 'text-gray-400'}`}>
              {lengthFt && widthFt ? `${lengthFt.toLocaleString()} ft × ${widthFt} ft` : 'Not reported'}
            </div>

            <div className="text-tactical-dim">Length Overall</div>
            <div className={`font-semibold text-right ${lengthFt ? 'text-tactical-text' : 'text-gray-400'}`}>
              {lengthFt ? `${lengthFt.toLocaleString()} ft` : 'Not reported'}
            </div>

            <div className="text-tactical-dim">Beam (Width)</div>
            <div className={`font-semibold text-right ${widthFt ? 'text-tactical-text' : 'text-gray-400'}`}>
              {widthFt ? `${widthFt} ft` : 'Not reported'}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Action Footer */}
      <div className="p-3 border-t border-tactical-border bg-white flex flex-col gap-2 shrink-0 z-10 shadow-lg">
        <button
          onClick={onSwitchToTopographical}
          className="w-full flex items-center justify-center gap-2 bg-tactical-orange hover:bg-[#e03d07] text-white py-2 px-3 rounded font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-tactical-orange/20 active:scale-95 cursor-pointer"
        >
          <Mountain className="w-3.5 h-3.5" />
          <span>OPEN 3D WATERWAY VIEW</span>
        </button>

        <div className="flex gap-2">
          <button
            onClick={handleCopyTelemetry}
            className="flex-1 flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-tactical-text py-1.5 px-2 rounded text-[10px] font-semibold border border-tactical-border transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'COPIED!' : 'COPY DETAILS'}</span>
          </button>

          {onCenterMap && (
            <button
              onClick={() => onCenterMap(vessel)}
              className="flex-1 flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-tactical-text py-1.5 px-2 rounded text-[10px] font-semibold border border-tactical-border transition-colors cursor-pointer"
            >
              <Navigation className="w-3 h-3" />
              <span>CENTER MAP</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
