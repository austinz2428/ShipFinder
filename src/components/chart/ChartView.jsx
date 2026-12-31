import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'maplibre-gl/dist/maplibre-gl.css';
import { setWorkerUrl } from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import maplibreGL from '@maplibre/maplibre-gl-leaflet';
import { Minus, Plus } from 'lucide-react';
import { SEAMARK_CLICK_LAYERS, SEAMARK_POINT_LAYERS, describeSeamarkFeature } from '../../utils/seamarkInfo';
import { SEAMAP_STYLE_URL, getSeamapStyle, getCachedSeamapStyleSync, applyChartLayerVisibility, applyChartDepthUnits } from '../../utils/seamapStyle';
import { ageMs, flagOf, formatAge, formatPosition, speedOf, statusOf } from '../../utils/ship';
import { isMooredVessel } from '../../utils/vesselFilters';
import { BASE_CHARTS } from './baseCharts';
import { drawPorts, drawShips } from './draw';
import SeamarkCard from './SeamarkCard';

setWorkerUrl(maplibreWorkerUrl);

/** A buoy or marina is where it is charted, not where its label was clicked. */
function placeOf(feature, clicked) {
  const g = feature.geometry;
  return g?.type === 'Point' ? { lat: g.coordinates[1], lng: g.coordinates[0] } : clicked;
}

const HOME = [[23.5, -125.5], [49.8, -66.0]];
const coarse = () => window.matchMedia('(pointer: coarse)').matches;
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createBaseLayer(key, dark) {
  if (key === 'seamap') {
    return maplibreGL({
      style: getCachedSeamapStyleSync(dark) || SEAMAP_STYLE_URL,
      interactive: false,
      attributionControl: false,
      updateInterval: 0,
      padding: 0.1,
    });
  }
  return L.tileLayer(BASE_CHARTS[key].url, { maxZoom: 19 });
}

function scaleBar(map) {
  const { x, y } = map.getSize();
  const a = map.containerPointToLatLng([x / 2 - 50, y / 2]);
  const b = map.containerPointToLatLng([x / 2 + 50, y / 2]);
  const nmPer100 = a.distanceTo(b) / 1852;
  if (!(nmPer100 > 0)) return null;
  const nm = [0.01, 0.02, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].find((v) => v >= nmPer100 * 0.6) || 2000;
  return { width: (nm / nmPer100) * 100, text: `${nm} nm` };
}

