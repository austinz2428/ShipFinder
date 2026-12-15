import React, { useState, useEffect, useRef } from 'react';
import { aisClient } from './services/aisClient';
import TopBar from './components/hud/TopBar';
import LiveFleetSidebar from './components/hud/LiveFleetSidebar';
import VesselDetailDrawer from './components/hud/VesselDetailDrawer';
import TopographicalView from './components/viewport/TopographicalView';
import GlobalMapView from './components/viewport/GlobalMapView';
import { getVesselTimestampMs, isGreatLakesVessel, pickBestInitialVessel } from './utils/vesselFilters';

export default function App() {
  const userSelectedRef = useRef(false);
  const autoUpgradedToLiveRef = useRef(false);
  const [currentView, setCurrentView] = useState('map'); // 'map' | 'topo'
  const [vessels, setVessels] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [showDrawer, setShowDrawer] = useState(() => typeof window !== 'undefined' ? window.innerWidth >= 768 : true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const [latency, setLatency] = useState(82);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedMode, setFeedMode] = useState('CONNECTING');
  const [relayUrl, setRelayUrl] = useState(null);
  const [lastSyncTime, setLastSyncTime] = useState(null);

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

  const handleSelectVessel = (vessel, openDrawer = false) => {
    userSelectedRef.current = true;
    if (currentView !== 'map') {
      setCurrentView('map');
    }
    // Tag with focus timestamp so map flyTo re-triggers even for the same vessel
    setSelectedVessel(prev => ({
      ...vessel,
      _focusTs: Date.now()
    }));
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    if (!isMobile || openDrawer) {
      setShowDrawer(true);
    }
    if (isMobile) {
      setSidebarCollapsed(true);
    }
  };

  const handleSwitchToTopographical = () => {
    setCurrentView('topo');
    setShowDrawer(false); // Close drawer so 3D fairway and Live Mini GPS screen are front & center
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
            setShowDrawer(false);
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
      />

      {/* 2. Main Fullscreen Workspace Layout */}
      <div className="flex-1 min-h-0 flex flex-row overflow-hidden relative">
        {/* Real Live Fleet Directory Sidebar */}
        <LiveFleetSidebar
          vessels={vessels}
          selectedVessel={selectedVessel}
          onSelectVessel={(v) => handleSelectVessel(v, true)}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Mobile Backdrop when Sidebar Open */}
        {!sidebarCollapsed && (
          <div
            className="sm:hidden fixed inset-0 bg-black/60 z-35 backdrop-blur-xs"
            onClick={() => setSidebarCollapsed(true)}
          />
        )}

        {/* Center: Full-Height Viewport */}
        <main className="flex-1 h-full min-h-0 relative overflow-hidden">
          {currentView === 'map' ? (
            <GlobalMapView
              vessels={vessels}
              selectedVessel={selectedVessel}
              onSelectVessel={(v) => handleSelectVessel(v, false)}
              onSwitchToTopographical={handleSwitchToTopographical}
              onOpenDrawer={() => setShowDrawer(true)}
              drawerOpen={showDrawer && Boolean(selectedVessel)}
              layers={layers}
              alerts={alerts}
            />
          ) : (
            <TopographicalView
              vessel={selectedVessel}
              allVessels={vessels}
              onReturnToGlobe={() => setCurrentView('map')}
              onToggleDrawer={() => setShowDrawer(prev => !prev)}
              showDrawer={showDrawer}
              layers={layers}
            />
          )}

          {/* Mobile Floating Fleet Button (shifts up above bottom card when a ship is selected) */}
          {sidebarCollapsed && currentView === 'map' && !showDrawer && (
            <button
              onClick={() => setSidebarCollapsed(false)}
              className={`sm:hidden absolute ${selectedVessel ? 'bottom-[118px]' : 'bottom-3'} left-3 z-25 bg-[#111317]/95 text-white border border-gray-700 px-3.5 py-1.5 rounded-full shadow-xl text-[11px] font-bold flex items-center gap-1.5 active:scale-95 transition-all`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>FLEET ({vessels.length.toLocaleString()})</span>
            </button>
          )}

          {/* Right Side / Bottom Sheet: Real Vessel Details Drawer */}
          {showDrawer && selectedVessel && (
            <VesselDetailDrawer
              vessel={selectedVessel}
              onClose={() => setShowDrawer(false)}
              onSwitchToTopographical={handleSwitchToTopographical}
              onCenterMap={handleSelectVessel}
              alerts={alerts}
            />
          )}
        </main>
      </div>
    </div>
  );
}
