import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Home, List, Minus, Navigation2, Plus, RotateCcw, RotateCw, X } from 'lucide-react';
import { createPortScene } from './scene/engine';
import { createTagger } from './scene/tags';
import { Popover } from '../ui/controls';
import ShipGlyph from '../ui/ShipGlyph';
import { isMooredVessel } from '../../utils/vesselFilters';
import { formatLength, dimensionsOf, speedOf, statusOf } from '../../utils/ship';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function PortView({ port, vessels, units, dark, mobile, onClose, onShip, beside = false, focus = null }) {
  const canvas = useRef(null);
  const tags = useRef(new Map());
  const needle = useRef(null);
  const api = useRef(null);
  const live = useRef(vessels);
  live.current = vessels;
  const [state, setState] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  const [places, setPlaces] = useState([]);
  const [shown, setShown] = useState([]);
  const [estimated, setEstimated] = useState(0);
  const [winter, setWinter] = useState(null);
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    const ctl = new AbortController();
    // A fresh canvas each time: a disposed WebGL context cannot be reused
    const cv = document.createElement('canvas');
    canvas.current.replaceChildren(cv);
    setState('loading');
    setPicked(null);
    const placeTags = createTagger({ tags, limit: mobile ? 8 : 18, onShown: setShown, left: () => (beside && !mobile ? 402 : 6) });
    const onLabels = (frame) => {
      if (needle.current) needle.current.style.transform = `rotate(${-frame.bearing}deg)`;
      placeTags(frame);
    };
    createPortScene({
      info: port, canvas: cv, dark, vessels: () => live.current, calm: calm(), mobile, signal: ctl.signal, focus, inset: () => (beside && !mobile ? 396 : 0),
      onReady: () => { if (!ctl.signal.aborted) setState('ready'); }, onLabels,
    }).then((s) => {
      if (!s) return;
      if (ctl.signal.aborted) { s.dispose(); return; }
      api.current = s;
      if (import.meta.env.DEV) window.__port = s;
      setPlaces(s.port.terminals);
      setEstimated(s.cranes.estimated);
      setWinter(s.winter);
    }).catch((e) => {
      if (ctl.signal.aborted) return;
      console.error(e);
      setState('error');
    });
    return () => {
      ctl.abort();
      api.current?.dispose();
      api.current = null;
    };
  }, [port.id, dark, mobile, attempt]);

  // The keys work as soon as the view opens
  useEffect(() => { if (!beside) canvas.current.focus({ preventScroll: true }); }, [port.id, beside]);

  // Escape closes the ship card first, and only then the view
  useEffect(() => {
    if (!picked) return undefined;
    const key = (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      e.stopPropagation();
      setPicked(null);
      canvas.current.focus({ preventScroll: true });
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [picked]);

  const press = useRef(null);
  const pickShip = (v) => {
    setPicked(v.mmsi);
    api.current?.goToShip(v.mmsi);
  };
  const onKeyDown = (e) => {
    const s = api.current;
    if (!s || e.ctrlKey || e.metaKey || e.altKey) return;
    const act = {
      ArrowUp: () => s.pan(0, -1), ArrowDown: () => s.pan(0, 1), ArrowLeft: () => s.pan(-1, 0), ArrowRight: () => s.pan(1, 0),
      '+': () => s.zoom(0.7), '=': () => s.zoom(0.7), '-': () => s.zoom(1.4), q: () => s.turn(-0.5), e: () => s.turn(0.5), Home: () => s.home(),
    }[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (act) {
      e.preventDefault();
      act();
    }
  };
  const tag = (id) => (el) => { if (el) tags.current.set(id, el); else tags.current.delete(id); };
  const ship = picked && vessels.find((v) => v.mmsi === picked);

  return (
    <section className="harbour" data-beside={beside || undefined} aria-label={`${port.name} in 3D`}>
      <div
        ref={canvas}
        className="harbour-canvas"
        tabIndex={0}
        role="application"
        aria-label={`${port.name} in 3D. Arrow keys move, plus and minus zoom, Q and E turn, Home returns to the first view.`}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => { press.current = { x: e.clientX, y: e.clientY }; }}
        onClick={(e) => {
          const p = press.current, box = canvas.current.getBoundingClientRect();
          if (!p || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 5) return;
          const v = api.current?.pick(e.clientX - box.left, e.clientY - box.top);
          if (v) pickShip(v);
          else setPicked(null);
        }}
      />
      {state === 'ready' && (
        <div className="harbour-tags">
          {places.map((t, i) => (
            <button key={t.name} ref={tag(`t${i}`)} type="button" tabIndex={-1} className="place-tag" onClick={() => api.current?.goTo(t.x, t.z, t.span)}><span>{t.name}</span></button>
          ))}
          {shown.map((v) => (
            <button key={v.mmsi} ref={tag(`s${v.mmsi}`)} type="button" tabIndex={-1} className="ship-tag" data-hero={v.mmsi === picked || undefined} onClick={() => pickShip(v)}>
              <span><ShipGlyph vessel={v} dark={dark} size={14} />{v.name || v.mmsi}</span>
            </button>
          ))}
        </div>
      )}

      <div className="fairway-top">
        <button type="button" className="tool" onClick={onClose}><ArrowLeft size={17} aria-hidden="true" />Chart</button>
        <span className="spacer" />
        {places.length > 0 && (
          <Popover label="Terminals" trigger={<><List size={17} aria-hidden="true" />Terminals</>} panelClass="places">
            {(close) => (
              <ul>
                {places.map((t) => <li key={t.name}><button type="button" onClick={() => { close(); api.current?.goTo(t.x, t.z, t.span); }}>{t.name}</button></li>)}
              </ul>
            )}
          </Popover>
        )}
      </div>

      {ship ? (
        <div className="harbour-ship surface" role="status">
          <button type="button" className="icon-button" aria-label="Close" onClick={() => setPicked(null)}><X size={17} /></button>
          <h2>{ship.name || ship.mmsi}</h2>
          <p>{[ship.type, formatLength(dimensionsOf(ship).length, units), isMooredVessel(ship) ? statusOf(ship) : `${speedOf(ship)?.toFixed(1) ?? '?'} kn`].filter(Boolean).join(', ')}</p>
          <button type="button" className="secondary" onClick={() => onShip(ship)}>Open ship</button>
        </div>
      ) : state !== 'error' && <h1 className="harbour-name">{port.name}</h1>}

      <div className="harbour-nav">
        <button type="button" className="tool" aria-label="Turn to face north" title="Turn to face north" onClick={() => api.current?.north()}><span ref={needle} className="needle"><Navigation2 size={17} /></span></button>
        <div className="zoom surface">
          <button type="button" aria-label="Turn left" title="Turn left" onClick={() => api.current?.turn(-0.6)}><RotateCw size={16} /></button>
          <button type="button" aria-label="Turn right" title="Turn right" onClick={() => api.current?.turn(0.6)}><RotateCcw size={16} /></button>
          <button type="button" aria-label="First view" title="First view" onClick={() => api.current?.home()}><Home size={16} /></button>
          <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => api.current?.zoom(0.6)}><Plus size={17} /></button>
          <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => api.current?.zoom(1.65)}><Minus size={17} /></button>
        </div>
      </div>
      <p className="credit">© OpenStreetMap, OpenMapTiles.{estimated > 0 && ` ${estimated} ${estimated === 1 ? 'crane' : 'cranes'} estimated.`}{winter?.snow > 0 && ' Snow cover from Open-Meteo.'}{winter?.ice > 0.05 && ' Ice estimated from recent temperatures.'}</p>

      {state === 'loading' && <div className="harbour-wait" role="status">Loading {port.name}</div>}
      {state === 'error' && (
        <div className="harbour-wait" role="alert">
          <p>{port.name} couldn’t be loaded.</p>
          <button type="button" className="secondary" onClick={() => setAttempt((a) => a + 1)}>Try again</button>
        </div>
      )}
    </section>
  );
}
