import React, { useState, useEffect, useRef, useMemo } from 'react';
import { aisClient } from './services/aisClient';
import TopBar from './components/hud/TopBar';
import LiveFleetSidebar from './components/hud/LiveFleetSidebar';
import TopographicalView from './components/viewport/TopographicalView';
import GlobalMapView from './components/viewport/GlobalMapView';
import { getVesselTimestampMs, isGreatLakesVessel, pickBestInitialVessel } from './utils/vesselFilters';
import { fetchVesselTrack24h } from './utils/vesselTracks';

const SAVED_FLEET_KEY = 'shipfinder_saved_fleet';
const DARK_MODE_KEY = 'shipfinder_dark_mode';

function loadDarkMode() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(DARK_MODE_KEY) === '1';
  } catch {
    return false;
  }
}

function loadSavedFleet() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVED_FLEET_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v) => v && v.mmsi) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const userSelectedRef = useRef(false);
  const autoUpgradedToLiveRef = useRef(false);
  const [currentView, setCurrentView] = useState('map'); // 'map' | 'topo'
  const [vessels, setVessels] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [sidebarMode, setSidebarMode] = useState('list'); // 'list' | 'details'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const [trackState, setTrackState] = useState({ status: 'idle', data: null });
  const [latency, setLatency] = useState(82);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedMode, setFeedMode] = useState('CONNECTING');
  const [relayUrl, setRelayUrl] = useState(null);
  const [lastSyncTime, setLastSyncTime] = useState(null);
  const [savedFleet, setSavedFleet] = useState(() => loadSavedFleet());
  const [darkMode, setDarkMode] = useState(() => loadDarkMode());

  useEffect(() => {
    try {
      window.localStorage.setItem(DARK_MODE_KEY, darkMode ? '1' : '0');
    } catch {
      // Ignore storage quota errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', darkMode);
    }
    setLayers((prev) => (prev.aisDark === darkMode ? prev : { ...prev, aisDark: darkMode }));
  }, [darkMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_FLEET_KEY, JSON.stringify(savedFleet));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedFleet]);

  const savedMmsis = useMemo(
    () => new Set(savedFleet.map((v) => String(v.mmsi))),
    [savedFleet]
  );

  const handleToggleSaveVessel = (vessel) => {
    if (!vessel || !vessel.mmsi) return;
    const key = String(vessel.mmsi);
    setSavedFleet((prev) => {
      if (prev.some((v) => String(v.mmsi) === key)) {
        return prev.filter((v) => String(v.mmsi) !== key);
      }
      const snapshot = {
        mmsi: vessel.mmsi,
        imo: vessel.imo,
        name: vessel.name,
        type: vessel.type,
        flag: vessel.flag,
        flag_code: vessel.flag_code,
        lat: vessel.lat,
        lon: vessel.lon,
        sog: vessel.sog,
        cog: vessel.cog,
        heading: vessel.heading,
        length: vessel.length,
        width: vessel.width,
        draft: vessel.draft,
        destination: vessel.destination,
        eta: vessel.eta,
        lake: vessel.lake,
        strait: vessel.strait,
        nav_status: vessel.nav_status,
        time_utc: vessel.time_utc,
        last_updated: vessel.last_updated,
        is_great_lakes: vessel.is_great_lakes,
        source: vessel.source,
        station: vessel.station,
        to_bow: vessel.to_bow,
        to_stern: vessel.to_stern,
        to_port: vessel.to_port,
        to_starboard: vessel.to_starboard,
      };
      return [snapshot, ...prev];
    });
  };

  const [layers, setLayers] = useState({
    tracks: true,
    anchorage: true,
    aisDark: false,
    bathymetry: false,
    weather: false
  });

  // Connect to AIS client and subscribe to stream
  useEffect(() => {
    aisClient.connect();

    const unsubscribe = aisClient.subscribe((data) => {
      setVessels(data.vessels);
      if (data.alerts) {
        setAlerts(data.alerts);
      }
      if (data.latency) {
        setLatency(data.latency);
      }
      if (data.feedMode) {
        setFeedMode(data.feedMode);
      }
      if (data.relayUrl !== undefined) {
        setRelayUrl(data.relayUrl);
      }
      if (data.lastSyncTime) {
        setLastSyncTime(data.lastSyncTime);
      }

      // Pick live Great Lakes traffic on initial load; upgrade once when live stream wakes up
      setSelectedVessel((prev) => {
        const now = Date.now();
        if (prev) {
          if (!userSelectedRef.current && !autoUpgradedToLiveRef.current) {
            const prevTs = getVesselTimestampMs(prev) || 0;
            const prevIsFreshMover = prevTs > 0 && (now - prevTs) <= 300000 && (prev.sog || 0) >= 0.5;
            if (!prevIsFreshMover) {
              const liveGLMover = pickBestInitialVessel(
                data.vessels.filter(
                  (v) => isGreatLakesVessel(v) && (v.sog || 0) >= 0.5 && (now - (getVesselTimestampMs(v) || 0)) <= 300000
                ),
                now
              );
              if (liveGLMover) {
                autoUpgradedToLiveRef.current = true;
                return { ...liveGLMover, _focusTs: now };
              }
            } else {
              autoUpgradedToLiveRef.current = true;
            }
          }

          const updated = data.vessels.find((v) => String(v.mmsi) === String(prev.mmsi));
          if (!updated) return prev;
          const preservedTrack = (Array.isArray(updated.track) && updated.track.length >= (prev.track?.length || 0))
            ? updated.track
            : prev.track;
          return {
            ...updated,
            ...(preservedTrack ? { track: preservedTrack } : {}),
            ...(prev._focusTs ? { _focusTs: prev._focusTs } : {})
          };
        }
        return pickBestInitialVessel(data.vessels, now);
      });
    });

    return () => unsubscribe();
  }, []);

  // Fetch real 24h voyage track from Open Waters once per selected vessel (shared by left pane + map + mini-GPS)
  useEffect(() => {
    const mmsi = selectedVessel?.mmsi;
    if (!mmsi) {
      setTrackState({ status: 'idle', data: null });
      return;
    }
    const controller = new AbortController();
    setTrackState({ status: 'loading', data: null });
    fetchVesselTrack24h(mmsi, controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) {
          setTrackState({ status: res ? 'ready' : 'none', data: res });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setTrackState({ status: 'error', data: null });
        }
      });
    return () => controller.abort();
  }, [selectedVessel?.mmsi]);

  const selectedTrackSegments = trackState.status === 'ready' ? trackState.data?.segments || null : null;
  const detailsOpenInSidebar = !sidebarCollapsed && sidebarMode === 'details' && Boolean(selectedVessel);

  const handleSelectVessel = (vessel, openDetails = true) => {
    userSelectedRef.current = true;
    if (currentView !== 'map') {
      setCurrentView('map');
    }
    // Tag with focus timestamp so map flyTo re-triggers even for the same vessel
    setSelectedVessel(() => ({
      ...vessel,
      _focusTs: Date.now()
    }));
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    if (openDetails) {
      setSidebarMode('details');
      setSidebarCollapsed(false);
    } else if (isMobile) {
      setSidebarCollapsed(true);
    } else {
      setSidebarMode('details');
      setSidebarCollapsed(false);
    }
  };

  const handleCenterMapOnVessel = (vessel) => {
    if (!vessel) return;
    if (currentView !== 'map') {
      setCurrentView('map');
    }
    setSelectedVessel(() => ({
      ...vessel,
      _focusTs: Date.now()
    }));
  };

  const handleOpenDetails = () => {
    setSidebarMode('details');
    setSidebarCollapsed(false);
  };

  const handleSwitchToTopographical = () => {
    setCurrentView('topo');
    setSidebarCollapsed(true); // Collapse unified left pane so 3D fairway and Live Mini GPS screen are front & center
  };

  return (
    <div className={`w-full h-full min-h-[100dvh] max-h-[100dvh] flex flex-col overflow-hidden font-mono ${
      layers.aisDark ? 'bg-[#14171d] text-[#e0e4ec]' : 'bg-[#e9eaec] text-[#111317]'
    }`}>
      {/* 1. Top Bar */}
      <TopBar
        currentView={currentView}
        onToggleView={(view) => {
          setCurrentView(view);
          if (view === 'topo') {
            setSidebarCollapsed(true);
          } else if (typeof window !== 'undefined' && window.innerWidth >= 768) {
            setSidebarCollapsed(false);
          }
        }}
        selectedVessel={selectedVessel}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        allVessels={vessels}
        onSelectVessel={(v) => handleSelectVessel(v, true)}
        alerts={alerts}
        latency={latency}
        feedMode={feedMode}
        relayUrl={relayUrl}
        lastSyncTime={lastSyncTime}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      {/* 2. Main Fullscreen Workspace Layout */}
      <div className="flex-1 min-h-0 flex flex-row overflow-hidden relative">
        {/* Unified Left Pane: Fleet Directory ↔ Ship Details */}
        <LiveFleetSidebar
          vessels={vessels}
          selectedVessel={selectedVessel}
          onSelectVessel={(v) => handleSelectVessel(v, true)}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          savedFleet={savedFleet}
          savedMmsis={savedMmsis}
          onToggleSaveVessel={handleToggleSaveVessel}
          sidebarMode={sidebarMode}
          onBackToList={() => setSidebarMode('list')}
          onSwitchToTopographical={handleSwitchToTopographical}
          onCenterMap={handleCenterMapOnVessel}
          alerts={alerts}
          trackState={trackState}
        />

        {/* Mobile Backdrop when Unified Left Pane Open */}
        {!sidebarCollapsed && (
          <div
            className="sm:hidden fixed inset-0 bg-black/60 z-[65] backdrop-blur-sm"
            onClick={() => setSidebarCollapsed(true)}
          />
        )}

        {/* Full-Width Map / 3D Viewport */}
        <main className="flex-1 h-full min-h-0 relative overflow-hidden">
          {currentView === 'map' ? (
            <GlobalMapView
              vessels={vessels}
              selectedVessel={selectedVessel}
              selectedTrackSegments={selectedTrackSegments}
              onSelectVessel={(v) => handleSelectVessel(v, false)}
              onSwitchToTopographical={handleSwitchToTopographical}
              onOpenDrawer={handleOpenDetails}
              drawerOpen={detailsOpenInSidebar}
              layers={layers}
              alerts={alerts}
              isSavedVessel={selectedVessel ? savedMmsis.has(String(selectedVessel.mmsi)) : false}
              onToggleSaveVessel={handleToggleSaveVessel}
            />
          ) : (
            <TopographicalView
              vessel={selectedVessel}
              allVessels={vessels}
              trackSegments={selectedTrackSegments}
              onReturnToGlobe={() => {
                setCurrentView('map');
                if (typeof window !== 'undefined' && window.innerWidth >= 768) {
                  setSidebarCollapsed(false);
                }
              }}
              onToggleDrawer={() => {
                if (detailsOpenInSidebar) {
                  setSidebarCollapsed(true);
                } else {
                  setSidebarMode('details');
                  setSidebarCollapsed(false);
                }
              }}
              showDrawer={detailsOpenInSidebar}
              layers={layers}
            />
          )}

          {/* Mobile Floating Fleet Button (shifts cleanly above bottom card & respects safe area) */}
          {sidebarCollapsed && currentView === 'map' && (
            <button
              onClick={() => {
                setSidebarMode('list');
                setSidebarCollapsed(false);
              }}
              className={`sm:hidden fixed ${selectedVessel ? 'bottom-[calc(126px+env(safe-area-inset-bottom))]' : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'} left-2.5 z-[25] bg-[#111317]/95 text-white border border-gray-700 px-3.5 py-2 rounded-full shadow-xl text-[11px] font-bold flex items-center gap-1.5 active:scale-95 transition-all touch-manipulation`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Fleet ({vessels.length.toLocaleString()})</span>
            </button>
          )}
        </main>
      </div>
    </div>
  );
}
