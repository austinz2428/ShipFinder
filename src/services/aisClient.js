import { INITIAL_VESSELS, INITIAL_ALERTS } from '../data/mockVessels';
import {
  isGreatLakesVessel,
  isMooredVessel,
  getVesselTimestampMs,
  UNDERWAY_MAX_AGE_MS,
  UNDERWAY_SNAPSHOT_MAX_AGE_MS,
  GL_MOORED_MAX_AGE_MS,
  GLOBAL_MOORED_MAX_AGE_MS,
} from '../utils/vesselFilters';

const DEFAULT_RELAY_URL = 'https://shipfinder-relay.onrender.com';

class AISClientService {
  constructor() {
    this.vessels = new Map();
    this.alerts = [...INITIAL_ALERTS];
    this.listeners = new Set();
    this.connected = true;
    this.latency = 28;
    this.lastSyncTime = null;
    this.pollInterval = null;
    this.simInterval = null;
    this.pingInterval = null;
    this.hasPendingUpdates = false;
    this.batchTimer = null;
    this.ws = null;
    this.feedMode = 'CONNECTING'; // 'LIVE_RELAY' | 'CONNECTING' | 'CRON_SNAPSHOT'
    this.reconnectTimer = null;
    this.reconnectAttempts = 0;
    this.autoReconnect = true;
    this.windowListenersAttached = false;
    this.relayUrl = this.getSavedRelayUrl();
    this.pingStartTime = 0;
    this.currentViewport = null;
    this._lastSentViewportKey = null;

    // Initialize with baseline vessels
    INITIAL_VESSELS.forEach(v => {
      this.vessels.set(v.mmsi, { ...v, last_updated: Date.now() });
    });
  }

  getSavedRelayUrl() {
    if (typeof window === 'undefined') return DEFAULT_RELAY_URL;
    const stored = window.localStorage.getItem('shipfinder_relay_url');
    if (stored) return stored.trim();
    if (import.meta.env?.VITE_AIS_RELAY_URL) {
      return import.meta.env.VITE_AIS_RELAY_URL.trim();
    }
    if (this.isLocalHost()) {
      return `http://${window.location.hostname || 'localhost'}:8080`;
    }
    // Built-in Render URL: 100% automatic connection with zero copy-pasting!
    return DEFAULT_RELAY_URL;
  }

