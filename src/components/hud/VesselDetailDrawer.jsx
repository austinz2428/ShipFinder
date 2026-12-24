import React, { useRef, useEffect, useState } from 'react';
import L from 'leaflet';
import {
  X, ArrowLeft, Mountain, Navigation, Copy, Check, AlertTriangle, ExternalLink, Camera, Bookmark, BookmarkCheck
} from 'lucide-react';
import { getPingAge, isMooredVessel } from '../../utils/vesselFilters';
import { lookupVerifiedShipPhoto, getExternalPhotoLinks } from '../../utils/vesselPhotos';
import TideSection from './TideSection';
import VoyageTrackSection from './VoyageTrackSection';

function formatCleanTimestamp(raw) {
  if (!raw) return null;
  const str = String(raw).trim();
  const normalized = str
    .replace(' UTC', 'Z')
    .replace(' +0000', '+00:00')
    .replace(/(\.\d{3})\d+(Z|[+-]\d{2}:\d{2})$/, '$1$2');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) {
    return str.length > 26 ? str.slice(0, 19) + ' UTC' : str;
  }
  const localStr = new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(d);
  const utcTime = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  }).format(d);
  return { local: localStr, utc: `${utcTime} UTC` };
}

function formatSignalSource(source, station) {
  const src = String(source || '').trim();
  const st = String(station || '').trim();
  if (!src && !st) return null;
  const prettySource = src.toLowerCase() === 'aishub'
    ? 'AISHub'
    : src.toLowerCase() === 'aisstream'
    ? 'AISStream'
    : src;
  if (st.toLowerCase().startsWith('udp:')) {
    const label = prettySource ? `${prettySource} · UDP` : 'UDP receiver';
    return { label, title: `${src || 'Open Waters'} (${st})` };
  }
  if (prettySource && st && st !== src) {
    return { label: `${prettySource} · ${st}`, title: `${src} / ${st}` };
  }
  return { label: prettySource || st, title: src || st };
}

function AntennaDiagram({ toBow, toStern, toPort, toStarboard }) {
  const totalLen = toBow + toStern;
  const totalWid = toPort + toStarboard;
  if (totalLen <= 0 || totalWid <= 0) return null;
  const xFrac = Math.max(0.08, Math.min(0.92, toPort / totalWid));
  const yFrac = Math.max(0.08, Math.min(0.92, toBow / totalLen));
  const cx = (18 + xFrac * 24).toFixed(1);
  const cy = (6 + yFrac * 44).toFixed(1);
  return (
    <svg viewBox="0 0 60 56" className="w-8 h-8 shrink-0" aria-hidden="true">
      <path
        d="M30 4 C38 11 42 20 42 32 L42 49 Q42 52 38 52 L22 52 Q18 52 18 49 L18 32 C18 20 22 11 30 4 Z"
        fill="rgba(148, 163, 184, 0.28)"
        stroke="#94a3b8"
        strokeWidth="1.2"
      />
      <circle cx={cx} cy={cy} r="3.4" fill="#ff4d15" stroke="#ffffff" strokeWidth="1.2" />
    </svg>
  );
}

