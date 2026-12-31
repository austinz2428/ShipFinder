const TRACK_CACHE_TTL_MS = 3 * 60 * 1000;
const EMPTY_CACHE_TTL_MS = 60 * 1000;
const trackCache = new Map();

function haversineNm(lat1, lon1, lat2, lon2) {
  const R_NM = 3440.065;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R_NM * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function parseTimestampMs(raw) {
  if (!raw) return NaN;
  const str = String(raw).trim();
  // Trim sub-millisecond nanoseconds so Safari / older engines parse reliably
  const normalized = str.replace(/(\.\d{3})\d+(Z|[+-]\d{2}:\d{2})$/, '$1$2');
  return new Date(normalized).getTime();
}

/** "Open Waters AIS (https://…). AISHub (https://…)" says who heard the ship; the first part is on every line. */
function creditsOf(attribution) {
  const seen = new Set();
  Object.values(attribution || {}).forEach((line) => {
    const own = String(line).replace(/^Open Waters AIS \([^)]*\)\.?\s*/, '').replace(/\s*\(https?:[^)]*\)/g, '').replace(/\.$/, '').trim();
    if (own) seen.add(own);
  });
  return [...seen];
}

/**
 * Fetch a vessel's simplified voyage track from Open Waters AIS: the last 24 hours, or the given range of up to a year.
 * Splits polyline segments at properties.breaks so signal gaps never draw straight lines across land.
 *
 * Always asked for by the browser and never kept on our server: some of the sources behind it don't allow
 * their positions to be passed on.
 */
export async function fetchVesselTrack(mmsi, signal, range = null) {
  if (!mmsi) return null;
  const iso = (ts) => new Date(Math.floor(ts / 60000) * 60000).toISOString().replace('.000Z', 'Z');
  const query = range ? `?from=${iso(range.from)}&to=${iso(range.to)}` : '';
  const key = `${mmsi}${query}`;
  const now = Date.now();
  const cached = trackCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const url = `https://ais.openwaters.io/v1/vessels/${encodeURIComponent(mmsi)}/track${query}`;
  const resp = await fetch(url, { signal });
  if (resp.status === 404 || resp.status === 204) {
    trackCache.set(key, { data: null, expiresAt: now + EMPTY_CACHE_TTL_MS });
    return null;
  }
  if (!resp.ok) {
    throw new Error(`Track HTTP ${resp.status}`);
  }

  const feature = await resp.json();
  const coords = feature?.geometry?.coordinates;
  const props = feature?.properties || {};
  if (!Array.isArray(coords) || coords.length === 0) {
    trackCache.set(key, { data: null, expiresAt: now + EMPTY_CACHE_TTL_MS });
    return null;
  }

  const breakSet = new Set(
    Array.isArray(props.breaks)
      ? props.breaks.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0 && n < coords.length)
      : []
  );

  const rawSog = Array.isArray(props.sog) ? props.sog : [];
  const rawTimes = Array.isArray(props.times) ? props.times : [];

  const segments = [];
  const series = [];
  const path = [];
  let currentSeg = [];
  let segIdx = 0;
  let distanceNm = 0;
  let sogSum = 0;
  let sogCount = 0;
  let sogMin = Infinity;
  let sogMax = -Infinity;

  for (let i = 0; i < coords.length; i++) {
    const pt = coords[i];
    if (!Array.isArray(pt) || pt.length < 2) continue;
    const lon = Number(pt[0]);
    const lat = Number(pt[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;

    if (breakSet.has(i) && currentSeg.length > 0) {
      segments.push(currentSeg);
      currentSeg = [];
      segIdx += 1;
    }

    if (currentSeg.length > 0) {
      const prev = currentSeg[currentSeg.length - 1];
      distanceNm += haversineNm(prev[0], prev[1], lat, lon);
    }
    currentSeg.push([lat, lon]);

    const tMs = parseTimestampMs(rawTimes[i]);
    const sVal = rawSog[i] !== null && rawSog[i] !== undefined ? Number(rawSog[i]) : NaN;
    const heard = Number.isFinite(sVal) && sVal >= 0 && sVal < 102;
    if (Number.isFinite(tMs)) path.push({ ts: tMs, lat, lon, sog: heard ? sVal : null, segIdx });
    if (heard) {
      sogSum += sVal;
      sogCount += 1;
      if (sVal < sogMin) sogMin = sVal;
      if (sVal > sogMax) sogMax = sVal;
      if (Number.isFinite(tMs)) {
        series.push({ ts: tMs, sog: sVal, segIdx, lat, lon });
      }
    }
  }
  if (currentSeg.length > 0) {
    segments.push(currentSeg);
  }

  const fromMs = parseTimestampMs(props.from) || (series[0]?.ts ?? NaN);
  const toMs = parseTimestampMs(props.to) || (series[series.length - 1]?.ts ?? NaN);

  const result = {
    mmsi: String(mmsi),
    credits: creditsOf(feature.attribution),
    segments,
    path,
    points: coords.length,
    breakCount: breakSet.size,
    distanceNm,
    fromTime: Number.isFinite(fromMs) ? fromMs : null,
    toTime: Number.isFinite(toMs) ? toMs : null,
    truncated: Boolean(props.truncated),
    sogStats: {
      min: sogCount > 0 ? sogMin : null,
      max: sogCount > 0 ? sogMax : null,
      avg: sogCount > 0 ? sogSum / sogCount : null,
      count: sogCount,
      series,
    },
  };

  trackCache.set(key, { data: result, expiresAt: now + TRACK_CACHE_TTL_MS });
  return result;
}