  saveRelayUrl(url) {
    if (typeof window === 'undefined') return;
    if (url) {
      window.localStorage.setItem('shipfinder_relay_url', url.trim());
      this.relayUrl = url.trim();
    } else {
      window.localStorage.removeItem('shipfinder_relay_url');
      this.relayUrl = DEFAULT_RELAY_URL;
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  getState() {
    return {
      vessels: Array.from(this.vessels.values()),
      alerts: this.alerts,
      connected: this.connected,
      latency: this.latency,
      lastSyncTime: this.lastSyncTime,
      feedMode: this.feedMode,
      relayUrl: this.relayUrl
    };
  }

  notify() {
    const data = this.getState();
    this.listeners.forEach(cb => {
      try {
        cb(data);
      } catch (e) {
        console.error('[AISClient] Listener error:', e);
      }
    });
  }

  scheduleBatchNotify() {
    if (this.batchTimer) return;
    this.batchTimer = setTimeout(() => {
      this.batchTimer = null;
      if (this.hasPendingUpdates) {
        this.hasPendingUpdates = false;
        this.notify();
      }
    }, 250);
  }

  isLocalHost() {
    if (typeof window === 'undefined') return true;
    const h = window.location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || h.startsWith('192.168.') || h.startsWith('10.');
  }

  connect() {
    // 1. Fetch initial static fleet snapshot immediately so UI renders in <1s
    this.fetchInitialSnapshot();

    // 2. Start dead-reckoning engine to smoothly advance moving ships
    this.startLiveSimulation();

    // 3. Attach auto-resume listeners for network reconnection & tab focus
    if (typeof window !== 'undefined' && !this.windowListenersAttached) {
      this.windowListenersAttached = true;
      window.addEventListener('online', () => {
        if (this.autoReconnect && (!this.ws || this.ws.readyState !== WebSocket.OPEN)) {
          this.connectCloudRelay(this.relayUrl || DEFAULT_RELAY_URL);
        }
      });
      window.addEventListener('focus', () => {
        if (this.autoReconnect && (!this.ws || this.ws.readyState !== WebSocket.OPEN)) {
          this.connectCloudRelay(this.relayUrl || DEFAULT_RELAY_URL);
        }
      });
    }

    // 4. Automatically connect to live cloud relay (Render / Railway / localhost)
    this.connectCloudRelay(this.relayUrl || DEFAULT_RELAY_URL);
  }

  startCronPolling() {
    if (this.pollInterval) clearInterval(this.pollInterval);
    this.pollInterval = setInterval(() => {
      if (this.feedMode === 'CRON_SNAPSHOT') {
        this.pollVessels();
      }
    }, 60000);
  }

  _resolveTimestampMs(v, fallbackNow) {
    return getVesselTimestampMs(v) || fallbackNow;
  }

  _pruneStaleFleet(now = Date.now()) {
    const underwayMaxMs = this.feedMode === 'LIVE_RELAY' ? UNDERWAY_MAX_AGE_MS : UNDERWAY_SNAPSHOT_MAX_AGE_MS;
    const glMooredCutoff = now - GL_MOORED_MAX_AGE_MS;
    const globalMooredCutoff = now - GLOBAL_MOORED_MAX_AGE_MS;
    const underwayCutoff = now - underwayMaxMs;

    let freshGlMoored = 0;
    let freshGlobalMoored = 0;
    for (const v of this.vessels.values()) {
      if (!isMooredVessel(v)) continue;
      const ts = getVesselTimestampMs(v) || 0;
      if (isGreatLakesVessel(v)) {
        if (ts >= glMooredCutoff) freshGlMoored++;
      } else if (ts >= globalMooredCutoff) {
        freshGlobalMoored++;
      }
    }

    for (const [mmsi, v] of this.vessels.entries()) {
      const ts = getVesselTimestampMs(v) || 0;
      if (!isMooredVessel(v)) {
        // Strictly remove outdated underway/moving positions on the water
        if (ts < underwayCutoff) this.vessels.delete(mmsi);
        continue;
      }
      if (isGreatLakesVessel(v)) {
        if (freshGlMoored >= 15 && ts < glMooredCutoff) this.vessels.delete(mmsi);
      } else if (freshGlobalMoored >= 500 && ts < globalMooredCutoff) {
        this.vessels.delete(mmsi);
      }
    }
  }

  _upsertVessels(list, mergeExisting = false, pruneStaleWhenFresh = false) {
    if (!Array.isArray(list) || list.length === 0) return 0;
    const now = Date.now();
    const underwayMaxMs = this.feedMode === 'LIVE_RELAY' ? UNDERWAY_MAX_AGE_MS : UNDERWAY_SNAPSHOT_MAX_AGE_MS;
    const underwayCutoff = now - underwayMaxMs;
    const glMooredCutoff = now - GL_MOORED_MAX_AGE_MS;
    const globalMooredCutoff = now - GLOBAL_MOORED_MAX_AGE_MS;
    let items = list;

    if (pruneStaleWhenFresh) {
      let freshGlMoored = 0;
      let freshGlobalMoored = 0;
      for (const v of list) {
        if (!v || !v.mmsi || !isMooredVessel(v)) continue;
        const ts = this._resolveTimestampMs(v, 0);
        if (isGreatLakesVessel(v)) {
          if (ts >= glMooredCutoff) freshGlMoored++;
        } else if (ts >= globalMooredCutoff) {
          freshGlobalMoored++;
        }
      }

      items = list.filter((v) => {
        if (!v || !v.mmsi) return false;
        const ts = this._resolveTimestampMs(v, 0);
        if (!isMooredVessel(v)) {
          return ts >= underwayCutoff;
        }
        if (isGreatLakesVessel(v)) {
          return freshGlMoored < 15 || ts >= glMooredCutoff;
        }
        return freshGlobalMoored < 500 || ts >= globalMooredCutoff;
      });
    }

    let count = 0;
    items.forEach((v) => {
      if (!v || !v.mmsi) return;
      const incomingTs = this._resolveTimestampMs(v, 0);
      const effectiveTs = incomingTs || now;

      if (mergeExisting) {
        const existing = this.vessels.get(v.mmsi);
        if (existing) {
          const existingTs = getVesselTimestampMs(existing) || 0;
          // Never overwrite a newer live position with an older snapshot/relay record
          if (existingTs > 0 && incomingTs > 0 && incomingTs + 1000 < existingTs) {
            const enriched = { ...existing };
            ['imo', 'call_sign', 'destination', 'eta', 'length', 'width', 'draft', 'flag'].forEach((k) => {
              if (!enriched[k] && v[k]) enriched[k] = v[k];
            });
            if (Array.isArray(v.track) && v.track.length > (enriched.track?.length || 0)) {
              enriched.track = v.track;
            }
            this.vessels.set(v.mmsi, enriched);
            return;
          }
          const merged = {
            ...existing,
            ...v,
            last_updated_ts: effectiveTs,
            reported_ts: effectiveTs,
            reported_lat: v.lat,
            reported_lon: v.lon,
          };
          this.vessels.set(v.mmsi, merged);
          count++;
          return;
        }
      }

      if (!isMooredVessel(v) && incomingTs && incomingTs < underwayCutoff) {
        return;
      }

      this.vessels.set(v.mmsi, {
        ...v,
        last_updated_ts: effectiveTs,
        reported_ts: effectiveTs,
        reported_lat: v.lat,
        reported_lon: v.lon,
      });
      count++;
    });
    return count;
  }

  async fetchInitialSnapshot() {
    const httpBase = this.relayUrl
      ? this.relayUrl.replace(/^wss?:\/\//i, (m) => m.toLowerCase().startsWith('wss') ? 'https://' : 'http://').replace(/\/ws\/?$/i, '').replace(/\/+$/, '')
      : (this.isLocalHost() ? `http://${window.location.hostname || 'localhost'}:8080` : '');

    // Locally, prefer the live local relay first so dev never serves an old repo public/vessels.json
    const sources = this.isLocalHost() && httpBase
      ? [`${httpBase}/api/vessels`, __SNAPSHOT_URL__, './fleet_snapshot.json']
      : [__SNAPSHOT_URL__, './fleet_snapshot.json', ...(httpBase ? [`${httpBase}/api/vessels`] : [])];

    for (const url of sources) {
      try {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timeoutId = controller ? setTimeout(() => controller.abort(), this.isLocalHost() ? 12000 : 3500) : null;
        const res = await fetch(`${url}?_t=${Date.now()}`, { signal: controller ? controller.signal : undefined });
        if (timeoutId) clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data) ? data : (data.vessels || []);
          if (list.length > 0) {
            const added = this._upsertVessels(list, false, true);
            console.log(`[AISClient] Loaded ${added.toLocaleString()} vessels from ${url}`);
            if (data.last_updated) {
              this.lastSyncTime = data.last_updated;
            }
            this.detectFleetAlerts();
            this.connected = true;
            this.hasPendingUpdates = true;
            this.scheduleBatchNotify();
            return;
          }
        }
      } catch (e) {
        // Continue to fallback source
      }
    }
  }

  async fetchGreatLakesFromRelay(targetUrl) {
    if (!targetUrl) return;
    try {
      const httpBase = targetUrl.replace(/^wss?:\/\//i, (m) => m.toLowerCase().startsWith('wss') ? 'https://' : 'http://').replace(/\/ws\/?$/i, '').replace(/\/+$/, '');
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;
      const res = await fetch(`${httpBase}/api/great-lakes?_t=${Date.now()}`, { signal: controller ? controller.signal : undefined });
      if (timeoutId) clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data) ? data : (data.vessels || []);
        if (list.length > 0) {
          const added = this._upsertVessels(list, true, false);
          console.log(`[AISClient] Synced ${added} Great Lakes & Seaway vessels from relay`);
          this.hasPendingUpdates = true;
          this.scheduleBatchNotify();
        }
      }
    } catch (e) {}
  }

