import React, { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'maplibre-gl/dist/maplibre-gl.css';
import { setWorkerUrl } from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import maplibreGL from '@maplibre/maplibre-gl-leaflet';

setWorkerUrl(maplibreWorkerUrl);
import { Bookmark, BookmarkCheck, X, Layers, AlertTriangle, CheckCircle2, Compass } from 'lucide-react';
import { aisClient } from '../../services/aisClient';
import { getPingAge, getVesselTimestampMs, isMooredVessel, isRecentVessel } from '../../utils/vesselFilters';
import {
  SEAMARK_CLICK_LAYERS,
  SEAMARK_POINT_LAYERS,
  describeSeamarkFeature,
  formatDepthUnit,
  computeDraftCheck,
  computeBearingAndDistance,
} from '../../utils/seamarkInfo';
import {
  SEAMAP_STYLE_URL,
  CHART_LAYER_GROUPS,
  CHART_KEY_ITEMS,
  DEFAULT_CHART_LAYER_VISIBILITY,
  getSeamapStyle,
  getCachedSeamapStyleSync,
  applyChartLayerVisibility,
  applyChartDepthUnits,
} from '../../utils/seamapStyle';

const MAP_STYLES = {
  seamap: {
    name: 'Open Waters Seamap (Nautical Chart)',
    label: 'Seamap',
    type: 'maplibre',
    styleUrl: 'https://tiles.openwaters.io/seamap/style.json',
    attribution: '© Open Waters: Seamap · © OpenStreetMap contributors'
  },
  nautical: {
    name: 'OpenStreetMap (Live US & Globe)',
    label: 'Map',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© OpenStreetMap contributors'
  },
  satellite: {
    name: 'Satellite World Imagery',
    label: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '© Esri © USGS, NOAA'
  },
  ocean: {
    name: 'Nautical World Ocean',
    label: 'Ocean',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: '© Esri © GEBCO, NOAA'
  },
  topo: {
    name: 'World Topographic',
    label: 'Terrain',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: '© Esri © National Geographic'
  }
};

function createBaseLayer(styleKey, isDark = false) {
  const cfg = MAP_STYLES[styleKey] || MAP_STYLES.seamap;
  if (cfg.type === 'maplibre') {
    const cached = getCachedSeamapStyleSync(isDark);
    return maplibreGL({
      style: cached || cfg.styleUrl || SEAMAP_STYLE_URL,
      interactive: false,
      attributionControl: false,
      updateInterval: 0,
      padding: 0.1
    });
  }
  return L.tileLayer(cfg.url, {
    maxZoom: 19,
    subdomains: 'abcd'
  });
}

function computeScaleBar(map) {
  if (!map) return null;
  const center = map.getCenter();
  const size = map.getSize();
  const y = size.y / 2;
  const pxSpan = 100;
  const p1 = map.containerPointToLatLng([size.x / 2 - pxSpan / 2, y]);
  const p2 = map.containerPointToLatLng([size.x / 2 + pxSpan / 2, y]);
  const meters100 = p1.distanceTo(p2);
  if (!Number.isFinite(meters100) || meters100 <= 0) return null;

  const nm100 = meters100 / 1852;
  const niceNm = [0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]
    .find((v) => v >= nm100 * 0.55) || Math.round(nm100);
  const barPx = Math.max(46, Math.min(120, Math.round((niceNm / nm100) * pxSpan)));
  const kmVal = niceNm * 1.852;
  const nmLabel = niceNm < 1 ? `${niceNm} nm` : `${niceNm} nm`;
  const kmLabel = kmVal < 1 ? `${Math.round(kmVal * 1000)} m` : `${kmVal >= 10 ? Math.round(kmVal) : kmVal.toFixed(1)} km`;
  return { barPx, nmLabel, kmLabel, lat: center.lat, lon: center.lng };
}

const SHIP_COLORS = {
  cargo: '#eab308',      // Amber Yellow (Cargo / Bulk / Laker)
  tanker: '#f97316',     // Orange (Tanker)
  passenger: '#6366f1',  // Indigo (Passenger / Ferry / Cruise)
  pleasure: '#d946ef',   // Magenta / Pink (Pleasure Craft / Yachts)
  sailboat: '#14b8a6',   // Teal (Sailboat / Catamaran)
  tug: '#0284c7',        // Blue / Cyan (Tug / Pilot / Special)
  fishing: '#16a34a',    // Green (Fishing)
  military: '#ef4444',   // Tactical Red (Military / Navy / Coast Guard)
  other: '#94a3b8'       // Slate Gray (Other / Unclassified)
};

function getShipColor(type, vessel = null) {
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
  ) return SHIP_COLORS.military;
  if (t.includes('tanker') || t.includes('crude') || t.includes('oil') || t.includes('chemical') || t.includes('lng') || t.includes('lpg')) return SHIP_COLORS.tanker;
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
  ) return SHIP_COLORS.sailboat;
  if (t.includes('passenger') || t.includes('ferry') || t.includes('cruise') || combined.includes('liner') || combined.includes('ro-pax')) return SHIP_COLORS.passenger;
  if (t.includes('pleasure') || t.includes('yacht')) return SHIP_COLORS.pleasure;
  if (t.includes('tug') || t.includes('tow') || t.includes('pilot') || t.includes('dredger') || t.includes('special') || t.includes('supply') || t.includes('barge')) return SHIP_COLORS.tug;
  if (t.includes('fish') || t.includes('trawler')) return SHIP_COLORS.fishing;
  if (t.includes('cargo') || t.includes('carrier') || t.includes('container') || t.includes('freighter') || t.includes('bulk')) return SHIP_COLORS.cargo;
  return SHIP_COLORS.other;
}

function formatLocationPingMessage(v) {
  if (!v) return { title: 'Location: Just now', subtitle: 'Live AIS signal', dot: '🟢', isRecent: true };
  const ts = getVesselTimestampMs(v);
  if (!ts) return { title: 'Location: Saved position', subtitle: 'AIS position record', dot: '⚪', isRecent: false };

  const now = Date.now();
  const diffSec = Math.max(0, Math.floor((now - ts) / 1000));
  const sog = v.sog || 0;
  const status = v.nav_status || (sog >= 0.5 ? `${sog} KN` : 'Moored');

  if (diffSec < 45) {
    return {
      title: `Location: Just now (${diffSec}s ago)`,
      subtitle: `${status} · Real-time GPS`,
      dot: '🟢',
      isRecent: true
    };
  }
  if (diffSec < 90) {
    return {
      title: `Location: 1 minute ago`,
      subtitle: `${status} · Live AIS transponder`,
      dot: '🟢',
      isRecent: true
    };
  }
  if (diffSec < 3600) {
    const mins = Math.floor(diffSec / 60);
    return {
      title: `Location: ${mins} minute${mins === 1 ? '' : 's'} ago`,
      subtitle: `${status} · Real AIS ping`,
      dot: mins <= 15 ? '🟢' : '🟡',
      isRecent: mins <= 15
    };
  }
  if (diffSec < 7200) {
    return {
      title: `Location: 1 hour ago`,
      subtitle: `${status} · Stored AIS ping`,
      dot: '⚪',
      isRecent: false
    };
  }
  if (diffSec < 86400) {
    const hrs = Math.floor(diffSec / 3600);
    return {
      title: `Location: ${hrs} hours ago`,
      subtitle: `${status} · Transponder fix`,
      dot: '⚪',
      isRecent: false
    };
  }
  const days = Math.floor(diffSec / 86400);
  return {
    title: `Location: ${days} day${days === 1 ? '' : 's'} ago`,
    subtitle: `${status} · Historical fix`,
    dot: '⚪',
    isRecent: false
  };
}

