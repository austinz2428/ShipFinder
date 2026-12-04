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