function ChartView({
  vessels, selected, track, past, fit, sightings, scrub, player, filter, base, dark, active,
  chartLayers, depthUnit, insets, ports, port, portFocus, onPort, onSelect, onDeselect, onBounds,
}) {
  const holder = useRef(null);
  const shipCanvas = useRef(null);
  const scaleRef = useRef(null);
  const coordsRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);
  const appliedRef = useRef('');
  const hits = useRef([]);
  const portHits = useRef([]);
  const arrival = useRef({ start: 0, done: false });
  const lock = useRef({ id: null, start: 0 });
  const raf = useRef(0);
  const p = useRef({});
  p.current = { vessels, selected, track, past, sightings, scrub, player, filter, base, dark, active, chartLayers, depthUnit, insets, ports, port, onPort, onSelect, onDeselect, onBounds };

  const [hover, setHover] = useState(null);
  const [seamark, setSeamark] = useState(null);
  const seamarkRef = useRef(null);
  seamarkRef.current = seamark;

  const paint = useCallback(() => {
    const map = mapRef.current;
    const canvas = shipCanvas.current;
    const o = p.current;
    if (!map || !canvas || !o.active) return;
    const { x: W, y: H } = map.getSize();
    const now = performance.now();

    if (!arrival.current.start && o.vessels.length) arrival.current.start = now;
    const arrive = arrival.current.done || calm() ? 1 : arrival.current.start ? Math.min(1, (now - arrival.current.start) / 1100) : 0;
    if (arrive >= 1) arrival.current.done = true;

    const id = o.selected ? String(o.selected.mmsi) : null;
    if (id !== lock.current.id) lock.current = { id, start: now };
    const locking = id === null || calm() ? 1 : Math.min(1, (now - lock.current.start) / 420);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    hits.current = drawShips(ctx, map, W, H, { ...o, arrive, lock: locking });
    portHits.current = o.ports && !o.player ? drawPorts(ctx, map, W, H, o) : [];

    if ((arrive < 1 && o.vessels.length) || locking < 1) {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(paint);
    }
  }, []);

  const nearest = (pt, radius, list = hits.current) => {
    let best = null;
    let min = radius;
    for (const h of list) {
      const d = Math.hypot(h.x - pt.x, h.y - pt.y);
      if (d < min) {
        min = d;
        best = h;
      }
    }
    return best;
  };

  const seamarkAt = (e, layers, pad) => {
    if (p.current.base !== 'seamap') return [];
    const gl = layerRef.current?.getMaplibreMap?.();
    if (!gl?.isStyleLoaded?.()) return [];
    const ids = layers.filter((id) => gl.getLayer(id));
    if (!ids.length) return [];
    const rect = gl.getCanvas().getBoundingClientRect();
    const x = e.originalEvent.clientX - rect.left;
    const y = e.originalEvent.clientY - rect.top;
    return gl.queryRenderedFeatures([[x - pad, y - pad], [x + pad, y + pad]], { layers: ids });
  };

  const syncChartOptions = useCallback((gl) => {
    applyChartLayerVisibility(gl, p.current.chartLayers);
    applyChartDepthUnits(gl, p.current.depthUnit);
  }, []);

  useEffect(() => {
    // Zoom animation stays off so the vector chart and ships move as one.
    const map = L.map(holder.current, {
      center: [38.5, -96], zoom: 4, minZoom: 2, maxZoom: 18,
      zoomControl: false, attributionControl: false, zoomAnimation: false, fadeAnimation: false, markerZoomAnimation: false,
    });
    mapRef.current = map;
    const { left = 0, top = 0, bottom = 0 } = p.current.insets;
    map.fitBounds(HOME, { animate: false, paddingTopLeft: [left + 14, top + 14], paddingBottomRight: [14, bottom + 14] });

    const frame = () => {
      layerRef.current?._update?.();
      const bar = scaleBar(map);
      if (bar && scaleRef.current) {
        scaleRef.current.style.width = `${bar.width}px`;
        scaleRef.current.firstChild.textContent = bar.text;
      }
      const mark = seamarkRef.current;
      if (mark) {
        const pt = map.latLngToContainerPoint([mark.lat, mark.lon]);
        setSeamark({ ...mark, x: pt.x, y: pt.y });
      }
      paint();
    };
    const settle = () => {
      const b = map.getBounds();
      p.current.onBounds({ south: b.getSouth(), north: b.getNorth(), west: b.getWest(), east: b.getEast(), zoom: map.getZoom() });
    };
    map.on('move zoom viewreset', frame);
    map.on('moveend', settle);
    map.on('resize', () => {
      layerRef.current?.getMaplibreMap?.()?.resize?.();
      frame();
      settle();
    });
    frame();
    settle();

    let hoverRaf = 0;
    map.on('mousemove', (e) => {
      cancelAnimationFrame(hoverRaf);
      hoverRaf = requestAnimationFrame(() => {
        if (coordsRef.current) coordsRef.current.textContent = formatPosition(e.latlng.lat, e.latlng.lng);
        const onPortMark = nearest(e.containerPoint, 14, portHits.current);
        const hit = onPortMark || coarse() ? null : nearest(e.containerPoint, 14);
        setHover(hit ? { v: hit.v, x: hit.x, y: hit.y } : null);
        map.getContainer().style.cursor = hit || onPortMark || seamarkAt(e, SEAMARK_POINT_LAYERS, 6).length ? 'pointer' : '';
      });
    });
    map.on('mouseout movestart', () => {
      cancelAnimationFrame(hoverRaf);
      setHover(null);
      if (coordsRef.current) coordsRef.current.textContent = '';
    });

    map.on('click', (e) => {
      const mark = nearest(e.containerPoint, coarse() ? 28 : 16, portHits.current);
      if (mark) {
        setSeamark(null);
        p.current.onPort(mark.id);
        return;
      }
      const hit = nearest(e.containerPoint, coarse() ? 30 : 18);
      if (hit) {
        setSeamark(null);
        p.current.onSelect(hit.v);
        return;
      }
      const marks = seamarkAt(e, SEAMARK_CLICK_LAYERS, coarse() ? 16 : 10)
        .sort((a, b) => SEAMARK_CLICK_LAYERS.indexOf(a.layer.id) - SEAMARK_CLICK_LAYERS.indexOf(b.layer.id));
      // A tinted depth band with no sounding says nothing the tint does not, so plain water stays quiet.
      const info = marks.map((f) => describeSeamarkFeature(f, placeOf(f, e.latlng))).find((i) => i && (i.isDepthHeadline || i.title !== 'Depth zone')) || null;
      const spot = info && map.latLngToContainerPoint([info.lat, info.lon]);
      setSeamark(info ? { ...info, x: spot.x, y: spot.y } : null);
    });

    const ro = new ResizeObserver(() => map.invalidateSize({ animate: false }));
    ro.observe(holder.current);
    const tick = setInterval(paint, 1000);
    document.fonts?.ready.then(paint);
    return () => {
      ro.disconnect();
      clearInterval(tick);
      cancelAnimationFrame(raf.current);
      cancelAnimationFrame(hoverRaf);
      map.stop();
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
      appliedRef.current = '';
    };
  }, [paint]);

  // Base chart and its night palette.
  useEffect(() => {
    const map = mapRef.current;
    const want = `${base}:${base === 'seamap' ? dark : ''}`;
    if (!map || appliedRef.current === want) return;
    const swapOnly = base === 'seamap' && appliedRef.current.startsWith('seamap');
    appliedRef.current = want;
    if (!swapOnly) {
      layerRef.current?.remove();
      layerRef.current = createBaseLayer(base, dark).addTo(map);
    }
    if (base !== 'seamap') {
      setSeamark(null);
      return;
    }
    const layer = layerRef.current;
    getSeamapStyle(dark).then((style) => {
      if (layerRef.current !== layer || appliedRef.current !== want) return;
      const gl = layer.getMaplibreMap?.();
      if (!gl) return;
      gl.once('style.load', () => syncChartOptions(gl));
      gl.setStyle(style, { diff: false });
    }).catch(() => {});
  }, [base, dark, syncChartOptions]);

  useEffect(() => {
    const gl = base === 'seamap' ? layerRef.current?.getMaplibreMap?.() : null;
    if (gl?.isStyleLoaded?.()) syncChartOptions(gl);
  }, [chartLayers, depthUnit, base, syncChartOptions]);

  useEffect(paint, [paint, vessels, selected, track, past, sightings, scrub, filter, dark, active, ports, port]);

  // Playback starts from a view of the whole route and redraws on the player's clock, not the page's
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !player) return undefined;
    setHover(null);
    setSeamark(null);
    const stop = player.subscribe(paint);
    const { left = 0, top = 0, bottom = 0 } = p.current.insets;
    const pad = { paddingTopLeft: [left + 36, top + 56], paddingBottomRight: [36, bottom + 116], maxZoom: 14 };
    const box = L.latLngBounds(player.path.map((q) => [q.lat, q.lon]));
    map.stop();
    if (calm()) map.fitBounds(box, { ...pad, animate: false });
    else map.flyToBounds(box, { ...pad, duration: 0.8, easeLinearity: 0.25 });
    paint();
    return () => {
      stop();
      requestAnimationFrame(paint);
    };
  }, [player, paint]);

  // Bring the chosen ship to the middle of the chart that the panel leaves visible.
  useEffect(() => {
    const map = mapRef.current;
    const v = p.current.selected;
    if (!map || !v || !active || p.current.player) return;
    const zoom = Math.max(map.getZoom(), 11);
    const { left = 0, top = 0, bottom = 0 } = p.current.insets;
    const at = map.project([v.lat, v.lon], zoom).subtract([left / 2, (top - bottom) / 2]);
    const center = map.unproject(at, zoom);
    if (calm()) map.setView(center, zoom, { animate: false });
    else map.flyTo(center, zoom, { duration: 1, easeLinearity: 0.25 });
  }, [selected?.mmsi, selected?._focusTs, active]);

  // A stretch of the past may lie far from where the ship is now, so the chart turns to show it.
  useEffect(() => {
    const map = mapRef.current;
    const points = p.current.track?.flat();
    if (!map || !fit || !active || !points?.length || p.current.player) return;
    const { left = 0, top = 0, bottom = 0 } = p.current.insets;
    const pad = { paddingTopLeft: [left + 48, top + 56], paddingBottomRight: [48, bottom + 48], maxZoom: 13 };
    map.stop();
    if (calm()) map.fitBounds(L.latLngBounds(points), { ...pad, animate: false });
    else map.flyToBounds(L.latLngBounds(points), { ...pad, duration: 0.8, easeLinearity: 0.25 });
  }, [fit, active]);

  useEffect(() => {
    const map = mapRef.current;
    const at = p.current.port;
    if (!map || !at || !active) return;
    const { left = 0, top = 0, bottom = 0 } = p.current.insets;
    const zoom = 13;
    const center = map.unproject(map.project([at.lat, at.lon], zoom).subtract([left / 2, (top - bottom) / 2]), zoom);
    if (calm()) map.setView(center, zoom, { animate: false });
    else map.flyTo(center, zoom, { duration: 1.2, easeLinearity: 0.25 });
  }, [port?.id, portFocus, active]);

  const size = mapRef.current?.getSize();
  const hoverSpeed = hover ? speedOf(hover.v) : null;

  return (
    <div className="chart" data-map-style={base} data-active={active || undefined} aria-hidden={!active}>
      <div ref={holder} className="chart-map" role="application" aria-label="Chart. Drag or use the arrow keys to pan, plus and minus to zoom." />
      <canvas ref={shipCanvas} className="chart-layer" />

      {hover && String(hover.v.mmsi) !== String(selected?.mmsi) && (
        <div className="hover-card" data-flip={(size && hover.x > size.x - 260) || undefined} style={{ left: hover.x, top: hover.y }}>
          <strong>{hover.v.name}</strong>
          <span>{[hover.v.type, flagOf(hover.v)].filter(Boolean).join(', ')}</span>
          <span>{isMooredVessel(hover.v) ? statusOf(hover.v) : `${hoverSpeed?.toFixed(1) ?? '?'} kn`}, {formatAge(ageMs(hover.v))}</span>
        </div>
      )}

      {seamark && base === 'seamap' && (
        <SeamarkCard mark={seamark} size={size} ship={selected} depthUnit={depthUnit} insets={insets} onClose={() => setSeamark(null)} />
      )}

      <div className="chart-corner">
        <span ref={coordsRef} className="coords" />
        <span ref={scaleRef} className="scale"><span /></span>
        <div className="zoom surface">
          <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => mapRef.current?.zoomIn()}><Plus size={17} /></button>
          <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => mapRef.current?.zoomOut()}><Minus size={17} /></button>
        </div>
      </div>
      <p className="credit">{BASE_CHARTS[base].credit}. Not for navigation.</p>
    </div>
  );
}

export default memo(ChartView);