export default function GlobalMapView({
  vessels = [],
  selectedVessel,
  selectedTrackSegments = null,
  onSelectVessel,
  onSwitchToTopographical,
  onOpenDrawer,
  drawerOpen = false,
  layers = { tracks: true, anchorage: true },
  alerts = [],
  isSavedVessel = false,
  onToggleSaveVessel
}) {
  const mapContainerRef = useRef(null);
  const canvasRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const activeStyleRef = useRef('seamap');
  const renderCanvasRef = useRef(null);

  // Keep references to prevent stale closures in event listeners
  const vesselsRef = useRef(vessels);
  const selectedVesselRef = useRef(selectedVessel);
  const selectedTrackSegmentsRef = useRef(selectedTrackSegments);
  const onSelectVesselRef = useRef(onSelectVessel);
  const alertsRef = useRef(alerts);
  const layersRef = useRef(layers);

  useEffect(() => { vesselsRef.current = vessels; }, [vessels]);
  useEffect(() => { selectedVesselRef.current = selectedVessel; }, [selectedVessel]);
  useEffect(() => { selectedTrackSegmentsRef.current = selectedTrackSegments; }, [selectedTrackSegments]);
  useEffect(() => { onSelectVesselRef.current = onSelectVessel; }, [onSelectVessel]);
  useEffect(() => { alertsRef.current = alerts; }, [alerts]);
  useEffect(() => { layersRef.current = layers; }, [layers]);

  const [mapStyleKey, setMapStyleKey] = useState('seamap');
  const [hoveredVessel, setHoveredVessel] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [selectedSeamark, setSelectedSeamark] = useState(null);
  const [seamarkScreenPos, setSeamarkScreenPos] = useState({ x: 0, y: 0 });
  const selectedSeamarkRef = useRef(null);
  const [depthUnit, setDepthUnit] = useState('ft');
  const depthUnitRef = useRef(depthUnit);
  const [chartMenuOpen, setChartMenuOpen] = useState(false);
  const [chartMenuTab, setChartMenuTab] = useState('layers'); // 'layers' | 'key'
  const [chartLayers, setChartLayers] = useState(DEFAULT_CHART_LAYER_VISIBILITY);
  const chartLayersRef = useRef(chartLayers);
  const [cursorCoords, setCursorCoords] = useState(null);
  const [scaleInfo, setScaleInfo] = useState(null);
  const chartMenuRef = useRef(null);
  const appliedDarkRef = useRef(null);
  const [filterType, setFilterType] = useState('ALL');
  const [liveOnly, setLiveOnly] = useState(false);
  const filterTypeRef = useRef(filterType);
  const liveOnlyRef = useRef(liveOnly);

  useEffect(() => { filterTypeRef.current = filterType; }, [filterType]);
  useEffect(() => { liveOnlyRef.current = liveOnly; }, [liveOnly]);
  useEffect(() => { selectedSeamarkRef.current = selectedSeamark; }, [selectedSeamark]);
  useEffect(() => { chartLayersRef.current = chartLayers; }, [chartLayers]);
  useEffect(() => { depthUnitRef.current = depthUnit; }, [depthUnit]);

  // Close Chart Layers popover on outside click
  useEffect(() => {
    if (!chartMenuOpen) return;
    const handleOutside = (e) => {
      if (chartMenuRef.current && !chartMenuRef.current.contains(e.target)) {
        setChartMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [chartMenuOpen]);

  const vesselPassesFilter = useCallback((v, nowMs = Date.now(), fType = filterTypeRef.current, onlyLive = liveOnlyRef.current) => {
    if (!v) return false;
    if (onlyLive && !isRecentVessel(v, 3600000, nowMs)) return false;
    if (fType !== 'ALL') {
      const c = getShipColor(v.type, v);
      if (fType === 'CARGO' && c !== SHIP_COLORS.cargo) return false;
      if (fType === 'TANKER' && c !== SHIP_COLORS.tanker) return false;
      if (fType === 'PASSENGER' && c !== SHIP_COLORS.passenger) return false;
      if (fType === 'PLEASURE' && c !== SHIP_COLORS.pleasure) return false;
      if (fType === 'SAIL' && c !== SHIP_COLORS.sailboat) return false;
      if (fType === 'TUG' && c !== SHIP_COLORS.tug) return false;
      if (fType === 'FISHING' && c !== SHIP_COLORS.fishing) return false;
      if (fType === 'MILITARY' && c !== SHIP_COLORS.military) return false;
      if (fType === 'OTHER' && c !== SHIP_COLORS.other) return false;
    }
    return true;
  }, []);

  // Render Canvas Vessels Overlay (draws older vessels dimmed underneath, live ships bright on top)
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const map = mapInstanceRef.current;
    if (!canvas || !map) return;

    const ctx = canvas.getContext('2d');
    const bounds = map.getBounds();
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const zoom = map.getZoom();
    const scaleFactor = Math.max(0.65, Math.min(1.5, zoom / 5));
    const currentVessels = vesselsRef.current || [];
    const currentSelected = selectedVesselRef.current;
    const nowMs = Date.now();

    const visibleItems = [];
    for (const v of currentVessels) {
      if (!vesselPassesFilter(v, nowMs, filterType, liveOnly)) continue;
      if (!bounds.contains([v.lat, v.lon])) continue;
      const point = map.latLngToContainerPoint([v.lat, v.lon]);
      if (point.x < -30 || point.x > width + 30 || point.y < -30 || point.y > height + 30) continue;
      const ts = getVesselTimestampMs(v) || 0;
      const ageMs = ts ? Math.max(0, nowMs - ts) : Number.MAX_SAFE_INTEGER;
      const isSelected = Boolean(currentSelected && currentSelected.mmsi === v.mmsi);
      visibleItems.push({ v, point, ageMs, isSelected });
    }

    // Draw older ships first, active live (<1h) ships on top, and selected ship last
    visibleItems.sort((a, b) => {
      if (a.isSelected !== b.isSelected) return a.isSelected ? 1 : -1;
      return b.ageMs - a.ageMs;
    });

    visibleItems.forEach(({ v, point, ageMs, isSelected }) => {
      const color = getShipColor(v.type, v);
      const isMoored = isMooredVessel(v);
      const heading = (v.heading || v.cog || 0);
      const markerAlpha = isSelected
        ? 1.0
        : ageMs <= 3600000
        ? 1.0
        : isMoored
        ? (ageMs <= 21600000 ? 0.72 : 0.5)
        : 0.34;

      ctx.save();
      ctx.globalAlpha = markerAlpha;

      if (isMoored) {
        // Moored / At Anchor Circle
        ctx.beginPath();
        ctx.arc(point.x, point.y, 4.2 * scaleFactor, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.0;
        ctx.stroke();
      } else {
        // Moving Directional Chevron
        ctx.save();
        ctx.translate(point.x, point.y);
        ctx.rotate((heading * Math.PI) / 180);

        const w = 5.8 * scaleFactor;
        const len = 9.5 * scaleFactor;

        ctx.beginPath();
        ctx.moveTo(0, -len);
        ctx.lineTo(w, len * 0.75);
        ctx.lineTo(0, len * 0.35);
        ctx.lineTo(-w, len * 0.75);
        ctx.closePath();

        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.restore();
      }
      ctx.restore();

      // If Selected: Draw real 24h multi-segment voyage track (breaking cleanly across signal gaps) or fallback track
      if (isSelected) {
        if (layersRef.current?.tracks !== false) {
          const liveSegments = selectedTrackSegmentsRef.current;
          const segmentsToDraw = Array.isArray(liveSegments) && liveSegments.length > 0
            ? liveSegments
            : (Array.isArray(v.track) && v.track.length > 1 ? [v.track] : []);

          if (segmentsToDraw.length > 0) {
            ctx.save();
            // Subtle outer glow for readability on dark & detailed nautical charts
            const drawPaths = () => {
              segmentsToDraw.forEach((seg, sIdx) => {
                if (!Array.isArray(seg) || seg.length < 1) return;
                if (seg.length === 1 && sIdx < segmentsToDraw.length - 1) return;
                ctx.beginPath();
                seg.forEach((pt, idx) => {
                  if (Array.isArray(pt) && pt.length >= 2) {
                    const tpt = map.latLngToContainerPoint([pt[0], pt[1]]);
                    if (idx === 0) ctx.moveTo(tpt.x, tpt.y);
                    else ctx.lineTo(tpt.x, tpt.y);
                  }
                });
                if (sIdx === segmentsToDraw.length - 1) {
                  const lastPt = seg[seg.length - 1];
                  if (Array.isArray(lastPt) && lastPt.length >= 2) {
                    const dLat = Math.abs(lastPt[0] - v.lat);
                    const dLon = Math.abs(lastPt[1] - v.lon);
                    if (dLat < 0.25 && dLon < 0.35) {
                      ctx.lineTo(point.x, point.y);
                    }
                  }
                }
                ctx.stroke();
              });
            };

            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
            ctx.lineWidth = 4.0;
            ctx.setLineDash([]);
            drawPaths();

            ctx.strokeStyle = '#ff4d15';
            ctx.lineWidth = 2.2;
            ctx.setLineDash([6, 4]);
            drawPaths();

            // Mark 24h track start point with a crisp hollow circle
            const firstSeg = segmentsToDraw[0];
            if (Array.isArray(firstSeg) && firstSeg.length > 0 && Array.isArray(firstSeg[0])) {
              const spt = map.latLngToContainerPoint([firstSeg[0][0], firstSeg[0][1]]);
              ctx.setLineDash([]);
              ctx.beginPath();
              ctx.arc(spt.x, spt.y, 4, 0, Math.PI * 2);
              ctx.fillStyle = '#ffffff';
              ctx.fill();
              ctx.strokeStyle = '#ff4d15';
              ctx.lineWidth = 2;
              ctx.stroke();
            }
            ctx.restore();
          }
        }

        const boxSize = 14 * scaleFactor;

        // Red/Orange Corner Reticle Brackets [ ]
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.0;

        // Top-Left Corner
        ctx.beginPath();
        ctx.moveTo(point.x - boxSize, point.y - boxSize + 6);
        ctx.lineTo(point.x - boxSize, point.y - boxSize);
        ctx.lineTo(point.x - boxSize + 6, point.y - boxSize);
        ctx.stroke();

        // Top-Right Corner
        ctx.beginPath();
        ctx.moveTo(point.x + boxSize - 6, point.y - boxSize);
        ctx.lineTo(point.x + boxSize, point.y - boxSize);
        ctx.lineTo(point.x + boxSize, point.y - boxSize + 6);
        ctx.stroke();

        // Bottom-Left Corner
        ctx.beginPath();
        ctx.moveTo(point.x - boxSize, point.y + boxSize - 6);
        ctx.lineTo(point.x - boxSize, point.y + boxSize);
        ctx.lineTo(point.x - boxSize + 6, point.y + boxSize);
        ctx.stroke();

        // Bottom-Right Corner
        ctx.beginPath();
        ctx.moveTo(point.x + boxSize - 6, point.y + boxSize);
        ctx.lineTo(point.x + boxSize, point.y + boxSize);
        ctx.lineTo(point.x + boxSize, point.y + boxSize - 6);
        ctx.stroke();

        // Check if this vessel has an active maritime alert
        const activeAlert = (alertsRef.current || []).find(
          (a) => a.mmsi === v.mmsi || (a.mmsi && String(a.mmsi) === String(v.mmsi)) || a.vessel === v.name
        );

        // Speech Bubble Callout directly ABOVE the vessel marker
        const pingMsg = formatLocationPingMessage(v);
        const nameText = v.name || 'VESSEL';
        let line1 = `${pingMsg.dot} ${pingMsg.title}`;
        let line2 = `${nameText} · ${pingMsg.subtitle}`;
        let borderColor = pingMsg.isRecent ? '#10b981' : '#f59e0b';
        let line1Color = pingMsg.isRecent ? '#34d399' : '#fbbf24';

        if (activeAlert) {
          line1 = `🚨 ${activeAlert.level} · ${activeAlert.title}`;
          line2 = `${nameText} · ${activeAlert.details}`;
          borderColor = activeAlert.level === 'CRIT' ? '#ef4444' : '#f59e0b';
          line1Color = activeAlert.level === 'CRIT' ? '#f87171' : '#fbbf24';
        }

        ctx.font = '700 11px Geist, ui-sans-serif, system-ui, sans-serif';
        const w1 = ctx.measureText(line1).width;
        ctx.font = '500 10px Geist, ui-sans-serif, system-ui, sans-serif';
        const w2 = ctx.measureText(line2).width;

        const padX = 12;
        const boxW = Math.max(w1, w2) + padX * 2;
        const boxH = 40;
        const arrowH = 8;

        // Horizontally center directly above the vessel point.x
        let boxX = Math.round(point.x - boxW / 2);
        boxX = Math.max(8, Math.min(width - boxW - 8, boxX));

        // Place directly ABOVE the reticle and ship marker
        let boxY = Math.round(point.y - boxSize - boxH - arrowH - 4);
        let arrowPointsDown = true;

        // If too close to top edge of viewport, flip below
        if (boxY < 12) {
          boxY = Math.round(point.y + boxSize + arrowH + 4);
          arrowPointsDown = false;
        }

        // Draw Callout Box with soft shadow
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 3;

        ctx.fillStyle = '#0f172a'; // Deep Navy Slate
        ctx.beginPath();
        const r = 6;
        ctx.moveTo(boxX + r, boxY);
        ctx.lineTo(boxX + boxW - r, boxY);
        ctx.quadraticCurveTo(boxX + boxW, boxY, boxX + boxW, boxY + r);
        ctx.lineTo(boxX + boxW, boxY + boxH - r);
        ctx.quadraticCurveTo(boxX + boxW, boxY + boxH, boxX + boxW - r, boxY + boxH);
        ctx.lineTo(boxX + r, boxY + boxH);
        ctx.quadraticCurveTo(boxX, boxY + boxH, boxX, boxY + boxH - r);
        ctx.lineTo(boxX, boxY + r);
        ctx.quadraticCurveTo(boxX, boxY, boxX + r, boxY);
        ctx.closePath();
        ctx.fill();

        // Speech bubble triangular pointer pointing directly at the ship marker
        ctx.beginPath();
        if (arrowPointsDown) {
          ctx.moveTo(point.x - 7, boxY + boxH);
          ctx.lineTo(point.x, boxY + boxH + arrowH);
          ctx.lineTo(point.x + 7, boxY + boxH);
        } else {
          ctx.moveTo(point.x - 7, boxY);
          ctx.lineTo(point.x, boxY - arrowH);
          ctx.lineTo(point.x + 7, boxY);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Border around callout
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = activeAlert ? 2.0 : 1.5;
        ctx.stroke();

        // Text Line 1:
        ctx.fillStyle = line1Color;
        ctx.font = '700 11px Geist, ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(line1, boxX + padX, boxY + 16);

        // Text Line 2:
        ctx.fillStyle = '#f8fafc';
        ctx.font = '500 10px Geist, ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(line2, boxX + padX, boxY + 31);
      }
    });
  }, [filterType, liveOnly, vesselPassesFilter]);

  useEffect(() => {
    renderCanvasRef.current = renderCanvas;
  }, [renderCanvas]);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Disable CSS zoom animation so WebGL Seamap tiles and the ship canvas stay pixel-locked
    const map = L.map(mapContainerRef.current, {
      center: [38.5, -96.0],
      zoom: 4,
      minZoom: 2,
      maxZoom: 18,
      zoomControl: false,
      attributionControl: false,
      zoomAnimation: false,
      fadeAnimation: false,
      markerZoomAnimation: false,
      dragging: true,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      touchZoom: true,
      boxZoom: true,
      keyboard: true
    });

    // Frame the full contiguous United States cleanly across desktop and mobile viewports
    if (!selectedVesselRef.current) {
      map.fitBounds([[23.5, -125.5], [49.8, -66.0]], { animate: false, padding: [14, 14] });
    }

    mapInstanceRef.current = map;

    // Base Layer (supports cached Open Waters Seamap Day & ECDIS Night vector chart + raster tiles)
    const initialDark = Boolean(layersRef.current?.aisDark);
    activeStyleRef.current = mapStyleKey;
    appliedDarkRef.current = initialDark;
    tileLayerRef.current = createBaseLayer(mapStyleKey, initialDark).addTo(map);
    if (mapStyleKey === 'seamap') {
      const layerNow = tileLayerRef.current;
      const syncSeamapOptions = (gl) => {
        if (!gl) return;
        applyChartLayerVisibility(gl, chartLayersRef.current);
        applyChartDepthUnits(gl, depthUnitRef.current);
      };
      getSeamapStyle(initialDark)
        .then((styleObj) => {
          if (activeStyleRef.current !== 'seamap' || tileLayerRef.current !== layerNow) return;
          const gl = layerNow?.getMaplibreMap?.();
          if (!gl) return;
          if (initialDark) {
            gl.once('style.load', () => syncSeamapOptions(gl));
            gl.setStyle(styleObj);
          } else if (gl.isStyleLoaded?.()) {
            syncSeamapOptions(gl);
          } else {
            gl.once('load', () => syncSeamapOptions(gl));
            gl.once('style.load', () => syncSeamapOptions(gl));
          }
        })
        .catch(() => {});
    }

    // Zoom controls at bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Synchronously update MapLibre GL transform, seamark popup position, and ship canvas on the same tick
    const syncFrame = () => {
      const layer = tileLayerRef.current;
      if (layer && typeof layer._update === 'function') {
        layer._update();
      }
      if (selectedSeamarkRef.current) {
        const pt = map.latLngToContainerPoint([selectedSeamarkRef.current.lat, selectedSeamarkRef.current.lon]);
        setSeamarkScreenPos({ x: pt.x, y: pt.y });
      }
      setScaleInfo(computeScaleBar(map));
      renderCanvasRef.current?.();
    };

    // Canvas resize & render handler
    const updateCanvasSize = () => {
      const container = mapContainerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      const layer = tileLayerRef.current;
      if (layer && typeof layer.getMaplibreMap === 'function') {
        const gl = layer.getMaplibreMap();
        if (gl && typeof gl.resize === 'function') gl.resize();
      }
      syncFrame();
    };

    updateCanvasSize();

    map.on('move', syncFrame);
    map.on('zoom', syncFrame);
    map.on('moveend', syncFrame);
    map.on('zoomend', syncFrame);
    map.on('viewreset', syncFrame);
    map.on('resize', updateCanvasSize);

    // Keep Leaflet + MapLibre GL + ship canvas synced whenever the left sidebar collapses/expands
    let resizeObs = null;
    if (typeof ResizeObserver !== 'undefined' && mapContainerRef.current) {
      resizeObs = new ResizeObserver(() => {
        if (!mapInstanceRef.current) return;
        mapInstanceRef.current.invalidateSize({ animate: false });
      });
      resizeObs.observe(mapContainerRef.current);
    }

    let viewportTimer = null;
    const syncViewport = () => {
      if (viewportTimer) clearTimeout(viewportTimer);
      viewportTimer = setTimeout(() => {
        if (!mapInstanceRef.current) return;
        const z = mapInstanceRef.current.getZoom();
        if (z <= 3) {
          aisClient.setViewport(null);
          return;
        }
        const b = mapInstanceRef.current.getBounds();
        aisClient.setViewport({
          minLat: b.getSouth(),
          maxLat: b.getNorth(),
          minLon: b.getWest(),
          maxLon: b.getEast(),
        });
      }, 250);
    };

    syncViewport();
    map.on('moveend', syncViewport);
    map.on('zoomend', syncViewport);

    // Mouse Move & Hover detection directly on the Map (Native Leaflet events)
    map.on('mousemove', (e) => {
      const mouseX = e.containerPoint.x;
      const mouseY = e.containerPoint.y;
      if (e.latlng) {
        setCursorCoords({ lat: e.latlng.lat, lon: e.latlng.lng });
      }
      let closest = null;
      let minDist = 16;
      const list = vesselsRef.current || [];
      const nowMs = Date.now();

      for (const v of list) {
        if (!vesselPassesFilter(v, nowMs)) continue;
        const pt = map.latLngToContainerPoint([v.lat, v.lon]);
        const dist = Math.hypot(pt.x - mouseX, pt.y - mouseY);
        if (dist < minDist) {
          minDist = dist;
          closest = v;
        }
      }

      if (closest) {
        setHoveredVessel(closest);
        setTooltipPos({ x: mouseX, y: mouseY });
        map.getContainer().style.cursor = 'pointer';
      } else {
        setHoveredVessel(null);
        let overSeamark = false;
        const layer = tileLayerRef.current;
        if (activeStyleRef.current === 'seamap' && layer && typeof layer.getMaplibreMap === 'function') {
          const gl = layer.getMaplibreMap();
          const styleLayers = gl?.getStyle?.()?.layers;
          if (gl && Array.isArray(styleLayers)) {
            const validIds = SEAMARK_POINT_LAYERS.filter((id) => styleLayers.some((l) => l.id === id));
            if (validIds.length > 0) {
              const rect = gl.getCanvas().getBoundingClientRect();
              const px = e.originalEvent.clientX - rect.left;
              const py = e.originalEvent.clientY - rect.top;
              const hit = gl.queryRenderedFeatures([[px - 8, py - 8], [px + 8, py + 8]], { layers: validIds });
              overSeamark = hit.length > 0;
            }
          }
        }
        map.getContainer().style.cursor = overSeamark ? 'pointer' : '';
      }
    });

    // Click or Tap on Map to Select Vessel, or inspect a clicked Seamap marker/hazard/sounding
    map.on('click', (e) => {
      const mouseX = e.containerPoint.x;
      const mouseY = e.containerPoint.y;
      let clicked = null;
      const isMobile = typeof window !== 'undefined' && (window.innerWidth < 768 || ('ontouchstart' in window) || (navigator.maxTouchPoints > 0));
      let minDist = isMobile ? 36 : 22;
      const list = vesselsRef.current || [];
      const nowMs = Date.now();

      for (const v of list) {
        if (!vesselPassesFilter(v, nowMs)) continue;
        const pt = map.latLngToContainerPoint([v.lat, v.lon]);
        const dist = Math.hypot(pt.x - mouseX, pt.y - mouseY);
        if (dist < minDist) {
          minDist = dist;
          clicked = v;
        }
      }

      if (clicked && onSelectVesselRef.current) {
        setSelectedSeamark(null);
        onSelectVesselRef.current(clicked);
        return;
      }

      // Query Seamap vector features at the exact clicked canvas pixel
      const layer = tileLayerRef.current;
      if (activeStyleRef.current === 'seamap' && layer && typeof layer.getMaplibreMap === 'function') {
        const gl = layer.getMaplibreMap();
        const styleLayers = gl?.getStyle?.()?.layers;
        if (gl && Array.isArray(styleLayers)) {
          const available = new Set(styleLayers.map((l) => l.id));
          const queryLayers = SEAMARK_CLICK_LAYERS.filter((id) => available.has(id));
          if (queryLayers.length > 0) {
            const rect = gl.getCanvas().getBoundingClientRect();
            const px = e.originalEvent.clientX - rect.left;
            const py = e.originalEvent.clientY - rect.top;
            const pad = isMobile ? 18 : 12;
            const hits = gl.queryRenderedFeatures([[px - pad, py - pad], [px + pad, py + pad]], { layers: queryLayers });
            if (hits.length > 0) {
              // Prioritize point icons/seamarks over background areas or contours
              const priority = (feat) => {
                const idx = SEAMARK_CLICK_LAYERS.indexOf(feat.layer?.id);
                return idx === -1 ? 999 : idx;
              };
              hits.sort((a, b) => priority(a) - priority(b));
              const info = describeSeamarkFeature(hits[0], e.latlng);
              if (info) {
                setSelectedSeamark(info);
                setSeamarkScreenPos({ x: mouseX, y: mouseY });
                return;
              }
            }
          }
        }
      }

      setSelectedSeamark(null);
    });

    return () => {
      if (resizeObs) resizeObs.disconnect();
      if (viewportTimer) clearTimeout(viewportTimer);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update canvas whenever vessels, selectedVessel, or 24h track changes
  useEffect(() => {
    renderCanvas();
  }, [vessels, selectedVessel, selectedTrackSegments, renderCanvas]);

  // Continuously refresh canvas every 1s so the above-marker speech bubble ("Location: Just now (X seconds ago)") and moving chevrons update live
  useEffect(() => {
    const timer = setInterval(() => {
      renderCanvas();
    }, 1000);
    return () => clearInterval(timer);
  }, [renderCanvas]);

  // Handle Tile / Seamap Style changes (uses cached style.json for instant tab switching)
  useEffect(() => {
    if (!mapInstanceRef.current || activeStyleRef.current === mapStyleKey) return;
    if (tileLayerRef.current) {
      mapInstanceRef.current.removeLayer(tileLayerRef.current);
    }
    const isDarkNow = Boolean(layersRef.current?.aisDark);
    const hadCachedDark = Boolean(getCachedSeamapStyleSync(true));
    activeStyleRef.current = mapStyleKey;
    appliedDarkRef.current = isDarkNow;
    if (mapStyleKey !== 'seamap') {
      setSelectedSeamark(null);
      setChartMenuOpen(false);
    }
    const nextLayer = createBaseLayer(mapStyleKey, isDarkNow).addTo(mapInstanceRef.current);
    tileLayerRef.current = nextLayer;
    if (mapStyleKey === 'seamap') {
      getSeamapStyle(isDarkNow)
        .then((styleObj) => {
          if (activeStyleRef.current !== 'seamap' || tileLayerRef.current !== nextLayer) return;
          const gl = nextLayer?.getMaplibreMap?.();
          if (!gl) return;
          const syncOpts = () => {
            applyChartLayerVisibility(gl, chartLayersRef.current);
            applyChartDepthUnits(gl, depthUnitRef.current);
          };
          if (isDarkNow && !hadCachedDark) {
            gl.once('style.load', syncOpts);
            gl.setStyle(styleObj);
          } else if (gl.isStyleLoaded?.()) {
            syncOpts();
          } else {
            gl.once('load', syncOpts);
            gl.once('style.load', syncOpts);
          }
        })
        .catch(() => {});
    }
  }, [mapStyleKey]);

  // Dynamically switch Seamap between Day chart & true ECDIS Night palette when Dark Mode toggles
  useEffect(() => {
    if (activeStyleRef.current !== 'seamap') return;
    const isDarkNow = Boolean(layers?.aisDark);
    if (appliedDarkRef.current === isDarkNow) return;
    appliedDarkRef.current = isDarkNow;
    const layer = tileLayerRef.current;
    getSeamapStyle(isDarkNow)
      .then((styleObj) => {
        if (activeStyleRef.current !== 'seamap' || tileLayerRef.current !== layer) return;
        const gl = layer?.getMaplibreMap?.();
        if (!gl) return;
        gl.once('style.load', () => {
          applyChartLayerVisibility(gl, chartLayersRef.current);
          applyChartDepthUnits(gl, depthUnitRef.current);
        });
        gl.setStyle(styleObj);
      })
      .catch(() => {});
  }, [layers?.aisDark]);

  // Apply Chart Layer group visibility toggles instantly without reloading tiles
  useEffect(() => {
    if (activeStyleRef.current !== 'seamap') return;
    const gl = tileLayerRef.current?.getMaplibreMap?.();
    if (gl) applyChartLayerVisibility(gl, chartLayers);
  }, [chartLayers]);

  // Apply depth unit conversion (ft / m / fa) directly to Seamap soundings, contours & hazard depths
  useEffect(() => {
    if (activeStyleRef.current !== 'seamap') return;
    const gl = tileLayerRef.current?.getMaplibreMap?.();
    if (!gl) return;
    if (gl.isStyleLoaded?.()) {
      applyChartDepthUnits(gl, depthUnit);
    } else {
      gl.once('load', () => applyChartDepthUnits(gl, depthUnitRef.current));
      gl.once('style.load', () => applyChartDepthUnits(gl, depthUnitRef.current));
    }
  }, [depthUnit]);

  // Center and zoom to selected vessel smoothly
  useEffect(() => {
    if (selectedVessel && mapInstanceRef.current) {
      const map = mapInstanceRef.current;
      const currentZoom = map.getZoom();
      const targetZoom = Math.max(currentZoom, 11);
      map.flyTo([selectedVessel.lat, selectedVessel.lon], targetZoom, {
        duration: 1.0,
        easeLinearity: 0.25
      });
    }
  }, [selectedVessel?.mmsi, selectedVessel?._focusTs]);

  // Clamp hover tooltip inside visible map area
  const getClampedTooltipStyle = () => {
    const containerW = mapContainerRef.current?.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 1024);
    const containerH = mapContainerRef.current?.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 768);
    const rightMargin = 16;
    const tooltipW = 228;
    const tooltipH = 165;
    const left = Math.max(12, Math.min(tooltipPos.x + 15, containerW - rightMargin - tooltipW));
    const top = Math.max(12, Math.min(tooltipPos.y - 45, containerH - tooltipH - 12));
    return { left: `${left}px`, top: `${top}px` };
  };

  const liveNowCount = React.useMemo(() => {
    const nowMs = Date.now();
    return vessels.reduce((acc, v) => acc + (isRecentVessel(v, 3600000, nowMs) ? 1 : 0), 0);
  }, [vessels]);

  return (
    <div
      data-map-style={mapStyleKey}
      className="relative w-full h-full overflow-hidden select-none bg-[#bdd7ee] dark:bg-[#0d1117]"
    >
      {/* Leaflet Map Div (Native Dragging, Panning, and Wheel Zooming) */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* HTML5 Canvas Overlay (pointer-events-none so all drag/zoom gestures go to Leaflet!) */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"
      />

      {/* Top Overlay Row (full viewport width now that details live in the unified left pane) */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-20 flex flex-wrap items-start justify-between gap-1.5 pointer-events-none transition-all duration-150">
        {/* Top Left: Map Style Selector + Chart Layers Pill + Seamap Notice */}
        <div className="flex flex-col items-start gap-1 pointer-events-auto max-w-full min-w-0">
          <div className="flex items-center gap-1.5 max-w-full overflow-x-auto scrollbar-none pb-0.5 sm:pb-0 sm:overflow-visible">
            {/* Style Selector Tabs */}
            <div className="flex items-center gap-0.5 bg-white/95 backdrop-blur-md p-0.5 rounded-md border border-tactical-border shadow-md shrink-0">
              {Object.entries(MAP_STYLES).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => setMapStyleKey(key)}
                  className={`px-2 py-1 rounded text-[10px] font-mono font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    mapStyleKey === key
                      ? 'bg-tactical-orange text-white shadow-sm'
                      : 'text-tactical-muted hover:text-tactical-text hover:bg-gray-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Seamap Layers & Chart Key Popover */}
            {mapStyleKey === 'seamap' && (
              <div ref={chartMenuRef} className="relative">
                <button
                  onClick={() => setChartMenuOpen((prev) => !prev)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono font-semibold border shadow-md transition-all cursor-pointer whitespace-nowrap ${
                    chartMenuOpen
                      ? 'bg-tactical-orange text-white border-tactical-orange'
                      : 'bg-white/95 text-tactical-text border-tactical-border hover:bg-gray-100'
                  }`}
                  title="Toggle Seamap chart layers and view legend key"
                >
                  <Layers className="w-3 h-3" />
                  <span>Chart</span>
                </button>

                {chartMenuOpen && (
                  <div className="fixed sm:absolute left-2.5 right-2.5 sm:right-auto sm:left-0 top-[92px] sm:top-full sm:mt-1.5 sm:w-64 bg-white/95 backdrop-blur-md border border-tactical-border rounded-lg shadow-xl overflow-hidden z-40">
                    <div className="flex border-b border-gray-100 bg-gray-50/80 text-[10px] font-semibold">
                      <button
                        onClick={() => setChartMenuTab('layers')}
                        className={`flex-1 py-1.5 cursor-pointer transition-colors ${
                          chartMenuTab === 'layers'
                            ? 'text-tactical-orange border-b-2 border-tactical-orange bg-white'
                            : 'text-tactical-muted hover:text-tactical-text'
                        }`}
                      >
                        Chart layers
                      </button>
                      <button
                        onClick={() => setChartMenuTab('key')}
                        className={`flex-1 py-1.5 cursor-pointer transition-colors ${
                          chartMenuTab === 'key'
                            ? 'text-tactical-orange border-b-2 border-tactical-orange bg-white'
                            : 'text-tactical-muted hover:text-tactical-text'
                        }`}
                      >
                        Chart key
                      </button>
                    </div>

                    {chartMenuTab === 'layers' ? (
                      <div className="p-2 flex flex-col gap-1">
                        {CHART_LAYER_GROUPS.map((grp) => {
                          const checked = chartLayers[grp.key] !== false;
                          return (
                            <label
                              key={grp.key}
                              className="flex items-start gap-2 p-1.5 rounded hover:bg-gray-100 cursor-pointer transition-colors"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => setChartLayers((prev) => ({ ...prev, [grp.key]: !checked }))}
                                className="mt-0.5 accent-[#ff4d15] cursor-pointer"
                              />
                              <div className="flex flex-col leading-tight">
                                <span className="text-[11px] font-semibold text-tactical-text">{grp.label}</span>
                                <span className="text-[9px] text-tactical-muted">{grp.desc}</span>
                              </div>
                            </label>
                          );
                        })}
                        <div className="pt-1.5 mt-1 border-t border-gray-100 flex items-center justify-between px-1.5 text-[10px]">
                          <span className="text-tactical-dim">Depth units</span>
                          <div className="flex items-center gap-0.5">
                            {['ft', 'm', 'fa'].map((u) => (
                              <button
                                key={u}
                                onClick={() => setDepthUnit(u)}
                                className={`px-1.5 py-0.5 rounded text-[9px] font-semibold cursor-pointer ${
                                  depthUnit === u ? 'bg-tactical-orange text-white' : 'bg-gray-100 text-tactical-muted hover:bg-gray-200'
                                }`}
                              >
                                {u}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-2.5 flex flex-col gap-2">
                        {CHART_KEY_ITEMS.map((item) => (
                          <div key={item.label} className="flex items-start gap-2 text-[10px] leading-snug">
                            <span className={`w-2.5 h-2.5 rounded-sm mt-0.5 shrink-0 ${item.swatch}`} />
                            <div className="flex flex-col">
                              <span className="font-semibold text-tactical-text">{item.label}</span>
                              <span className="text-[9px] text-tactical-muted">{item.note}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Horizontal Swipeable Live + All 8 Ship Type Filter Strip */}
          <div className="md:hidden w-[calc(100vw-20px)] flex items-center gap-1 overflow-x-auto scrollbar-none bg-white/95 backdrop-blur-md p-1 rounded-md border border-tactical-border shadow-md text-[10px] font-mono">
            <button
              onClick={() => setLiveOnly(prev => !prev)}
              className={`px-2 py-1 rounded font-bold flex items-center gap-1 transition-all cursor-pointer border whitespace-nowrap shrink-0 touch-manipulation ${
                liveOnly
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-300'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${liveOnly ? 'bg-white' : 'bg-emerald-500 animate-pulse'}`} />
              <span>Live ({liveNowCount})</span>
            </button>
            <span className="h-3.5 w-px bg-gray-300 shrink-0" />
            {[
              { key: 'CARGO', label: 'Cargo', color: SHIP_COLORS.cargo, active: 'bg-amber-100 ring-1 ring-amber-400 font-bold' },
              { key: 'TANKER', label: 'Tanker', color: SHIP_COLORS.tanker, active: 'bg-orange-100 ring-1 ring-orange-400 font-bold' },
              { key: 'PASSENGER', label: 'Passenger', color: SHIP_COLORS.passenger, active: 'bg-indigo-100 ring-1 ring-indigo-400 font-bold' },
              { key: 'PLEASURE', label: 'Yacht', color: SHIP_COLORS.pleasure, active: 'bg-pink-100 ring-1 ring-pink-400 font-bold' },
              { key: 'SAIL', label: 'Sail', color: SHIP_COLORS.sailboat, active: 'bg-teal-100 ring-1 ring-teal-400 font-bold' },
              { key: 'TUG', label: 'Tug', color: SHIP_COLORS.tug, active: 'bg-sky-100 ring-1 ring-sky-400 font-bold' },
              { key: 'FISHING', label: 'Fishing', color: SHIP_COLORS.fishing, active: 'bg-emerald-100 ring-1 ring-emerald-400 font-bold' },
              { key: 'MILITARY', label: 'Military', color: SHIP_COLORS.military, active: 'bg-red-100 ring-1 ring-red-400 font-bold' },
              { key: 'OTHER', label: 'Other', color: SHIP_COLORS.other, active: 'bg-slate-200 ring-1 ring-slate-400 font-bold' },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setFilterType(filterType === item.key ? 'ALL' : item.key)}
                className={`flex items-center gap-1 px-2 py-1 rounded transition-all cursor-pointer whitespace-nowrap shrink-0 touch-manipulation ${
                  filterType === item.key ? item.active : ''
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Seamap Attribution & Non-Navigational Notice */}
          {mapStyleKey === 'seamap' && (
            <div className="bg-white/90 backdrop-blur-sm border border-tactical-border/80 rounded px-2 py-0.5 text-[9px] text-tactical-muted flex items-center gap-1.5 shadow-sm flex-wrap">
              <a
                href="https://openwaters.io/charts/seamap/"
                target="_blank"
                rel="noreferrer"
                className="hover:underline text-tactical-text font-medium"
              >
                © Open Waters: Seamap
              </a>
              <span>·</span>
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                © OpenStreetMap
              </a>
              <span>·</span>
              <span className="text-amber-700 font-medium">Not for navigational use</span>
            </div>
          )}
        </div>

        {/* Top Right: Ship Type Legend & Filter Bar */}
        <div className="hidden md:flex bg-white/95 backdrop-blur-md p-1 rounded-md border border-tactical-border shadow-md items-center gap-1 text-[10px] font-mono pointer-events-auto flex-wrap">
          <button
            onClick={() => setLiveOnly(prev => !prev)}
            title="Toggle to show only vessels transmitting live within the past hour"
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded font-bold transition-all cursor-pointer border whitespace-nowrap ${
              liveOnly
                ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                : 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${liveOnly ? 'bg-white' : 'bg-emerald-500 animate-pulse'}`} />
            <span>Live &lt;1h ({liveNowCount})</span>
          </button>
          <span className="h-3.5 w-px bg-gray-300" />
          {[
            { key: 'CARGO', label: 'Cargo', color: SHIP_COLORS.cargo, active: 'bg-amber-100 ring-1 ring-amber-400 font-bold' },
            { key: 'TANKER', label: 'Tanker', color: SHIP_COLORS.tanker, active: 'bg-orange-100 ring-1 ring-orange-400 font-bold' },
            { key: 'PASSENGER', label: 'Passenger', color: SHIP_COLORS.passenger, active: 'bg-indigo-100 ring-1 ring-indigo-400 font-bold' },
            { key: 'PLEASURE', label: 'Yacht', color: SHIP_COLORS.pleasure, active: 'bg-pink-100 ring-1 ring-pink-400 font-bold' },
            { key: 'SAIL', label: 'Sail', color: SHIP_COLORS.sailboat, active: 'bg-teal-100 ring-1 ring-teal-400 font-bold' },
            { key: 'TUG', label: 'Tug', color: SHIP_COLORS.tug, active: 'bg-sky-100 ring-1 ring-sky-400 font-bold' },
            { key: 'FISHING', label: 'Fishing', color: SHIP_COLORS.fishing, active: 'bg-emerald-100 ring-1 ring-emerald-400 font-bold' },
            { key: 'MILITARY', label: 'Military', color: SHIP_COLORS.military, active: 'bg-red-100 ring-1 ring-red-400 font-bold' },
            { key: 'OTHER', label: 'Other', color: SHIP_COLORS.other, active: 'bg-slate-200 ring-1 ring-slate-400 font-bold' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setFilterType(filterType === item.key ? 'ALL' : item.key)}
              className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition-all cursor-pointer whitespace-nowrap ${
                filterType === item.key ? item.active : 'hover:bg-gray-100'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: item.color }} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Seamap Marker / Feature Inspector Popup */}
      {selectedSeamark && mapStyleKey === 'seamap' && (() => {
        const containerW = mapContainerRef.current?.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 1024);
        const containerH = mapContainerRef.current?.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 768);
        const rightMargin = 12;
        const cardW = 276;
        const draftCheck = selectedSeamark.depthMeters && selectedVessel?.draft
          ? computeDraftCheck(selectedSeamark.depthMeters, selectedVessel.draft, depthUnit)
          : null;
        const fromShip = selectedVessel && Number.isFinite(selectedVessel.lat) && Number.isFinite(selectedVessel.lon)
          ? computeBearingAndDistance(selectedVessel.lat, selectedVessel.lon, selectedSeamark.lat, selectedSeamark.lon)
          : null;
        const displayTitle = selectedSeamark.isDepthHeadline && selectedSeamark.depthMeters
          ? `${formatDepthUnit(selectedSeamark.depthMeters, depthUnit)} depth`
          : selectedSeamark.title;
        const estH = 125 + selectedSeamark.rows.length * 18 + (draftCheck ? 28 : 0) + (fromShip ? 22 : 0);
        const isNarrow = containerW < 640;
        const left = isNarrow ? 10 : Math.max(12, Math.min(seamarkScreenPos.x - cardW / 2, containerW - rightMargin - cardW));
        const showAbove = seamarkScreenPos.y > estH + 64;
        const top = isNarrow
          ? Math.max(108, containerH - estH - (selectedVessel && !drawerOpen ? 132 : 24))
          : showAbove
          ? Math.max(58, seamarkScreenPos.y - estH - 12)
          : Math.min(containerH - estH - 88, seamarkScreenPos.y + 14);
        return (
          <div
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            className="absolute z-30 right-2.5 sm:right-auto sm:w-[276px] bg-white/95 backdrop-blur-md border border-tactical-border rounded-lg shadow-xl text-tactical-text overflow-hidden"
            style={{ left: `${left}px`, top: `${Math.max(58, top)}px` }}
          >
            <div className="px-3 py-2 border-b border-gray-100 flex items-start justify-between gap-2 bg-gray-50/80">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded border font-semibold ${selectedSeamark.badgeClass}`}>
                    {selectedSeamark.category}
                  </span>
                  {selectedSeamark.depthMeters && (
                    <div className="flex items-center gap-0.5">
                      {['ft', 'm', 'fa'].map((u) => (
                        <button
                          key={u}
                          onClick={() => setDepthUnit(u)}
                          className={`px-1 py-0.5 rounded text-[8px] font-bold cursor-pointer ${
                            depthUnit === u ? 'bg-tactical-orange text-white' : 'bg-gray-200 text-tactical-muted hover:bg-gray-300'
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-xs font-bold text-tactical-text leading-snug break-words">
                  {displayTitle}
                </div>
                {selectedSeamark.subtitle && (
                  <div className="text-[10px] text-tactical-muted">{selectedSeamark.subtitle}</div>
                )}
              </div>
              <button
                onClick={() => setSelectedSeamark(null)}
                aria-label="Close chart marker details"
                className="p-0.5 rounded text-tactical-dim hover:text-tactical-text hover:bg-gray-200 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="px-3 py-2 flex flex-col gap-2">
              {draftCheck && (
                <div className={`px-2 py-1 rounded border text-[10px] font-semibold flex items-center gap-1.5 ${
                  draftCheck.tone === 'danger'
                    ? 'bg-red-500/12 border-red-500/35 text-red-700'
                    : draftCheck.tone === 'caution'
                    ? 'bg-amber-500/12 border-amber-500/35 text-amber-800'
                    : 'bg-emerald-500/12 border-emerald-500/35 text-emerald-800'
                }`}>
                  {draftCheck.tone === 'safe'
                    ? <CheckCircle2 className="w-3 h-3 shrink-0" />
                    : <AlertTriangle className="w-3 h-3 shrink-0" />}
                  <span className="truncate">{draftCheck.label}</span>
                </div>
              )}
              <p className="text-[10px] text-tactical-muted leading-relaxed">
                {selectedSeamark.summary}
              </p>
              {fromShip && fromShip.distNm > 0.01 && (
                <div className="flex items-center justify-between gap-2 text-[10px] bg-gray-50 border border-gray-100 rounded px-2 py-1">
                  <span className="text-tactical-dim flex items-center gap-1 truncate">
                    <Compass className="w-3 h-3 text-tactical-orange shrink-0" />
                    <span className="truncate">From {selectedVessel.name}</span>
                  </span>
                  <span className="font-semibold text-tactical-text shrink-0">
                    {fromShip.distNm < 10 ? fromShip.distNm.toFixed(1) : Math.round(fromShip.distNm)} nm · {String(Math.round(fromShip.bearingDeg)).padStart(3, '0')}°T
                  </span>
                </div>
              )}
              {selectedSeamark.rows.length > 0 && (
                <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[10px] border-t border-gray-100 pt-1.5">
                  {selectedSeamark.rows.map(([label, val]) => (
                    <React.Fragment key={label}>
                      <span className="text-tactical-dim">{label}</span>
                      <span className="font-semibold text-tactical-text text-right break-words">
                        {label === 'Depth' && selectedSeamark.depthMeters
                          ? formatDepthUnit(selectedSeamark.depthMeters, depthUnit)
                          : val}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* Bottom-Left Nautical Scale Bar & Live Cursor Coordinates */}
      {scaleInfo && (
        <div className="hidden sm:flex absolute bottom-3 left-3 z-20 pointer-events-none items-center gap-2 bg-white/90 backdrop-blur-sm border border-tactical-border/80 rounded px-2 py-1 shadow-sm text-[9px] font-mono text-tactical-text">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center justify-between gap-2 leading-none font-semibold">
              <span>{scaleInfo.nmLabel}</span>
              <span className="text-tactical-muted font-normal">{scaleInfo.kmLabel}</span>
            </div>
            <div
              className="h-1.5 border-x border-b border-tactical-text/80 bg-tactical-orange/25"
              style={{ width: `${scaleInfo.barPx}px` }}
            />
          </div>
          {cursorCoords && (
            <>
              <span className="h-4 w-px bg-gray-300" />
              <span className="text-tactical-muted tabular-nums">
                {cursorCoords.lat.toFixed(4)}°, {cursorCoords.lon.toFixed(4)}°
              </span>
            </>
          )}
        </div>
      )}

      {/* Hover Tooltip */}
      {hoveredVessel && (
        <div
          className="absolute z-30 pointer-events-none bg-[#111620]/95 backdrop-blur-md border border-tactical-orange text-white p-2.5 rounded shadow-xl flex flex-col gap-1 min-w-[215px]"
          style={getClampedTooltipStyle()}
        >
          <div className="flex items-center justify-between border-b border-[#2d3748] pb-1">
            <span className="font-bold text-xs text-white truncate max-w-[140px]">{hoveredVessel.name}</span>
            <span
              className="text-[9px] px-1.5 py-0.2 rounded font-bold"
              style={{ color: getShipColor(hoveredVessel.type, hoveredVessel) }}
            >
              {hoveredVessel.type}
            </span>
          </div>
          <div className="grid grid-cols-2 text-[10px] gap-x-2 gap-y-0.5 text-gray-300 font-mono">
            <div>Speed: <span className="text-white font-semibold">{hoveredVessel.sog || 0} kn</span></div>
            <div>Heading: <span className="text-white font-semibold">{hoveredVessel.heading || hoveredVessel.cog || 0}°T</span></div>
            <div>Flag: <span className="text-white">{hoveredVessel.flag || 'Unknown'}</span></div>
            <div>Status: <span className={(hoveredVessel.sog || 0) >= 0.5 ? 'text-emerald-400' : 'text-amber-400'}>{hoveredVessel.nav_status || ((hoveredVessel.sog || 0) >= 0.5 ? 'Underway' : 'Moored')}</span></div>
            <div className="col-span-2 text-[9px] pt-0.5 border-t border-[#2d3748]/60 flex items-center justify-between">
              <span className="text-gray-400">Updated:</span>
              <span className={getPingAge(hoveredVessel).isRecent ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
                {getPingAge(hoveredVessel).isRecent ? '●' : '○'} {getPingAge(hoveredVessel).label}
              </span>
            </div>
            <div className="col-span-2 text-[9px] text-gray-400 truncate">
              Pos: {hoveredVessel.lat?.toFixed(5)}°, {hoveredVessel.lon?.toFixed(5)}°
            </div>
          </div>
          <div className="mt-1 pt-1 border-t border-[#2d3748] text-[9px] text-tactical-orange font-semibold flex items-center justify-between">
            <span>Click for details &amp; 3D view</span>
            <span>▶</span>
          </div>
        </div>
      )}

      {/* Bottom Selected Ship Card (shown when details drawer is collapsed) */}
      {selectedVessel && !drawerOpen && (
        <div className="absolute bottom-[max(0.5rem,env(safe-area-inset-bottom))] sm:bottom-4 left-2 right-2 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-20 bg-white/95 backdrop-blur-md border border-tactical-orange text-tactical-text p-2.5 sm:px-4 sm:py-2.5 rounded-lg shadow-xl flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 sm:max-w-[calc(100%-1.5rem)]">
          <div className="flex items-center gap-2.5 w-full sm:w-auto min-w-0">
            <div
              className="w-7 h-7 sm:w-8 sm:h-8 rounded flex items-center justify-center font-bold text-xs shrink-0"
              style={{ backgroundColor: `${getShipColor(selectedVessel.type, selectedVessel)}20`, color: getShipColor(selectedVessel.type, selectedVessel) }}
            >
              ▲
            </div>
            <div className="flex flex-col min-w-0 truncate">
              <div className="flex items-center gap-2">
                <span className="text-[8px] sm:text-[9px] text-tactical-dim font-bold tracking-wide">Selected ship</span>
                <span className={`text-[9px] font-semibold font-mono ${getPingAge(selectedVessel).isRecent ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {getPingAge(selectedVessel).isRecent ? '●' : '○'} {getPingAge(selectedVessel).label}
                </span>
              </div>
              <span className="text-xs sm:text-sm font-bold text-tactical-text truncate">{selectedVessel.name}</span>
              <span className="text-[9px] sm:text-[10px] text-tactical-muted truncate">
                {selectedVessel.type} · {selectedVessel.sog || 0} kn · HDG {selectedVessel.heading || selectedVessel.cog || 0}°T · {selectedVessel.lat?.toFixed(4)}°, {selectedVessel.lon?.toFixed(4)}°
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            {onToggleSaveVessel && (
              <button
                onClick={() => onToggleSaveVessel(selectedVessel)}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-1 whitespace-nowrap border px-2.5 py-1.5 sm:py-2 rounded font-semibold text-[11px] sm:text-xs font-mono transition-all active:scale-95 shrink-0 cursor-pointer ${
                  isSavedVessel
                    ? 'bg-tactical-orangeSoft text-tactical-orange border-tactical-orangeBorder hover:bg-orange-100'
                    : 'bg-gray-100 hover:bg-gray-200 text-tactical-text border-tactical-border'
                }`}
              >
                {isSavedVessel ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                <span>{isSavedVessel ? 'In Fleet' : 'Add to Fleet'}</span>
              </button>
            )}

            {onOpenDrawer && (
              <button
                onClick={onOpenDrawer}
                className="flex-1 sm:flex-none flex items-center justify-center gap-1 whitespace-nowrap bg-gray-100 hover:bg-gray-200 text-tactical-text border border-tactical-border px-2.5 sm:px-3 py-1.5 sm:py-2 rounded font-semibold text-[11px] sm:text-xs font-mono transition-all active:scale-95 shrink-0 cursor-pointer"
              >
                <span>Details</span>
              </button>
            )}

            <button
              onClick={onSwitchToTopographical}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 whitespace-nowrap bg-tactical-orange hover:bg-[#e03d07] text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded font-semibold text-[11px] sm:text-xs font-mono tracking-wide transition-all shadow-md active:scale-95 shrink-0 cursor-pointer"
            >
              <span>3D View</span>
              <span>➔</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
