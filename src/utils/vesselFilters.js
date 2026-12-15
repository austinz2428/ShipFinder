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
 * Resolve a vessel timestamp into epoch milliseconds (or null if missing/invalid).
 */
export function getVesselTimestampMs(v) {
  if (!v) return null;
  let ts = v.last_updated_ts;
  if (!ts && v.last_updated) {
    ts = v.last_updated > 1e11 ? v.last_updated : v.last_updated * 1000;
  }
  if (!ts && v.time_utc) {
    const parsed = new Date(v.time_utc).getTime();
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
    const isMoving = (v.sog || 0) >= 0.5;

    let tier = 0;
    if (isGL && ageMs <= 1800000 && isMoving) tier = 6;       // Live (<30m) moving GL ship
    else if (isGL && ageMs <= 1800000) tier = 5;               // Live (<30m) GL ship
    else if (isGL && ageMs <= 86400000 && isMoving) tier = 4;  // Today (<24h) moving GL ship
    else if (ageMs <= 1800000 && isMoving) tier = 3;           // Live (<30m) moving global ship
    else if (isGL && ageMs <= 86400000) tier = 2;              // Today (<24h) GL ship
    else if (ageMs <= 86400000) tier = 1;                      // Today global ship

    const recencyBonus = ts ? Math.max(0, 1 - ageMs / (7 * 86400000)) : 0;
    const speedBonus = Math.min(0.2, ((v.sog || 0) / 100));
    const score = tier * 10 + recencyBonus + speedBonus;

    if (score > bestScore) {
      bestScore = score;
      best = v;
    }
  }

  return best || vessels[0];
}