  async pollVessels() {
    try {
      const res = await fetch(`${__SNAPSHOT_URL__}?_t=${Date.now()}`);
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data) ? data : (data.vessels || []);
        if (list.length > 0) {
          this._upsertVessels(list, true, true);
          if (data.last_updated) {
            this.lastSyncTime = data.last_updated;
          }
          this.detectFleetAlerts();
          this.connected = true;
          this.hasPendingUpdates = true;
          this.scheduleBatchNotify();
        }
      }
    } catch (e) {}
  }

  detectFleetAlerts() {
    const list = Array.from(this.vessels.values());
    if (list.length === 0) {
      this.alerts = [];
      return;
    }

    const detected = [];
    const seenMmsi = new Set();
    const now = Date.now();
    const maxAgeMs = 45 * 60 * 1000;

    for (const v of list) {
      if (!v || !v.mmsi || !v.name || seenMmsi.has(v.mmsi)) continue;
      const ts = getVesselTimestampMs(v);
      if (!ts || (now - ts) > maxAgeMs) continue; // only alert on fresh (<45m) AIS pings

      const sog = Number(v.sog || 0);
      const nav = String(v.nav_status || '').toLowerCase();
      const strait = String(v.strait || '');
      const type = String(v.type || '');
      const ageMins = Math.max(0, Math.floor((now - ts) / 60000));
      const areaLabel = v.lake || strait;

      // 1. Critical: Restricted manoeuvrability, not under command, or aground
      if (nav.includes('restricted') || nav.includes('not under command') || nav.includes('aground')) {
        seenMmsi.add(v.mmsi);
        detected.push({
          id: `alert-${v.mmsi}`,
          mmsi: v.mmsi,
          vessel: v.name,
          level: 'CRIT',
          title: 'Restricted maneuver',
          details: `${v.name} (${type || 'Commercial'}) reporting ${v.nav_status || 'restricted manoeuvrability'} in ${areaLabel || 'fairway'}.`,
          time: ageMins < 2 ? 'Just now' : `${ageMins}m ago`,
          ts,
          lat: v.lat,
          lon: v.lon,
          strait: areaLabel,
          sog
        });
      }
      // 2. Warning: Near-zero speed while explicitly underway in a designated fairway/strait
      else if (strait && strait !== 'High Seas' && sog < 0.6 && nav.includes('underway')) {
        seenMmsi.add(v.mmsi);
        detected.push({
          id: `alert-${v.mmsi}`,
          mmsi: v.mmsi,
          vessel: v.name,
          level: 'WARN',
          title: `Speed drop · ${sog.toFixed(1)} kn`,
          details: `${v.name} slowed or drifted at near-zero speed in ${areaLabel}.`,
          time: ageMins < 2 ? 'Just now' : `${ageMins}m ago`,
          ts,
          lat: v.lat,
          lon: v.lon,
          strait: areaLabel,
          sog
        });
      }
      // 3. Warning/Info: Rapid transit in congested fairway (> 16.5 kn & < 45 kn)
      else if (strait && strait !== 'High Seas' && sog > 16.5 && sog < 45.0 && (type.includes('Cargo') || type.includes('Tanker') || type.includes('Commercial'))) {
        seenMmsi.add(v.mmsi);
        detected.push({
          id: `alert-${v.mmsi}`,
          mmsi: v.mmsi,
          vessel: v.name,
          level: sog > 18.0 ? 'WARN' : 'INFO',
          title: `High speed · ${sog.toFixed(1)} kn`,
          details: `${v.name} transiting at high speed through ${areaLabel}.`,
          time: ageMins < 2 ? 'Just now' : `${ageMins}m ago`,
          ts,
          lat: v.lat,
          lon: v.lon,
          strait: areaLabel,
          sog
        });
      }
      // 4. Info: Active towing operations in a fairway
      else if (type.includes('Tug') && sog > 1.0 && strait && strait !== 'High Seas') {
        seenMmsi.add(v.mmsi);
        detected.push({
          id: `alert-${v.mmsi}`,
          mmsi: v.mmsi,
          vessel: v.name,
          level: 'INFO',
          title: `Towing ops · ${sog.toFixed(1)} kn`,
          details: `${v.name} actively operating in ${areaLabel}.`,
          time: ageMins < 2 ? 'Just now' : `${ageMins}m ago`,
          ts,
          lat: v.lat,
          lon: v.lon,
          strait: areaLabel,
          sog
        });
      }
    }

    const priority = { CRIT: 0, WARN: 1, INFO: 2 };
    detected.sort((a, b) => (priority[a.level] - priority[b.level]) || (b.ts - a.ts));
    this.alerts = detected.slice(0, 8);
  }

  setViewport(bounds) {
    if (!bounds || typeof bounds.minLat !== 'number') {
      this.currentViewport = null;
    } else {
      this.currentViewport = {
        minLat: Number(bounds.minLat.toFixed(3)),
        maxLat: Number(bounds.maxLat.toFixed(3)),
        minLon: Number(bounds.minLon.toFixed(3)),
        maxLon: Number(bounds.maxLon.toFixed(3)),
      };
    }
    this._sendViewport(false);
  }

  _sendViewport(force = false) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    const key = this.currentViewport
      ? `${this.currentViewport.minLat.toFixed(1)},${this.currentViewport.maxLat.toFixed(1)},${this.currentViewport.minLon.toFixed(1)},${this.currentViewport.maxLon.toFixed(1)}`
      : 'GLOBAL';
    if (!force && key === this._lastSentViewportKey) return;
    this._lastSentViewportKey = key;
    try {
      if (this.currentViewport) {
        this.ws.send(JSON.stringify({ type: 'VIEWPORT', ...this.currentViewport }));
      } else {
        this.ws.send(JSON.stringify({ type: 'VIEWPORT', clear: true }));
      }
    } catch (e) {}
  }

  wakeUpRelay(targetUrl) {
    if (!targetUrl || typeof window === 'undefined') return;
    try {
      let httpUrl = targetUrl.replace(/^wss?:\/\//i, (m) => m.toLowerCase().startsWith('wss') ? 'https://' : 'http://').replace(/\/ws\/?$/i, '');
      fetch(`${httpUrl}/health`, { mode: 'cors' }).catch(() => {});
    } catch (e) {}
  }

  connectCloudRelay(targetUrl) {
    if (!targetUrl && this.isLocalHost()) {
      targetUrl = `http://${window.location.hostname || 'localhost'}:8080`;
    }
    if (!targetUrl) {
      targetUrl = DEFAULT_RELAY_URL;
    }

    this.saveRelayUrl(targetUrl);
    this.autoReconnect = true;

    // Normalize URL to wss:// or ws://
    let wsUrl = targetUrl.trim();
    if (wsUrl.startsWith('http://')) {
      wsUrl = wsUrl.replace('http://', 'ws://');
    } else if (wsUrl.startsWith('https://')) {
      wsUrl = wsUrl.replace('https://', 'wss://');
    } else if (!wsUrl.startsWith('ws://') && !wsUrl.startsWith('wss://')) {
      wsUrl = `wss://${wsUrl}`;
    }
    if (!wsUrl.endsWith('/ws')) {
      wsUrl = wsUrl.replace(/\/+$/, '') + '/ws';
    }

    // Cancel any pending reconnect timer
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    // Close any previous socket cleanly without triggering its onclose reconnect loop
    if (this.ws) {
      try {
        this.ws.onclose = null;
        this.ws.onerror = null;
        this.ws.close();
      } catch (e) {}
      this.ws = null;
    }

    // Indicate that we are connecting live
    this.feedMode = 'CONNECTING';
    this.hasPendingUpdates = true;
    this.scheduleBatchNotify();

    // Trigger HTTP health ping to wake up free-tier instance if sleeping
    this.wakeUpRelay(targetUrl);

    console.log('[AISClient] Auto-connecting to live cloud relay WebSocket:', wsUrl);

    try {
      const ws = new WebSocket(wsUrl);
      this.ws = ws;

      ws.onopen = () => {
        console.log('[AISClient] 🟢 Connected to Cloud Relay:', wsUrl);
        this.connected = true;
        this.feedMode = 'LIVE_RELAY';
        this.reconnectAttempts = 0;
        if (this.reconnectTimer) {
          clearTimeout(this.reconnectTimer);
          this.reconnectTimer = null;
        }
        this.hasPendingUpdates = true;
        this.scheduleBatchNotify();

        // Sync complete Great Lakes & St. Lawrence Seaway fleet immediately
        this.fetchGreatLakesFromRelay(targetUrl);

        // Apply active map viewport filter on server immediately after connect
        this._sendViewport(true);

        // Start ping/pong latency monitor
        if (this.pingInterval) clearInterval(this.pingInterval);
        this.pingInterval = setInterval(() => {
          if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.pingStartTime = Date.now();
            try {
              this.ws.send(JSON.stringify({ type: 'PING' }));
            } catch (e) {}
          }
        }, 10000);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);

          if (msg.type === 'PONG') {
            this.latency = Math.max(12, Date.now() - this.pingStartTime);
            this.hasPendingUpdates = true;
            this.scheduleBatchNotify();
            return;
          }

          if (msg.type === 'SNAPSHOT' && Array.isArray(msg.vessels)) {
            this._upsertVessels(msg.vessels, true, false);
            this._pruneStaleFleet();
            if (msg.alerts && Array.isArray(msg.alerts) && msg.alerts.length > 0) {
              this.alerts = msg.alerts;
            } else {
              this.detectFleetAlerts();
            }
            this.hasPendingUpdates = true;
            this.scheduleBatchNotify();
          } else if (msg.type === 'VESSEL_BATCH' && Array.isArray(msg.vessels)) {
            this._upsertVessels(msg.vessels, true, false);
            this._pruneStaleFleet();
            this.detectFleetAlerts();
            this.hasPendingUpdates = true;
            this.scheduleBatchNotify();
          } else if (msg.type === 'VESSEL_UPDATE' && msg.vessel?.mmsi) {
            this._upsertVessels([msg.vessel], true, false);
            this.hasPendingUpdates = true;
            this.scheduleBatchNotify();
          }
        } catch (e) {
          console.warn('[AISClient] Parse error:', e);
        }
      };

      ws.onclose = () => {
        if (this.pingInterval) clearInterval(this.pingInterval);

        if (this.autoReconnect) {
          this.reconnectAttempts = (this.reconnectAttempts || 0) + 1;
          const delay = Math.min(3000 * Math.pow(1.15, this.reconnectAttempts - 1), 6000);
          console.log(`[AISClient] Cloud Relay disconnected. Auto-reconnecting in ${Math.round(delay / 1000)}s (attempt ${this.reconnectAttempts})...`);
          this.feedMode = 'CONNECTING';
          this.hasPendingUpdates = true;
          this.scheduleBatchNotify();

          // Ensure static cron polling keeps fleet loaded as fallback
          this.startCronPolling();

          if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
          this.reconnectTimer = setTimeout(() => {
            if (this.autoReconnect) {
              this.connectCloudRelay(this.relayUrl || DEFAULT_RELAY_URL);
            }
          }, delay);
        } else {
          console.log('[AISClient] Cloud Relay disconnected by user.');
          this.feedMode = 'CRON_SNAPSHOT';
          this.startCronPolling();
          this.hasPendingUpdates = true;
          this.scheduleBatchNotify();
        }
      };

      ws.onerror = (err) => {
        console.warn('[AISClient] Cloud Relay connection error:', err);
      };
    } catch (e) {
      console.warn('[AISClient] WebSocket initiation error:', e);
      if (this.autoReconnect) {
        this.feedMode = 'CONNECTING';
        if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
        this.reconnectTimer = setTimeout(() => {
          if (this.autoReconnect) {
            this.connectCloudRelay(this.relayUrl || DEFAULT_RELAY_URL);
          }
        }, 3000);
      } else {
        this.feedMode = 'CRON_SNAPSHOT';
        this.startCronPolling();
      }
      this.hasPendingUpdates = true;
      this.scheduleBatchNotify();
    }
  }

  disconnectCloudRelay() {
    this.autoReconnect = false;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.onclose = null;
        this.ws.close();
      } catch (e) {}
      this.ws = null;
    }
    this.feedMode = 'CRON_SNAPSHOT';
    this.startCronPolling();
    this.hasPendingUpdates = true;
    this.scheduleBatchNotify();
  }

  startLiveSimulation() {
    if (this.simInterval) return;

    // Real-Time Short-Horizon Dead Reckoning Engine:
    // Projects ONLY genuinely live underway vessels (<= 3 min old) from their authentic
    // reported coordinates, clamped to <= 120s so ships stay accurate and never drift onto land.
    let lastPrune = Date.now();

    this.simInterval = setInterval(() => {
      const now = Date.now();

      if (now - lastPrune >= 30000) {
        lastPrune = now;
        this._pruneStaleFleet(now);
      }

      for (const v of this.vessels.values()) {
        if (isMooredVessel(v)) continue;

        const reportedTs = v.reported_ts || getVesselTimestampMs(v) || 0;
        const elapsedMs = now - reportedTs;
        // Never extrapolate stale underway vessels or drift past 120s beyond the true AIS fix
        if (!reportedTs || elapsedMs < 0 || elapsedMs > 180000) continue;

        const baseLat = typeof v.reported_lat === 'number' ? v.reported_lat : v.lat;
        const baseLon = typeof v.reported_lon === 'number' ? v.reported_lon : v.lon;
        if (typeof baseLat !== 'number' || typeof baseLon !== 'number') continue;

        const sog = Number(v.sog || 0);
        const course =
          typeof v.cog === 'number' && v.cog >= 0 && v.cog < 360
            ? v.cog
            : (typeof v.heading === 'number' && v.heading >= 0 && v.heading < 360 ? v.heading : 0);
        const radCourse = (course * Math.PI) / 180;

        // 1 Knot = 0.514444 meters/second; cap extrapolation at 120s from last real ping
        const clampedSec = Math.min(120, elapsedMs / 1000);
        const distanceM = sog * 0.514444 * clampedSec;
        const deltaLat = (distanceM * Math.cos(radCourse)) / 111320;
        const cosLat = Math.cos((baseLat * Math.PI) / 180);
        const deltaLon = cosLat !== 0 ? (distanceM * Math.sin(radCourse)) / (111320 * cosLat) : 0;

        v.lat = Number((baseLat + deltaLat).toFixed(6));
        v.lon = Number((baseLon + deltaLon).toFixed(6));
      }

      this.hasPendingUpdates = true;
      this.scheduleBatchNotify();
    }, 1000);
  }
}

export const aisClient = new AISClientService();
