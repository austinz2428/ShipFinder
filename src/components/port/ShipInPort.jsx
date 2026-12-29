import React, { useEffect, useRef, useState } from 'react';
import { createPortScene } from './scene/engine';
import { createTagger } from './scene/tags';
import ShipChrome from '../viewport/ShipChrome';
import InsetChart from '../viewport/InsetChart';
import ShipGlyph from '../ui/ShipGlyph';
import { VIEWS } from '../viewport/ships/camera';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const placeName = (s) => (s.port.open ? 'open water' : s.port.near ? `near ${s.port.near}` : '');
const capital = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/** One ship close up, in the drawn harbour it is in or, with a `live` port, in whatever lies around it. */
export default function ShipInPort({ port, vessel, vessels, track, chartLayers, depthUnit, dark, mobile, showDrawer, onToggleDrawer, onClose, onShip, onMissing }) {
  const canvas = useRef(null);
  const tags = useRef(new Map());
  const api = useRef(null);
  const live = useRef({});
  live.current = { vessel, vessels, showDrawer, onMissing };
  const [state, setState] = useState('loading');
  const [shown, setShown] = useState([]);
  const [places, setPlaces] = useState([]);
  const [estimated, setEstimated] = useState(0);
  const [winter, setWinter] = useState(null);
  const [spot, setSpot] = useState({ where: '', trouble: '' });
  const [redraw, setRedraw] = useState(0);
  const [view, setView] = useState('quarter');
  const viewNow = useRef(view);
  viewNow.current = view;

  useEffect(() => {
    const ctl = new AbortController(), cv = document.createElement('canvas');
    canvas.current.replaceChildren(cv);
    setState('loading');
    const inset = () => (live.current.showDrawer && !mobile ? 396 : 0);
    createPortScene({
      info: port, canvas: cv, dark, calm: calm(), mobile, signal: ctl.signal,
      vessels: () => {
        const { vessel: v, vessels: all } = live.current, id = String(v.mmsi);
        return all.some((o) => String(o.mmsi) === id) ? all : [...all, v];
      },
      hero: { id: () => String(live.current.vessel.mmsi), el: canvas.current, inset, view: () => viewNow.current },
      onReady: () => { if (!ctl.signal.aborted) setState('ready'); },
      onMissing: () => { if (!ctl.signal.aborted) live.current.onMissing(); },
      onStray: () => { if (!ctl.signal.aborted) setRedraw((n) => n + 1); },
      onLabels: createTagger({
        tags, limit: mobile ? 6 : 14, onShown: setShown, top: mobile ? 146 : 100, left: () => inset() + 6,
        skip: (v) => String(v.mmsi) === String(live.current.vessel.mmsi),
      }),
    }).then((s) => {
      if (!s) return;
      if (ctl.signal.aborted) { s.dispose(); return; }
      api.current = s;
      if (import.meta.env.DEV) window.__port = s;
      setPlaces(s.port.terminals);
      setEstimated(s.cranes.estimated);
      setWinter(s.winter);
      setSpot({ where: port.live && !s.port.lost ? placeName(s) : '', trouble: s.port.lost ? "The shoreline couldn't be loaded" : s.ashore ? 'No water is mapped at its reported position' : s.moved > 24 ? `Drawn on the nearest water, ${s.moved} m from its reported position` : '' });
    }).catch((e) => {
      if (ctl.signal.aborted) return;
      console.error(e);
      live.current.onMissing();
    });
    return () => {
      ctl.abort();
      api.current?.dispose();
      api.current = null;
    };
  }, [port.id, dark, mobile, redraw]);

  useEffect(() => { canvas.current.focus({ preventScroll: true }); }, [vessel.mmsi]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, [contenteditable]')) return;
      const next = VIEWS[Number(e.key) - 1];
      if (next) setView(next.value);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const where = port.live ? spot.where : `in ${port.name}`, title = [vessel.name || 'Ship', 'in 3D', where].filter(Boolean).join(' ').replace('3D open', '3D in open');
  const press = useRef(null);
  const tag = (id) => (el) => { if (el) tags.current.set(id, el); else tags.current.delete(id); };

  return (
    <section className="harbour fairway" aria-label={title}>
      <div
        ref={canvas}
        className="harbour-canvas"
        tabIndex={0}
        role="application"
        aria-label={`${title}. Arrow keys turn the view, plus and minus zoom, 1 to 4 change the angle.`}
        onPointerDown={(e) => { press.current = { x: e.clientX, y: e.clientY }; }}
        onClick={(e) => {
          const p = press.current, box = canvas.current.getBoundingClientRect();
          if (!p || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 5) return;
          const v = api.current?.pick(e.clientX - box.left, e.clientY - box.top);
          if (v && String(v.mmsi) !== String(vessel.mmsi)) onShip(v);
        }}
      />
      {state === 'ready' && (
        <div className="harbour-tags">
          {places.map((t, i) => <span key={t.name} ref={tag(`t${i}`)} className="place-tag"><span>{t.name}</span></span>)}
          {shown.map((v) => (
            <button key={v.mmsi} ref={tag(`s${v.mmsi}`)} type="button" tabIndex={-1} className="ship-tag" onClick={() => onShip(v)}>
              <span><ShipGlyph vessel={v} dark={dark} size={14} />{v.name || v.mmsi}</span>
            </button>
          ))}
        </div>
      )}
      <ShipChrome
        vessel={vessel} view={view} onView={setView} onClose={onClose} showDrawer={showDrawer} onToggleDrawer={onToggleDrawer}
        note={state === 'ready' && [port.live ? capital(spot.where) : port.name, spot.trouble].filter(Boolean).join('. ')}
      />
      <p className="credit">© OpenStreetMap, OpenMapTiles.{estimated > 0 && ` ${estimated} ${estimated === 1 ? 'crane' : 'cranes'} estimated.`}{winter?.snow > 0 && ' Snow cover from Open-Meteo.'}{winter?.ice > 0.05 && ' Ice estimated from recent temperatures.'}</p>
      <InsetChart vessel={vessel} vessels={vessels} track={track} chartLayers={chartLayers} depthUnit={depthUnit} dark={dark} mobile={mobile} onShip={onShip} onExpand={onClose} />
      {state === 'loading' && <div className="harbour-wait" role="status">Loading {port.name || 'the shoreline'}</div>}
    </section>
  );
}
