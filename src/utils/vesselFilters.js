export const UNDERWAY_MAX_AGE_MS = 30 * 60 * 1000;
export const UNDERWAY_SNAPSHOT_MAX_AGE_MS = 45 * 60 * 1000;
export const GL_MOORED_MAX_AGE_MS = 24 * 3600 * 1000;
export const GLOBAL_MOORED_MAX_AGE_MS = 36 * 3600 * 1000;

/**
 * Determine whether a vessel record is within the Great Lakes or St. Lawrence Seaway.
 */
export function isGreatLakesVessel(v) {
  if (!v) return false;
  if (v.is_great_lakes || v.strait === 'Great Lakes' || v.lake) return true;
  const { lat, lon } = v;
  if (typeof lat !== 'number' || typeof lon !== 'number') return false;
  const inBasin = lat >= 41.0 && lat <= 49.5 && lon >= -93.0 && lon <= -76.0;
  const inSeaway = lat >= 44.5 && lat <= 48.5 && lon > -76.0 && lon <= -69.8;
  return inBasin || inSeaway;
}

/**
 * Return true when a vessel is stationary (moored, anchored, aground, or < 0.5 kn).
 */
export function isMooredVessel(v) {
  if (!v) return false;
  const nav = String(v.nav_status || '').toLowerCase();
  if (nav.includes('moor') || nav.includes('anchor') || nav.includes('aground')) return true;
  const sog = Number(v.sog ?? 0);
  return !Number.isFinite(sog) || sog < 0.5;
}

/**
 * Resolve a vessel's authentic AIS report timestamp into epoch milliseconds (or null).
 */
export function getVesselTimestampMs(v) {
  if (!v) return null;
  let ts = v.reported_ts || v.last_updated_ts;
  if (!ts && v.last_updated) {
    ts = v.last_updated > 1e11 ? v.last_updated : v.last_updated * 1000;
  }
  if (!ts && v.time_utc) {
    const raw = String(v.time_utc).trim();
    let parsed = new Date(raw).getTime();
    if (!Number.isFinite(parsed)) {
      const cleaned = raw.replace(' UTC', 'Z').replace(' +0000', 'Z').replace(' ', 'T');
      parsed = new Date(cleaned).getTime();
    }
    if (Number.isFinite(parsed) && parsed > 0) ts = parsed;
  }
  return typeof ts === 'number' && Number.isFinite(ts) && ts > 0 ? ts : null;
}

/**
 * Return human-readable freshness info for a vessel's last position report.
 */
export function getPingAge(v, { compact = false } = {}) {
  const ts = getVesselTimestampMs(v);
  if (!ts) {
    return { label: compact ? 'Recent' : 'Time unavailable', isRecent: false };
  }
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) {
    return { label: compact ? `${diffSec}s` : `${diffSec}s ago`, isRecent: true };
  }
  if (diffSec < 3600) {
    const mins = Math.floor(diffSec / 60);
    return { label: compact ? `${mins}m` : `${mins}m ago`, isRecent: mins < 15 };
  }
  if (diffSec < 86400) {
    const hrs = Math.floor(diffSec / 3600);
    return { label: compact ? `${hrs}h` : `${hrs}h ago`, isRecent: false };
  }
  const days = Math.floor(diffSec / 86400);
  return { label: compact ? `${days}d` : `${days}d ago`, isRecent: false };
}

/**
 * Return true if the vessel reported within the given maximum age window (ms).
 */
export function isRecentVessel(v, maxAgeMs = 3600000, now = Date.now()) {
  const ts = getVesselTimestampMs(v);
  return Boolean(ts && (now - ts) <= maxAgeMs);
}

/**
 * Return true if a vessel's position is considered reliable:
 * underway vessels must be fresh (<= underwayMaxAgeMs); moored vessels stay valid longer.
 */
export function isVesselPositionAccurate(
  v,
  { underwayMaxAgeMs = UNDERWAY_MAX_AGE_MS, mooredMaxAgeMs = GLOBAL_MOORED_MAX_AGE_MS, now = Date.now() } = {}
) {
  const ts = getVesselTimestampMs(v);
  if (!ts) return false;
  const ageMs = now - ts;
  if (isMooredVessel(v)) return ageMs <= mooredMaxAgeMs;
  return ageMs <= underwayMaxAgeMs;
}

/**
 * Choose the best initial vessel to focus on page load (prefer live moving Great Lakes traffic).
 */
export function pickBestInitialVessel(vessels, now = Date.now()) {
  if (!Array.isArray(vessels) || vessels.length === 0) return null;

  let best = null;
  let bestScore = -1;

  for (const v of vessels) {
    if (!v || !v.mmsi) continue;
    const ts = getVesselTimestampMs(v) || 0;
    const ageMs = ts ? Math.max(0, now - ts) : Number.MAX_SAFE_INTEGER;
    const isGL = isGreatLakesVessel(v);
    const isMoving = !isMooredVessel(v);

    // Never auto-pick stale underway positions on load
    if (isMoving && ageMs > UNDERWAY_SNAPSHOT_MAX_AGE_MS) continue;

    let tier = 0;
    if (isGL && ageMs <= UNDERWAY_MAX_AGE_MS && isMoving) tier = 6;  // Live (<30m) moving GL ship
    else if (isGL && ageMs <= UNDERWAY_MAX_AGE_MS) tier = 5;          // Live (<30m) GL ship
    else if (ageMs <= UNDERWAY_MAX_AGE_MS && isMoving) tier = 4;      // Live (<30m) moving global ship
    else if (isGL && ageMs <= GL_MOORED_MAX_AGE_MS) tier = 3;         // Recent moored GL ship
    else if (ageMs <= UNDERWAY_MAX_AGE_MS) tier = 2;                  // Live global moored ship
    else if (ageMs <= GLOBAL_MOORED_MAX_AGE_MS) tier = 1;             // Recent global moored ship

    const recencyBonus = ts ? Math.max(0, 1 - ageMs / (36 * 3600000)) : 0;
    const speedBonus = Math.min(0.2, ((v.sog || 0) / 100));
    const score = tier * 10 + recencyBonus + speedBonus;

    if (score > bestScore) {
      bestScore = score;
      best = v;
    }
  }

  return best || vessels[0];
}