export default function VesselDetailDrawer({
  vessel,
  onClose,
  onBackToList,
  onSwitchToTopographical,
  onCenterMap,
  alerts = [],
  isSaved = false,
  onToggleSave,
  trackState = { status: 'idle', data: null },
  embedded = false,
}) {
  const drawerRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [photoState, setPhotoState] = useState({ status: 'idle', data: null });

  // Fetch verified real vessel photo (Wikimedia Commons / Wikipedia, never generic stock photos)
  useEffect(() => {
    if (!vessel?.name) {
      setPhotoState({ status: 'none', data: null });
      return;
    }
    const controller = new AbortController();
    setPhotoState({ status: 'loading', data: null });
    lookupVerifiedShipPhoto(vessel, controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) {
          setPhotoState({ status: res ? 'ready' : 'none', data: res });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setPhotoState({ status: 'none', data: null });
        }
      });
    return () => controller.abort();
  }, [vessel?.mmsi, vessel?.imo, vessel?.name]);

  // Isolate scroll and click events from underlying map when floating
  useEffect(() => {
    if (embedded) return;
    const el = drawerRef.current;
    if (!el) return;

    if (L && L.DomEvent) {
      L.DomEvent.disableScrollPropagation(el);
      L.DomEvent.disableClickPropagation(el);
    }
  }, [embedded]);

  if (!vessel) return null;

  // Safe data accessors (avoid inventing dimensions or voyage values when unreported)
  const hasLat = typeof vessel.lat === 'number' && Number.isFinite(vessel.lat);
  const hasLon = typeof vessel.lon === 'number' && Number.isFinite(vessel.lon);
  const lat = hasLat ? vessel.lat : 0;
  const lon = hasLon ? vessel.lon : 0;
  const sog = typeof vessel.sog === 'number' ? vessel.sog : 0;
  const hasCog = typeof vessel.cog === 'number' && Number.isFinite(vessel.cog) && vessel.cog >= 0 && vessel.cog < 360;
  const hasHeading = typeof vessel.heading === 'number' && Number.isFinite(vessel.heading) && vessel.heading !== 511 && vessel.heading >= 0 && vessel.heading < 360;
  const heading = hasHeading ? vessel.heading : (hasCog ? vessel.cog : 0);
  const cogDiff = hasHeading && hasCog
    ? Math.abs(((vessel.heading - vessel.cog + 540) % 360) - 180)
    : 0;

  const lengthFt = typeof vessel.length === 'number' && vessel.length > 0 ? Math.round(vessel.length * 3.28084) : null;
  const widthFt = typeof vessel.width === 'number' && vessel.width > 0 ? Math.round(vessel.width * 3.28084) : null;
  const draftFt = typeof vessel.draft === 'number' && vessel.draft > 0 ? (vessel.draft * 3.28084).toFixed(1) : null;

  const toBow = vessel.to_bow ?? vessel.dim_a;
  const toStern = vessel.to_stern ?? vessel.dim_b;
  const toPort = vessel.to_port ?? vessel.dim_c;
  const toStarboard = vessel.to_starboard ?? vessel.dim_d;
  const hasAntennaOffsets = [toBow, toStern, toPort, toStarboard].every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0)
    && (toBow + toStern > 0)
    && (toPort + toStarboard > 0);
  const sternOffsetFt = hasAntennaOffsets ? Math.round(toStern * 3.28084) : null;
  const portOffsetFt = hasAntennaOffsets ? Math.round(toPort * 3.28084) : null;

  const isMoored = isMooredVessel(vessel);
  const statusText = vessel.nav_status || (isMoored ? 'Moored / At anchor' : 'Underway');
  const pingInfo = getPingAge(vessel);

  const destinationLabel = vessel.destination || 'Not reported';
  const etaLabel = vessel.eta || 'Not reported';
  const sectorLabel = vessel.lake || vessel.strait || 'Open Water';
  const imoLabel = vessel.imo || 'Not reported';
  const callSignLabel = vessel.call_sign || 'Not reported';
  const flagLabel = vessel.flag || 'Unknown';
  const flagCode = vessel.flag_code ? String(vessel.flag_code).toUpperCase() : null;
  const flagBadge = flagCode || flagLabel;
  const flagFull = flagCode && flagLabel !== flagCode ? `${flagLabel} (${flagCode})` : flagLabel;
  const cleanTs = formatCleanTimestamp(vessel.time_utc);
  const signalSource = formatSignalSource(vessel.source, vessel.station);
  const externalPhotoLinks = getExternalPhotoLinks(vessel);

  const handleCopyTelemetry = () => {
    const dimText = lengthFt && widthFt ? `${lengthFt.toLocaleString()} ft × ${widthFt} ft` : 'Not reported';
    const cogText = hasCog ? `${vessel.cog.toFixed(1)}°T` : 'Unavailable';
    const text = `Vessel: ${vessel.name || 'VESSEL'}\nType: ${vessel.type || 'Commercial Vessel'}\nFlag: ${flagFull}\nMMSI: ${vessel.mmsi}\nIMO: ${imoLabel}\nDimensions: ${dimText}\nDraught: ${draftFt ? `${draftFt} ft` : 'Not reported'}\nPosition: ${hasLat ? `${lat.toFixed(5)}, ${lon.toFixed(5)}` : 'Unavailable'}\nSpeed: ${sog} kn\nHeading: ${Math.round(heading)}°T\nCourse (COG): ${cogText}\nDestination: ${destinationLabel}\nStatus: ${statusText}\nLast Ping: ${pingInfo.label}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerClass = embedded
    ? 'w-full flex-1 min-h-0 bg-[#f8f9fa] flex flex-col font-mono text-xs overflow-hidden select-none'
    : 'fixed sm:absolute inset-x-0 bottom-0 top-auto sm:inset-y-0 sm:right-0 sm:left-auto w-full sm:w-[400px] max-h-[75vh] sm:max-h-full sm:max-w-[95vw] bg-[#f8f9fa] border-t sm:border-t-0 sm:border-l border-tactical-border rounded-t-2xl sm:rounded-none shadow-2xl flex flex-col font-mono text-xs z-50 overflow-hidden select-none';

  return (
    <div
      ref={drawerRef}
      onWheel={(e) => { if (!embedded) e.stopPropagation(); }}
      onClick={(e) => { if (!embedded) e.stopPropagation(); }}
      onMouseDown={(e) => { if (!embedded) e.stopPropagation(); }}
      className={containerClass}
    >
      {/* Mobile Top Drag Handle (standalone floating sheet only) */}
      {!embedded && (
        <div className="sm:hidden w-full flex justify-center pt-2 pb-0.5 bg-white cursor-pointer" onClick={onClose}>
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>
      )}

      {/* 1. Header */}
      <div className="px-3 py-2.5 border-b border-tactical-border flex items-center justify-between gap-2 bg-white shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          {onBackToList ? (
            <button
              onClick={onBackToList}
              className="flex items-center gap-1 px-1.5 py-0.5 -ml-1 rounded text-[11px] font-semibold text-tactical-text hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
              title="Back to Fleet Directory"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-tactical-orange" />
              <span>Fleet</span>
            </button>
          ) : (
            <span className="w-2.5 h-2.5 rounded-full bg-tactical-orange animate-ping-slow flex-shrink-0" />
          )}
          <span className="h-3.5 w-px bg-gray-200 shrink-0" />
          <span className="text-[10px] font-semibold text-tactical-muted truncate">
            MMSI {vessel.mmsi}
          </span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close ship details"
            className="p-1 rounded hover:bg-gray-200 text-tactical-muted hover:text-tactical-text transition-colors flex-shrink-0 cursor-pointer"
            title={embedded ? 'Collapse Sidebar' : 'Close'}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 2. Scrollable Content */}
      <div
        className="flex-1 min-h-0 overflow-y-auto p-3.5 flex flex-col gap-3 overscroll-contain"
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
            <div className={`p-3 rounded-lg border flex items-start gap-2.5 shadow-xs shrink-0 ${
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
        <div className="bg-white p-3 rounded-lg border border-tactical-border shadow-sm flex items-center justify-between gap-2 shrink-0">
          <div className="flex flex-col gap-0.5 min-w-0 truncate">
            <h2 className="text-base font-bold text-tactical-text tracking-wide truncate">
              {vessel.name || 'Vessel'}
            </h2>
            <div className="flex items-center gap-1.5 text-[10px] text-tactical-muted truncate">
              <span className="font-semibold text-tactical-text">{vessel.type || 'Commercial Vessel'}</span>
              <span>·</span>
              <span>{sectorLabel}</span>
            </div>
          </div>
          <span
            title={flagFull}
            className="text-[10px] font-bold px-2 py-0.5 rounded bg-tactical-orangeSoft border border-tactical-orangeBorder text-tactical-orange flex-shrink-0"
          >
            {flagBadge}
          </span>
        </div>

        {/* Verified Vessel Photo */}
        <div className="bg-white rounded-lg border border-tactical-border shadow-sm overflow-hidden shrink-0">
          {photoState.status === 'loading' && (
            <div className="h-40 bg-gray-100 animate-pulse flex items-center justify-center text-[11px] text-tactical-dim gap-1.5">
              <Camera className="w-3.5 h-3.5" />
              <span>Looking up ship photo...</span>
            </div>
          )}
          {photoState.status === 'ready' && photoState.data?.photoUrl && (
            <div className="relative">
              <img
                src={photoState.data.photoUrl}
                alt={vessel.name || 'Vessel photo'}
                className="w-full h-44 object-cover object-center bg-gray-100 block"
                loading="lazy"
                onError={() => setPhotoState({ status: 'none', data: null })}
              />
              <a
                href={photoState.data.pageUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-1.5 right-1.5 bg-black/65 hover:bg-black/85 text-white text-[10px] px-2 py-0.5 rounded flex items-center gap-1 transition-colors"
              >
                <span>{photoState.data.source}</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          )}
          {photoState.status === 'none' && (
            <div className="px-3 py-2 flex items-center justify-between gap-2 text-[10px]">
              <span className="text-tactical-dim flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 shrink-0" />
                <span>No Wikimedia photo found</span>
              </span>
              {externalPhotoLinks.length > 0 && (
                <div className="flex items-center gap-2 shrink-0">
                  {externalPhotoLinks.map((lnk) => (
                    <a
                      key={lnk.label}
                      href={lnk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-tactical-orange hover:underline font-medium flex items-center gap-0.5"
                    >
                      <span>{lnk.label}</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Current Status & Position */}
        <div className="bg-white rounded-lg border border-tactical-border p-3.5 shadow-sm flex flex-col gap-2.5 shrink-0">
          <div className="text-[10px] text-tactical-dim font-bold tracking-wide border-b border-gray-100 pb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-3 bg-tactical-orange rounded-sm" />
              Current Status
            </span>
            <span className={`text-[10px] font-semibold ${pingInfo.isRecent ? 'text-emerald-600' : 'text-amber-600'}`}>
              {pingInfo.isRecent ? '●' : '○'} {pingInfo.label}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-y-2 text-[11px]">
            <div className="text-tactical-dim">Status</div>
            <div className={`font-semibold text-right truncate ${isMoored ? 'text-amber-700' : 'text-emerald-700'}`}>
              {statusText}
            </div>

            <div className="text-tactical-dim">Speed</div>
            <div className="font-semibold text-tactical-text text-right">
              {sog} kn <span className="text-tactical-dim font-normal">({(sog * 1.852).toFixed(1)} km/h)</span>
            </div>

            <div className="text-tactical-dim">Heading</div>
            <div className="font-semibold text-tactical-text text-right">
              {hasHeading ? `${Math.round(heading)}° true` : `${Math.round(heading)}° (COG)`}
            </div>

            {hasCog && (
              <>
                <div className="text-tactical-dim">Course (COG)</div>
                <div className="font-semibold text-tactical-text text-right">
                  {vessel.cog.toFixed(1)}° true
                  {cogDiff >= 8 && !isMoored && sog >= 2.0 && (
                    <span className="ml-1 text-[9px] text-amber-700 font-medium">
                      (drift)
                    </span>
                  )}
                </div>
              </>
            )}

            <div className="text-tactical-dim">Location</div>
            <div className={`font-semibold text-right ${hasLat && hasLon ? 'text-tactical-text' : 'text-gray-400'}`}>
              {hasLat && hasLon ? `${lat.toFixed(4)}°, ${lon.toFixed(4)}°` : 'Unavailable'}
            </div>

            {cleanTs && (
              <>
                <div className="text-tactical-dim">Last report</div>
                <div className="font-semibold text-tactical-text text-right truncate" title={typeof cleanTs === 'object' ? `${cleanTs.local} · ${cleanTs.utc}` : cleanTs}>
                  {typeof cleanTs === 'object' ? cleanTs.local : cleanTs}
                </div>
              </>
            )}

            {signalSource && (
              <>
                <div className="text-tactical-dim">Signal source</div>
                <div className="font-semibold text-tactical-muted text-right truncate" title={signalSource.title}>
                  {signalSource.label}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Real 24-Hour Voyage Track & Speed History */}
        <VoyageTrackSection trackState={trackState} />

        {/* Voyage & Destination */}
        <div className="bg-white rounded-lg border border-tactical-border p-3.5 shadow-sm flex flex-col gap-2.5 shrink-0">
          <div className="text-[10px] text-tactical-dim font-bold tracking-wide border-b border-gray-100 pb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-3 bg-tactical-orange rounded-sm" />
              Voyage &amp; Destination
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
              {draftFt ? `${draftFt} ft` : 'Not reported'}
            </div>

            <div className="text-tactical-dim">Waterway / Area</div>
            <div className="font-semibold text-tactical-text text-right truncate">
              {sectorLabel}
            </div>
          </div>
        </div>

        {/* Nearest Tide Station (Open Waters Slackwater) */}
        <TideSection vessel={vessel} />

        {/* Vessel Specifications (Deduplicated) */}
        <div className="bg-white rounded-lg border border-tactical-border p-3.5 shadow-sm flex flex-col gap-2.5 shrink-0">
          <div className="text-[10px] text-tactical-dim font-bold tracking-wide border-b border-gray-100 pb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-3 bg-tactical-orange rounded-sm" />
              Vessel Details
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

            <div className="text-tactical-dim">Flag / Registry</div>
            <div className="font-semibold text-tactical-text text-right truncate">
              {flagFull}
            </div>

            <div className="text-tactical-dim">Dimensions</div>
            <div className={`font-semibold text-right ${lengthFt && widthFt ? 'text-tactical-text' : 'text-gray-400'}`}>
              {lengthFt && widthFt ? `${lengthFt.toLocaleString()} × ${widthFt} ft` : 'Not reported'}
            </div>
          </div>

          {hasAntennaOffsets && (
            <div className="mt-0.5 pt-2 border-t border-gray-100 flex items-center justify-between gap-2 text-[10px]">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-tactical-dim font-semibold">AIS antenna / bridge</span>
                <span className="text-tactical-text">
                  {sternOffsetFt} ft from stern · {portOffsetFt} ft from port
                </span>
                <span className="text-[9px] text-tactical-muted">
                  Bow {toBow}m · Stern {toStern}m · Port {toPort}m · Stbd {toStarboard}m
                </span>
              </div>
              <AntennaDiagram
                toBow={toBow}
                toStern={toStern}
                toPort={toPort}
                toStarboard={toStarboard}
              />
            </div>
          )}
        </div>
      </div>

      {/* 3. Action Footer */}
      <div className="p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-tactical-border bg-white flex flex-col gap-2 shrink-0 z-10 shadow-lg">
        <button
          onClick={onSwitchToTopographical}
          className="w-full flex items-center justify-center gap-2 bg-tactical-orange hover:bg-[#e03d07] text-white py-2 px-3 rounded font-bold text-xs tracking-wide transition-all shadow-md shadow-tactical-orange/20 active:scale-95 cursor-pointer"
        >
          <Mountain className="w-3.5 h-3.5" />
          <span>Open 3D Waterway View</span>
        </button>

        <div className="flex gap-2">
          {onToggleSave && (
            <button
              onClick={() => onToggleSave(vessel)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded text-[10px] font-semibold border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-tactical-orangeSoft text-tactical-orange border-tactical-orangeBorder hover:bg-orange-100'
                  : 'bg-gray-100 hover:bg-gray-200 text-tactical-text border-tactical-border'
              }`}
            >
              {isSaved ? <BookmarkCheck className="w-3 h-3" /> : <Bookmark className="w-3 h-3" />}
              <span>{isSaved ? 'In Fleet' : 'Add to Fleet'}</span>
            </button>
          )}

          <button
            onClick={handleCopyTelemetry}
            className="flex-1 flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-tactical-text py-1.5 px-2 rounded text-[10px] font-semibold border border-tactical-border transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>

          {onCenterMap && (
            <button
              onClick={() => onCenterMap(vessel)}
              className="flex-1 flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-tactical-text py-1.5 px-2 rounded text-[10px] font-semibold border border-tactical-border transition-colors cursor-pointer"
            >
              <Navigation className="w-3 h-3" />
              <span>Center</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
