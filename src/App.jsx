import React, { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { aisClient } from './services/aisClient';
import { logbook, useLogbook } from './services/logbook';
import { fetchVesselTrack } from './utils/vesselTracks';
import { NOW, dayOf, isDefault, isLatest, nameOf, rangeOf } from './utils/periods';
import { isGreatLakesVessel } from './utils/vesselFilters';
import { NO_FILTER, countInto, isFiltering } from './utils/filters';
import { createPlayer } from './utils/playback';
import { ageMs } from './utils/ship';
import { DEFAULT_CHART_LAYER_VISIBILITY } from './utils/seamapStyle';
import { portTraffic } from './utils/ports';
import { PORTS } from './data/ports';
import { REGION as SOO } from './utils/soo';
import { useMediaQuery, usePersisted, useSampled } from './hooks';
import ChartView from './components/chart/ChartView';
import PlaybackBar from './components/chart/PlaybackBar';
import ShipKey from './components/chart/ShipKey';
import { AlertsMenu, ChartMenu, NightButton } from './components/chart/Tools';
import Panel from './components/fleet/Panel';
import StatusMenu from './components/fleet/StatusMenu';
import { Toast } from './components/ui/controls';

const ShipView = lazy(() => import('./components/viewport/ShipView'));

const PortView = lazy(() => import('./components/port/PortView'));

const SAULT = PORTS.find((p) => p.id === 'sault');
// Over the approach below the locks, looking up both chambers towards Lake Superior
const LOCK_VIEW = { lat: 46.5029, lon: -84.3535, dist: 880, azimuth: 1.35, tilt: 0.42 };

const NONE = [];
const NO_TRACK = { status: 'idle', data: null };
const LOADING = { status: 'loading', data: null };
const isEmpty = (list) => list.length === 0;

/** Loads a track into `set`, unless it is no longer wanted by the time it arrives. */
function follow(mmsi, range, set) {
  const ctl = new AbortController();
  set(LOADING);
  fetchVesselTrack(mmsi, ctl.signal, range)
    .then((data) => { if (!ctl.signal.aborted) set({ status: data ? 'ready' : 'none', data }); })
    .catch(() => { if (!ctl.signal.aborted) set({ status: 'error', data: null }); });
  return () => ctl.abort();
}

function withFocus(v) {
  return { ...v, _focusTs: Date.now() };
}

export default function App() {
  const [vessels, setVessels] = useState(NONE);
  const [alerts, setAlerts] = useState(NONE);
  const [feed, setFeed] = useState({ mode: 'CONNECTING', latency: 0, lastSync: null });
  const [selected, setSelected] = useState(null);
  const [track, setTrack] = useState(NO_TRACK);
  const [past, setPast] = useState(NO_TRACK);
  const [asked, setAsked] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [scrub, setScrub] = useState(null);
  const [player, setPlayer] = useState(null);
  const [bounds, setBounds] = useState(null);
  const [view3D, setView3D] = useState(false);
  const [portId, setPortId] = useState(null);
  const [portFocus, setPortFocus] = useState(0);
  const [portView, setPortView] = useState(false);
  const [sooChart, setSooChart] = useState(false);
  const [details3D, setDetails3D] = useState(false);
  const [toast, setToast] = useState(null);

  const mobile = useMediaQuery('(max-width: 719px)');
  const [collapsed, setCollapsed] = useState(mobile);
  const [scope, setScope] = useState('view');
  const [filter, setFilter] = useState(NO_FILTER);
  const [keyOpen, setKeyOpen] = usePersisted('shipfinder_key_open', true);
  const [base, setBase] = usePersisted('shipfinder_chart', 'seamap');
  const [chartLayers, setChartLayers] = usePersisted('shipfinder_chart_layers', DEFAULT_CHART_LAYER_VISIBILITY);
  const [depthUnit, setDepthUnit] = usePersisted('shipfinder_units', 'ft');
  const [saved, setSaved] = usePersisted('shipfinder_saved_fleet', NONE);
  const [darkPref, setDarkPref] = usePersisted('shipfinder_dark_mode', window.matchMedia('(prefers-color-scheme: dark)').matches ? 1 : 0);
  const dark = Boolean(darkPref);
  const units = depthUnit === 'm' ? 'm' : 'ft';
  const searchRef = useRef(null);

  // Before paint, so the menus turn at once and never wait for the chart to redraw
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', dark);
    // The browser's own toolbar follows too
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', getComputedStyle(root).getPropertyValue('--paper').trim());
  }, [dark]);
  useEffect(() => setCollapsed(mobile), [mobile]);

  const toggleDark = () => {
    const flip = () => setDarkPref(dark ? 0 : 1);
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return flip();
    document.startViewTransition(() => flushSync(flip));
    return undefined;
  };

  useEffect(() => {
    aisClient.connect();
    return aisClient.subscribe((d) => {
      setVessels(d.vessels);
      setAlerts(d.alerts || NONE);
      setFeed((f) => (f.mode === d.feedMode && f.latency === d.latency && f.lastSync === d.lastSyncTime
        ? f : { mode: d.feedMode, latency: d.latency, lastSync: d.lastSyncTime }));
      setSelected((prev) => {
        if (!prev) return null;
        const next = d.vessels.find((v) => String(v.mmsi) === String(prev.mmsi));
        if (!next) return prev;
        const keepTrack = (prev.track?.length || 0) > (next.track?.length || 0);
        return { ...next, track: keepTrack ? prev.track : next.track, _focusTs: prev._focusTs };
      });
    });
  }, []);

  // One request per selected ship; the chart, details and 3D inset all share it.
  const selectedId = selected?.mmsi;
  useEffect(() => {
    if (!selectedId) {
      setTrack(NO_TRACK);
      return undefined;
    }
    return follow(selectedId, null, setTrack);
  }, [selectedId, attempt]);
  const segments = track.data?.segments || null;

  // The part of the ship's past being looked at. It belongs to that ship, so choosing another goes back to the last day.
  const period = asked && String(asked.mmsi) === String(selectedId) ? asked : NOW;
  const latest = isDefault(period);
  useEffect(() => {
    if (latest || !selectedId) {
      setPast(NO_TRACK);
      return undefined;
    }
    return follow(selectedId, rangeOf(period), setPast);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, latest, period.span, period.end, attempt]);
  const route = latest ? track : past.status === 'idle' ? LOADING : past;
  const changePeriod = (next) => {
    setPlayer(null);
    setAsked({ ...next, mmsi: selectedId });
    // The route is drawn on the chart, so that is where to look at it
    setView3D(false);
    setDetails3D(false);
    if (isDefault(next)) setSelected((v) => withFocus(v));
  };

  // Lists and counts work from a slower sample so rows hold still long enough to be chosen.
  const sampled = useSampled(vessels, 5000, isEmpty);
  const { inView, lakes, lakesAll, counts, lakeTotal } = useMemo(() => {
    const now = Date.now();
    const out = { inView: [], lakes: [], lakesAll: [], counts: { kinds: {}, speeds: {}, flags: {} }, lakeTotal: 0 };
    const wide = bounds && bounds.east - bounds.west >= 360;
    for (const v of sampled) {
      const lake = isGreatLakesVessel(v);
      if (lake) {
        out.lakeTotal++;
        out.lakesAll.push(v);
      }
      if (filter.maxAge && ageMs(v, now) > filter.maxAge) continue;
      const here = Boolean(bounds) && v.lat >= bounds.south && v.lat <= bounds.north && (wide || (((v.lon - bounds.west) % 360) + 360) % 360 <= bounds.east - bounds.west);
      if (!countInto(out.counts, v, filter, here)) continue;
      if (lake) out.lakes.push(v);
      if (here) out.inView.push(v);
    }
    return out;
  }, [sampled, bounds, filter]);

  const savedShips = useMemo(() => {
    if (!saved.length) return NONE;
    const live = new Map(sampled.map((v) => [String(v.mmsi), v]));
    return saved.map((s) => live.get(String(s.mmsi)) || s);
  }, [saved, sampled]);

  const portsOpen = scope === 'ports';
  const traffic = useMemo(() => (portsOpen ? portTraffic(sampled) : null), [portsOpen, sampled]);
  const port = (portsOpen && traffic.find((r) => r.port.id === portId)?.port) || null;
  // The Soo Locks tab is the live 3D scene with its board beside it, unless the chart was asked for
  const sooOpen = scope === 'soo', soo3D = sooOpen && !selected && !sooChart;
  const scene = view3D || portView || soo3D;
  const pickScope = (next) => {
    setScope(next);
    if (next !== 'soo') return;
    setSooChart(false);
    setCollapsed(false);
  };
  const center = useMemo(() => bounds && { lat: (bounds.north + bounds.south) / 2, lon: (bounds.east + bounds.west) / 2 }, [bounds]);
  // Choosing a ship or a port goes straight to its 3D scene; the chart is one step back from there
  const pickPort = useCallback((id) => {
    setSelected(null);
    setPortId(id);
    setPortView(Boolean(id));
    if (id) setCollapsed(window.matchMedia('(max-width: 719px)').matches);
  }, []);

  const select = useCallback((v) => {
    const placed = Number.isFinite(v.lat) && Number.isFinite(v.lon);
    setView3D(placed);
    setDetails3D(placed && !window.matchMedia('(max-width: 719px)').matches);
    setPortView(false);
    setSelected(withFocus(v));
    setCollapsed(window.matchMedia('(max-width: 719px)').matches);
  }, []);
  const deselect = useCallback(() => {
    setView3D(false);
    setDetails3D(false);
    setSelected(null);
  }, []);

  // The route plays on the chart, so this leaves 3D and gets the phone's sheet out of the way
  const play = () => {
    if (player) {
      player.toggle();
      return;
    }
    setView3D(false);
    setDetails3D(false);
    if (mobile) setCollapsed(true);
    setPlayer(createPlayer(route.data.path));
  };
  useEffect(() => () => player?.pause(), [player]);
  useEffect(() => setPlayer(null), [selectedId]);
  useEffect(() => { if (scene) setPlayer(null); }, [scene]);

  const say = (text) => setToast({ id: Date.now(), text });
  const dropShip = (mmsi) => setSaved((list) => list.filter((s) => String(s.mmsi) !== String(mmsi)));
  const keepShip = (ship) => {
    setSaved((list) => [ship, ...list.filter((s) => String(s.mmsi) !== String(ship.mmsi))]);
    logbook.saveShip(ship).catch((err) => { dropShip(ship.mmsi); say(err.message); });
  };
  const isSaved = selected ? saved.some((s) => String(s.mmsi) === String(selected.mmsi)) : false;
  const toggleSave = () => {
    if (!isSaved) {
      const { track: _t, _focusTs: _f, ...snapshot } = selected;
      keepShip(snapshot);
      setToast(null);
      return;
    }
    const before = saved, ship = before.find((s) => String(s.mmsi) === String(selected.mmsi));
    dropShip(ship.mmsi);
    logbook.removeShip(ship.mmsi).catch((err) => { setSaved(before); say(err.message); });
    setToast({ id: Date.now(), text: `${selected.name} removed from saved ships`, undo: () => keepShip(ship) });
  };

  const book = useLogbook();
  const loadBook = useCallback(() => { logbook.load().then((ships) => { if (ships) setSaved(ships); }); }, [setSaved]);
  useEffect(loadBook, [loadBook]);
  const deleteSighting = (s) => {
    logbook.removeSighting(s.id)
      .then(() => setToast({ id: Date.now(), text: `Sighting of ${s.ship.name || s.mmsi} deleted`, undo: () => logbook.putSighting(s).catch((err) => say(err.message)) }))
      .catch((err) => say(err.message));
  };
  /** Opens the ship on the chart with its route on the day it was seen. */
  const openSighting = async (s) => {
    let ship = vessels.find((v) => String(v.mmsi) === String(s.mmsi)) || { ...s.ship, last_updated: s.seen / 1000 };
    if (!Number.isFinite(ship.lat) || !Number.isFinite(ship.lon)) {
      // Not in the feed, and not placed when it was logged: its track that day is the last chance to find it
      const day = await fetchVesselTrack(s.mmsi, undefined, rangeOf(dayOf(s.seen))).catch(() => null);
      const last = day?.path[day.path.length - 1];
      if (!last) {
        say(`${s.ship.name || s.mmsi} isn’t in range now, and nobody heard it that day`);
        return;
      }
      ship = { ...ship, lat: last.lat, lon: last.lon };
    }
    setView3D(false);
    setDetails3D(false);
    setPortView(false);
    setPlayer(null);
    setAsked({ ...dayOf(s.seen), mmsi: s.mmsi });
    setSelected(withFocus(ship));
    setCollapsed(mobile);
  };
  const seen = useMemo(() => book.sightings.filter((s) => String(s.mmsi) === String(selectedId)), [book.sightings, selectedId]);

  const onBounds = useCallback((b) => setBounds(b), []);
  // The feed sends updates for the charted area only, except while every port's traffic is being counted.
  const everywhere = portsOpen && !portId;
  // In 3D that area is the one round the scene, wherever the chart was left.
  const eye = view3D ? selected : portView ? port : null;
  const eyeLat = eye ? Math.round(eye.lat * 10) / 10 : null, eyeLon = eye ? Math.round(eye.lon * 10) / 10 : null;
  useEffect(() => {
    if (!bounds) return undefined;
    const t = setTimeout(() => {
      if (soo3D) aisClient.setViewport(SOO);
      else if (eyeLat !== null) aisClient.setViewport({ minLat: eyeLat - 0.3, maxLat: eyeLat + 0.3, minLon: eyeLon - 0.5, maxLon: eyeLon + 0.5 });
      else aisClient.setViewport(everywhere || bounds.zoom <= 3 ? null : { minLat: bounds.south, maxLat: bounds.north, minLon: bounds.west, maxLon: bounds.east });
    }, 250);
    return () => clearTimeout(t);
  }, [bounds, everywhere, eyeLat, eyeLon, soo3D]);

  useEffect(() => {
    const onKey = (e) => {
      const typing = e.target.closest?.('input, textarea, [contenteditable]');
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !scene) {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === 'Escape' && !typing) {
        if (player) setPlayer(null);
        else if (view3D) {
          setView3D(false);
          setDetails3D(false);
        } else if (portView) setPortView(false);
        else if (selected) setSelected(null);
        else if (portsOpen) setPortId(null);
        else if (soo3D) setSooChart(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [view3D, selected, portView, portsOpen, scene, soo3D, player]);

  const insets = useMemo(() => (mobile
    ? { left: 0, top: 112, bottom: selected || port ? 206 : 128 }
    : { left: collapsed ? 0 : 392, top: 0, bottom: 0 }), [mobile, collapsed, Boolean(selected || port)]);
  const alert = selected ? alerts.find((a) => String(a.mmsi) === String(selected.mmsi)) : null;
  const clearFilters = useCallback(() => setFilter(NO_FILTER), []);
  const status = { ...feed, total: vessels.length, lakes: lakeTotal };
  const showPanel = !portView && (!view3D || details3D);

  return (
    <div className="app" data-view={scene ? '3d' : 'chart'}>
      <ChartView
        vessels={vessels} selected={selected} track={latest ? segments : route.data?.segments || null} past={!isLatest(period)}
        fit={!latest && route.status === 'ready' ? `${selectedId} ${period.span} ${period.end}` : null} sightings={seen} scrub={scrub} player={player} filter={filter}
        base={base} dark={dark} active={!scene} chartLayers={chartLayers} depthUnit={depthUnit} insets={insets}
        ports={traffic} port={selected ? null : sooOpen ? SAULT : port} portFocus={portFocus} onPort={pickPort} onSelect={select} onBounds={onBounds}
      />

      {view3D && selected && (
        <div className="scene">
          <Suspense fallback={<div className="scene-loading" role="status">Building the scene</div>}>
            <ShipView
              vessel={selected} vessels={vessels} track={segments} chartLayers={chartLayers} depthUnit={depthUnit} dark={dark} mobile={mobile}
              onClose={() => { setView3D(false); setDetails3D(false); }}
              onToggleDrawer={() => { setDetails3D((d) => !d); setCollapsed(false); }}
              showDrawer={details3D} onShip={(v) => setSelected(withFocus(v))}
            />
          </Suspense>
        </div>
      )}

      {portView && port && (
        <div className="scene">
          <Suspense fallback={<div className="scene-loading" role="status">Loading {port.name}</div>}>
            <PortView port={port} vessels={vessels} units={units} dark={dark} mobile={mobile} onClose={() => setPortView(false)} onShip={select} />
          </Suspense>
        </div>
      )}

      {soo3D && (
        <div className="scene">
          <Suspense fallback={<div className="scene-loading" role="status">Loading the Soo Locks</div>}>
            <PortView port={SAULT} focus={LOCK_VIEW} beside vessels={vessels} units={units} dark={dark} mobile={mobile} onClose={() => { setSooChart(true); if (mobile) setCollapsed(true); }} onShip={select} />
          </Suspense>
        </div>
      )}

      {showPanel && (
        <Panel
          all={vessels} inView={inView} lakes={lakes} lakesAll={lakesAll} saved={savedShips} scope={scope} onScope={pickScope}
          selected={selected} onSelect={select} collapsed={collapsed} onCollapse={setCollapsed} mobile={mobile}
          units={units} dark={dark} feed={status} filtered={isFiltering(filter)} onClearFilters={clearFilters} searchRef={searchRef}
          traffic={traffic} port={port} center={center} onPort={pickPort}
          portProps={{ onOpen3D: () => setPortView(true), onCenter: () => { setPortFocus((n) => n + 1); if (mobile) setCollapsed(true); } }}
          bookProps={{
            saved, onEntered: setSaved, onLoad: loadBook, onOpenSighting: openSighting,
            onLeave: (text) => { setSaved(NONE); say(text); },
          }}
          sooProps={{ chart: sooChart, onOpen3D: () => setSooChart(false) }}
          shipProps={{
            alert, saved: isSaved, track, route, period, onPeriod: changePeriod, onRetry: () => setAttempt((n) => n + 1),
            book: { saved, onEntered: setSaved, onDelete: deleteSighting, onShowDay: openSighting }, onBack: deselect, onToggleSave: toggleSave, onScrub: setScrub, player, onPlay: play,
            onCenter: () => { setPlayer(null); setView3D(false); setSelected((v) => withFocus(v)); if (mobile) setCollapsed(true); },
            onOpen3D: () => { setView3D(true); setDetails3D(false); },
          }}
        />
      )}

      {!scene && (
        <>
          <div className="tools">
            {mobile && <StatusMenu {...status} compact />}
            <ChartMenu base={base} onBase={setBase} layers={chartLayers} onLayers={setChartLayers} units={depthUnit} onUnits={setDepthUnit} />
            <AlertsMenu alerts={alerts} onPick={(a) => {
              const v = vessels.find((s) => String(s.mmsi) === String(a.mmsi));
              if (v) select(v);
              else setToast({ id: Date.now(), text: `${a.vessel} is no longer in range` });
            }} />
            <NightButton dark={dark} onToggle={toggleDark} />
          </div>
          {player
            ? <PlaybackBar player={player} name={selected.name || selected.mmsi} period={nameOf(period)} left={mobile || collapsed ? 0 : 384} onClose={() => setPlayer(null)} />
            : <ShipKey counts={counts} filter={filter} onFilter={setFilter} dark={dark} open={mobile || keyOpen} onOpen={setKeyOpen} mobile={mobile} />}
        </>
      )}
      <Toast toast={toast} onDone={() => setToast(null)} />
    </div>
  );
}
