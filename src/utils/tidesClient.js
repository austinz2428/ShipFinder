const TIDES_API_BASE = 'https://api.openwaters.io/tides';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const tideCache = new Map();

function roundCoord(val) {
  return Math.round(Number(val) * 20) / 20; // ~5 km bucket for polite caching
}

export async function fetchNearestTideData(lat, lon, units = 'feet', signal) {
  if (typeof lat !== 'number' || typeof lon !== 'number' || !Number.isFinite(lat) || !Number.isFinite(lon)) {
    return { status: 'error', message: 'No vessel coordinates available.' };
  }

  const key = `${roundCoord(lat)}:${roundCoord(lon)}:${units}`;
  const cached = tideCache.get(key);
  if (cached && (Date.now() - cached.fetchedAt) < CACHE_TTL_MS) {
    return cached.payload;
  }

  const now = new Date();
  const start = new Date(now.getTime() - 3 * 3600 * 1000).toISOString();
  const end = new Date(now.getTime() + 27 * 3600 * 1000).toISOString();
  const qs = `latitude=${encodeURIComponent(lat.toFixed(4))}&longitude=${encodeURIComponent(lon.toFixed(4))}&start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}&units=${encodeURIComponent(units)}`;

  try {
    const [extRes, timeRes] = await Promise.all([
      fetch(`${TIDES_API_BASE}/extremes?${qs}`, { signal }),
      fetch(`${TIDES_API_BASE}/timeline?${qs}`, { signal }),
    ]);

    if (extRes.status === 451 || timeRes.status === 451) {
      const payload = {
        status: 'restricted',
        message: 'Predictions for this Canadian station are restricted from redistribution by CHS.',
      };
      tideCache.set(key, { fetchedAt: Date.now(), payload });
      return payload;
    }

    if (!extRes.ok || !timeRes.ok) {
      return { status: 'error', message: 'Tide prediction unavailable for this location.' };
    }

    const [extData, timeData] = await Promise.all([extRes.json(), timeRes.json()]);
    const timeline = Array.isArray(timeData?.timeline) ? timeData.timeline : [];
    const extremes = Array.isArray(extData?.extremes) ? extData.extremes : [];

    if (!extData?.station || timeline.length < 2) {
      return { status: 'error', message: 'No nearby tide station found.' };
    }

    const payload = {
      status: 'ready',
      station: extData.station,
      datum: extData.datum || extData.station.chart_datum || 'MLLW',
      units: extData.units || units,
      distanceKm: typeof extData.distance === 'number' ? extData.distance : null,
      extremes,
      timeline,
    };

    tideCache.set(key, { fetchedAt: Date.now(), payload });
    return payload;
  } catch (err) {
    if (err?.name === 'AbortError') return null;
    return { status: 'error', message: 'Unable to reach tide service.' };
  }
}

export function formatStationTime(isoStr, timeZone) {
  if (!isoStr) return '—';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '—';
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
      ...(timeZone ? { timeZone } : {}),
    }).format(d);
  } catch {
    return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(d);
  }
}

export function formatDistance(distKm, units) {
  if (typeof distKm !== 'number' || !Number.isFinite(distKm)) return null;
  if (units === 'feet') {
    const mi = distKm * 0.621371;
    return mi < 10 ? `${mi.toFixed(1)} mi` : `${Math.round(mi)} mi`;
  }
  return distKm < 10 ? `${distKm.toFixed(1)} km` : `${Math.round(distKm)} km`;
}
