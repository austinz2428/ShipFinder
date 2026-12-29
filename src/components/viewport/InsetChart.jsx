import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import maplibreGL from '@maplibre/maplibre-gl-leaflet';
import { Map as MapIcon, Maximize2, Minus, Plus, X } from 'lucide-react';
import { getSeamapStyle, applyChartLayerVisibility, applyChartDepthUnits } from '../../utils/seamapStyle';
import { usePersisted } from '../../hooks';
import { NO_FILTER } from '../../utils/filters';
import { drawShips } from '../chart/draw';

/** Small north-up chart beside a ship in 3D. It stays centred on the ship, so it zooms but does not pan. */
export default function InsetChart({ vessel, vessels, track, chartLayers, depthUnit, dark, mobile, onShip, onExpand }) {
  const holder = useRef(null);
  const canvas = useRef(null);
  const map = useRef(null);
  const layer = useRef(null);
  const paint = useRef(() => {});
  const zoom = useRef(11);
  const p = useRef({});
  p.current = { vessel, vessels, track, chartLayers, depthUnit, dark, onShip };
  const [open, setOpen] = usePersisted('shipfinder_minimap', !mobile);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    let gone = false, hits = [];
    const { lat, lon } = p.current.vessel;
    const m = L.map(holder.current, {
      center: [lat, lon], zoom: zoom.current, minZoom: 4, maxZoom: 16, zoomControl: false, attributionControl: false,
      dragging: false, keyboard: false, scrollWheelZoom: 'center', doubleClickZoom: 'center', touchZoom: 'center',
      zoomAnimation: false, fadeAnimation: false, markerZoomAnimation: false,
    });
    map.current = m;
    setFailed(false);

    paint.current = () => {
      const { x: W, y: H } = m.getSize(), dpr = Math.min(window.devicePixelRatio || 1, 2), cv = canvas.current;
      if (!cv || !W) return;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
      }
      const ctx = cv.getContext('2d'), o = p.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hits = drawShips(ctx, m, W, H, { vessels: o.vessels, selected: o.vessel, track: o.track, dark: o.dark, filter: NO_FILTER, arrive: 1, lock: 1, unnamed: true });
    };
    const frame = () => {
      zoom.current = m.getZoom();
      layer.current?._update?.();
      paint.current();
    };
    const near = ({ x, y }, reach) => hits
      .filter((h) => String(h.v.mmsi) !== String(p.current.vessel.mmsi))
      .map((h) => [Math.hypot(h.x - x, h.y - y), h.v])
      .filter(([d]) => d < reach)
      .sort((a, b) => a[0] - b[0])[0]?.[1];
    m.on('move zoom viewreset', frame);
    m.on('resize', () => {
      layer.current?.getMaplibreMap?.()?.resize?.();
      frame();
    });
    m.on('mousemove', (e) => {
      const v = near(e.containerPoint, 12);
      m.getContainer().style.cursor = v ? 'pointer' : 'default';
      m.getContainer().title = v ? v.name || String(v.mmsi) : '';
    });
    m.on('click', (e) => {
      const v = near(e.containerPoint, window.matchMedia('(pointer: coarse)').matches ? 24 : 14);
      if (v) p.current.onShip(v);
    });

    getSeamapStyle(dark).then((style) => {
      if (gone) return;
      layer.current = maplibreGL({ style, interactive: false, attributionControl: false, updateInterval: 0, padding: 0.1 }).addTo(m);
      const gl = layer.current.getMaplibreMap();
      gl.once('style.load', () => {
        applyChartLayerVisibility(gl, p.current.chartLayers);
        applyChartDepthUnits(gl, p.current.depthUnit);
      });
    }).catch(() => { if (!gone) setFailed(true); });

    const ro = new ResizeObserver(() => m.invalidateSize({ animate: false }));
    ro.observe(holder.current);
    paint.current();
    return () => {
      gone = true;
      ro.disconnect();
      m.remove();
      map.current = null;
      layer.current = null;
      paint.current = () => {};
    };
  }, [open, dark]);

  useEffect(() => {
    map.current?.setView([vessel.lat, vessel.lon], map.current.getZoom(), { animate: false });
  }, [vessel.lat, vessel.lon]);

  useEffect(() => paint.current(), [vessel, vessels, track]);

  if (!open) {
    return (
      <button type="button" className="tool inset-open" aria-label="Show minimap" title="Show minimap" onClick={() => setOpen(true)}>
        <MapIcon size={17} aria-hidden="true" />{!mobile && 'Minimap'}
      </button>
    );
  }
  return (
    <section className="inset surface" aria-label={`Minimap centred on ${vessel.name || vessel.mmsi}, north up`}>
      <div ref={holder} className="inset-map" />
      <canvas ref={canvas} className="inset-ships" aria-hidden="true" />
      {failed && <span className="inset-note" role="status">Chart didn't load</span>}
      <div className="inset-tools">
        <button type="button" className="icon-button" aria-label="Open full chart" title="Open full chart" onClick={onExpand}><Maximize2 size={15} /></button>
        <button type="button" className="icon-button" aria-label="Hide minimap" title="Hide minimap" onClick={() => setOpen(false)}><X size={16} /></button>
      </div>
      <div className="inset-tools inset-zoom">
        <button type="button" className="icon-button" aria-label="Zoom minimap in" title="Zoom in" onClick={() => map.current?.zoomIn()}><Plus size={16} /></button>
        <button type="button" className="icon-button" aria-label="Zoom minimap out" title="Zoom out" onClick={() => map.current?.zoomOut()}><Minus size={16} /></button>
      </div>
      <span className="inset-credit"><a href="https://openwaters.io/charts/seamap/" target="_blank" rel="noreferrer">© Open Waters</a></span>
    </section>
  );
}
