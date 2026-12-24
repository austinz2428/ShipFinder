const PORT_CACHE_TTL_MS = 10 * 60 * 1000;
const portCache = new Map();

const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

function lonToTileX(lon, z) {
  return ((lon + 180) / 360) * Math.pow(2, z);
}

function latToTileY(lat, z) {
  const rad = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * Math.pow(2, z);
}

function tileXToLon(x, z) {
  return (x / Math.pow(2, z)) * 360 - 180;
}

function tileYToLat(y, z) {
  const n = Math.PI - (2 * Math.PI * y) / Math.pow(2, z);
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}

function loadImage(url, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const onAbort = () => {
      img.src = '';
      reject(new DOMException('Aborted', 'AbortError'));
    };
    if (signal) signal.addEventListener('abort', onAbort, { once: true });
    img.onload = () => {
      if (signal) signal.removeEventListener('abort', onAbort);
      resolve(img);
    };
    img.onerror = () => {
      if (signal) signal.removeEventListener('abort', onAbort);
      reject(new Error(`Tile load failed: ${url}`));
    };
    img.src = url;
  });
}

async function fetchTileGridCanvas(urlBuilder, x0, y0, count, z, signal) {
  const tileSize = 256;
  const canvas = document.createElement('canvas');
  canvas.width = count * tileSize;
  canvas.height = count * tileSize;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  const tasks = [];
  for (let dy = 0; dy < count; dy++) {
    for (let dx = 0; dx < count; dx++) {
      const tx = x0 + dx;
      const ty = y0 + dy;
      tasks.push(
        loadImage(urlBuilder(z, tx, ty), signal)
          .then((img) => {
            ctx.drawImage(img, dx * tileSize, dy * tileSize, tileSize, tileSize);
            return true;
          })
          .catch(() => false)
      );
    }
  }
  const results = await Promise.all(tasks);
  return { canvas, ctx, loadedAny: results.some(Boolean) };
}

/**
 * Sample AWS Terrarium elevation tiles (meters) into a Float32Array grid covering `bounds`.
 */
async function fetchElevationGrid(bounds, gridRes, signal) {
  const elevZ = 13;
  const maxTile = Math.pow(2, elevZ) - 1;
  const xMin = Math.max(0, Math.floor(lonToTileX(bounds.minLon, elevZ)));
  const xMax = Math.min(maxTile, Math.floor(lonToTileX(bounds.maxLon, elevZ)));
  const yMin = Math.max(0, Math.floor(latToTileY(bounds.maxLat, elevZ)));
  const yMax = Math.min(maxTile, Math.floor(latToTileY(bounds.minLat, elevZ)));

  const tilesW = xMax - xMin + 1;
  const tilesH = yMax - yMin + 1;
  const demCanvas = document.createElement('canvas');
  demCanvas.width = tilesW * 256;
  demCanvas.height = tilesH * 256;
  const demCtx = demCanvas.getContext('2d', { willReadFrequently: true });

  const jobs = [];
  for (let ty = yMin; ty <= yMax; ty++) {
    for (let tx = xMin; tx <= xMax; tx++) {
      const url = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${elevZ}/${tx}/${ty}.png`;
      jobs.push(
        loadImage(url, signal)
          .then((img) => {
            demCtx.drawImage(img, (tx - xMin) * 256, (ty - yMin) * 256, 256, 256);
            return true;
          })
          .catch(() => false)
      );
    }
  }
  const ok = (await Promise.all(jobs)).some(Boolean);
  const out = new Float32Array(gridRes * gridRes);
  if (!ok) return out;

  const imgData = demCtx.getImageData(0, 0, demCanvas.width, demCanvas.height).data;
  const w = demCanvas.width;
  const h = demCanvas.height;

  for (let gy = 0; gy < gridRes; gy++) {
    const v = gy / (gridRes - 1);
    const lat = bounds.maxLat - v * (bounds.maxLat - bounds.minLat);
    const pyFloat = (latToTileY(lat, elevZ) - yMin) * 256;
    const py = Math.max(0, Math.min(h - 1, Math.round(pyFloat)));
    for (let gx = 0; gx < gridRes; gx++) {
      const u = gx / (gridRes - 1);
      const lon = bounds.minLon + u * (bounds.maxLon - bounds.minLon);
      const pxFloat = (lonToTileX(lon, elevZ) - xMin) * 256;
      const px = Math.max(0, Math.min(w - 1, Math.round(pxFloat)));
      const idx = (py * w + px) * 4;
      const elevM = imgData[idx] * 256 + imgData[idx + 1] + imgData[idx + 2] / 256 - 32768;
      out[gy * gridRes + gx] = Number.isFinite(elevM) ? Math.max(-5, Math.min(1800, elevM)) : 0;
    }
  }
  return out;
}

/**
 * Convert OSM standard tile water (#aad3df) into a clean alpha mask applied to satellite imagery.
 * Smooths out tiny 1–2px label speckles inside water basins while preserving real piers & seawalls.
 */
function buildMaskedTerrain(satCanvas, osmCanvas, gridRes) {
  const w = satCanvas.width;
  const h = satCanvas.height;
  const satCtx = satCanvas.getContext('2d', { willReadFrequently: true });
  const osmCtx = osmCanvas.getContext('2d', { willReadFrequently: true });

  const satData = satCtx.getImageData(0, 0, w, h);
  const osmPixels = osmCtx.getImageData(0, 0, w, h).data;
  const satPixels = satData.data;

  // Raw water mask: OSM water is exact RGB (170, 211, 223)
  const rawWater = new Uint8Array(w * h);
  let waterCount = 0;
  for (let i = 0; i < w * h; i++) {
    const p = i * 4;
    const dr = osmPixels[p] - 170;
    const dg = osmPixels[p + 1] - 211;
    const db = osmPixels[p + 2] - 223;
    const d2 = dr * dr + dg * dg + db * db;
    // Also detect lighter lake/reservoir blues occasionally rendered by OSM
    const isWater = d2 <= 220;
    rawWater[i] = isWater ? 1 : 0;
    if (isWater) waterCount++;
  }

  // Two-pass isolated speckle cleanup (removes stray buoy/text dots over harbor water while preserving piers)
  const cleanWater = new Uint8Array(rawWater);
  const scratch = new Uint8Array(rawWater.length);
  for (let pass = 0; pass < 2; pass++) {
    const src = pass === 0 ? rawWater : cleanWater;
    const dst = pass === 0 ? cleanWater : scratch;
    dst.set(src);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (src[idx] === 1) continue;
        let wn = 0;
        wn += src[idx - w - 1] + src[idx - w] + src[idx - w + 1];
        wn += src[idx - 1] + src[idx + 1];
        wn += src[idx + w - 1] + src[idx + w] + src[idx + w + 1];
        if (wn >= 5) dst[idx] = 1;
      }
    }
    if (pass === 1) cleanWater.set(scratch);
  }

  // Apply clean alpha mask + soft circular edge vignette so terrain fades naturally toward ocean horizon
  const cx = w / 2;
  const cy = h / 2;
  const maxR = Math.min(w, h) * 0.49;
  const fadeStart = maxR * 0.78;
  let landPixels = 0;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const p = i * 4;
      if (cleanWater[i] === 1) {
        satPixels[p + 3] = 0;
        continue;
      }
      landPixels++;
      // Gentle radial edge feather
      const dist = Math.hypot(x - cx, y - cy);
      let edgeAlpha = 1;
      if (dist > fadeStart) {
        edgeAlpha = Math.max(0, 1 - (dist - fadeStart) / (maxR - fadeStart));
      }
      // Subtle 1px shore feather where adjacent to water
      let nearWater = false;
      if (x > 0 && cleanWater[i - 1]) nearWater = true;
      else if (x < w - 1 && cleanWater[i + 1]) nearWater = true;
      else if (y > 0 && cleanWater[i - w]) nearWater = true;
      else if (y < h - 1 && cleanWater[i + w]) nearWater = true;
      const shoreAlpha = nearWater ? 0.72 : 1.0;

      satPixels[p + 3] = Math.round(255 * edgeAlpha * shoreAlpha);
    }
  }
  satCtx.putImageData(satData, 0, 0);

  // Downsample land/water mask to gridRes x gridRes for vertex height shaping
  const landMaskGrid = new Uint8Array(gridRes * gridRes);
  for (let gy = 0; gy < gridRes; gy++) {
    const py = Math.min(h - 1, Math.round((gy / (gridRes - 1)) * (h - 1)));
    for (let gx = 0; gx < gridRes; gx++) {
      const px = Math.min(w - 1, Math.round((gx / (gridRes - 1)) * (w - 1)));
      // Sample tiny 3x3 neighborhood so shoreline rises smoothly right up to the seawall
      let landHits = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const sx = Math.max(0, Math.min(w - 1, px + dx));
          const sy = Math.max(0, Math.min(h - 1, py + dy));
          if (cleanWater[sy * w + sx] === 0) landHits++;
        }
      }
      landMaskGrid[gy * gridRes + gx] = landHits >= 4 ? 1 : 0;
    }
  }

  return {
    terrainCanvas: satCanvas,
    landMaskGrid,
    landFraction: landPixels / (w * h),
    waterFraction: waterCount / (w * h),
  };
}

function parseHeightMeters(tags = {}) {
  if (tags.height) {
    const num = parseFloat(String(tags.height).replace(/[^0-9.]/g, ''));
    if (Number.isFinite(num) && num >= 2 && num <= 240) return num;
  }
  if (tags['building:levels']) {
    const levels = parseFloat(String(tags['building:levels']).replace(/[^0-9.]/g, ''));
    if (Number.isFinite(levels) && levels >= 1 && levels <= 65) return levels * 3.5;
  }
  const b = String(tags.building || '').toLowerCase();
  const mm = String(tags.man_made || '').toLowerCase();
  if (mm === 'silo' || b === 'silo') return 26;
  if (b === 'warehouse' || b === 'industrial' || b === 'hangar') return 11;
  if (b === 'shed' || b === 'garage' || b === 'kiosk' || b === 'roof') return 5;
  if (b === 'hotel' || b === 'apartments' || b === 'office') return 18;
  if (b === 'house' || b === 'residential' || b === 'detached') return 7.5;
  return 10;
}

function classifyBuildingKind(tags = {}) {
  const b = String(tags.building || '').toLowerCase();
  const mm = String(tags.man_made || '').toLowerCase();
  if (mm === 'silo' || b === 'silo') return 'silo';
  if (b === 'warehouse' || b === 'industrial' || b === 'hangar' || b === 'manufacture') return 'industrial';
  if (tags.amenity === 'ferry_terminal' || b === 'transportation' || b === 'terminal') return 'terminal';
  if (b === 'hotel' || b === 'office' || b === 'commercial' || b === 'retail') return 'commercial';
  if (b === 'house' || b === 'residential' || b === 'apartments' || b === 'detached') return 'residential';
  return 'commercial';
}

function isClosedWay(pts) {
  if (!Array.isArray(pts) || pts.length < 4) return false;
  const a = pts[0];
  const b = pts[pts.length - 1];
  return Math.abs(a.lat - b.lat) < 1e-6 && Math.abs(a.lon - b.lon) < 1e-6;
}

async function fetchOverpassPortFeatures(bounds, signal) {
  const s = bounds.minLat.toFixed(5);
  const w = bounds.minLon.toFixed(5);
  const n = bounds.maxLat.toFixed(5);
  const e = bounds.maxLon.toFixed(5);

  const query = `[out:json][timeout:10];(way["man_made"~"pier|quay|breakwater|jetty|groyne"](${s},${w},${n},${e});way["building"](${s},${w},${n},${e});node["man_made"="crane"](${s},${w},${n},${e});way["man_made"="crane"](${s},${w},${n},${e}););out geom 420;`;
  const body = new URLSearchParams({ data: query }).toString();

  let json = null;
  for (const endpoint of OVERPASS_ENDPOINTS) {
    const attemptCtrl = new AbortController();
    const timer = setTimeout(() => attemptCtrl.abort(), 9000);
    const onParentAbort = () => attemptCtrl.abort();
    if (signal) signal.addEventListener('abort', onParentAbort, { once: true });
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        signal: attemptCtrl.signal,
      });
      if (!resp.ok) continue;
      json = await resp.json();
      break;
    } catch (err) {
      if (signal?.aborted) throw err;
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener('abort', onParentAbort);
    }
  }

  if (!json) {
    return { piers: [], buildings: [], cranes: [], ok: false };
  }

  const piers = [];
  const buildings = [];
  const cranes = [];
  const elements = json?.elements || [];

  for (const el of elements) {
    const tags = el.tags || {};
    const mm = String(tags.man_made || '').toLowerCase();

    if (mm === 'crane') {
      if (el.type === 'node' && Number.isFinite(el.lat) && Number.isFinite(el.lon)) {
        cranes.push({ lat: el.lat, lon: el.lon });
      } else if (Array.isArray(el.geometry) && el.geometry.length > 0) {
        const avgLat = el.geometry.reduce((a, p) => a + p.lat, 0) / el.geometry.length;
        const avgLon = el.geometry.reduce((a, p) => a + p.lon, 0) / el.geometry.length;
        cranes.push({ lat: avgLat, lon: avgLon });
      }
      continue;
    }

    if (!Array.isArray(el.geometry) || el.geometry.length < 2) continue;

    if (mm === 'pier' || mm === 'quay' || mm === 'breakwater' || mm === 'jetty' || mm === 'groyne') {
      const widthRaw = tags.width ? parseFloat(String(tags.width).replace(/[^0-9.]/g, '')) : NaN;
      const defaultW = mm === 'breakwater' ? 9 : mm === 'quay' ? 12 : mm === 'jetty' ? 7 : 8;
      piers.push({
        type: mm,
        closed: isClosedWay(el.geometry),
        widthM: Number.isFinite(widthRaw) && widthRaw >= 2 && widthRaw <= 80 ? widthRaw : defaultW,
        points: el.geometry.map((p) => [p.lat, p.lon]),
      });
      continue;
    }

    if (tags.building && isClosedWay(el.geometry) && buildings.length < 320) {
      buildings.push({
        kind: classifyBuildingKind(tags),
        heightM: parseHeightMeters(tags),
        points: el.geometry.map((p) => [p.lat, p.lon]),
      });
    }
  }

  return {
    piers: piers.slice(0, 180),
    buildings,
    cranes: cranes.slice(0, 24),
    ok: true,
  };
}

async function fetchLayerPatch(zoom, x0, y0, count, gridRes, signal) {
  const bounds = {
    minLon: tileXToLon(x0, zoom),
    maxLon: tileXToLon(x0 + count, zoom),
    maxLat: tileYToLat(y0, zoom),
    minLat: tileYToLat(y0 + count, zoom),
  };

  const [satRes, osmRes, heightGrid] = await Promise.all([
    fetchTileGridCanvas(
      (z, tx, ty) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${ty}/${tx}`,
      x0, y0, count, zoom, signal
    ),
    fetchTileGridCanvas(
      (z, tx, ty) => `https://tile.openstreetmap.org/${z}/${tx}/${ty}.png`,
      x0, y0, count, zoom, signal
    ),
    fetchElevationGrid(bounds, gridRes, signal),
  ]);

  if (!satRes.loadedAny || !osmRes.loadedAny) return null;
  const masked = buildMaskedTerrain(satRes.canvas, osmRes.canvas, gridRes);

  let maxElevM = 0;
  let baseSeaElevM = Infinity;
  for (let i = 0; i < heightGrid.length; i++) {
    if (masked.landMaskGrid[i] === 1) {
      if (heightGrid[i] > maxElevM) maxElevM = heightGrid[i];
      if (heightGrid[i] < baseSeaElevM) baseSeaElevM = heightGrid[i];
    }
  }
  if (!Number.isFinite(baseSeaElevM)) baseSeaElevM = 0;
  const elevOffsetM = baseSeaElevM > 15 ? baseSeaElevM : 0;

  return {
    bounds,
    gridRes,
    elevOffsetM,
    maxElevM: Math.max(0, maxElevM - elevOffsetM),
    terrainCanvas: masked.terrainCanvas,
    landMaskGrid: masked.landMaskGrid,
    heightGrid,
    landFraction: masked.landFraction,
    hasLand: masked.landFraction > 0.015,
  };
}

/**
 * Fetch expanded two-tier real-world shoreline & elevation terrain around (lat, lon):
 *  - Inner high-res port patch: 3x3 tiles at z=15 (~2.8–3.4 km across, crisp piers/docks)
 *  - Outer regional horizon patch: 3x3 tiles at z=13 (~11–14 km across, seamless coastline/hills)
 *  - Plus Overpass OSM piers, buildings & gantry cranes inside the inner harbor.
 */
export async function fetchPortAndTerrainData(lat, lon, signal, onProgress = null) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;

  const zoom = 15;
  const cx = Math.floor(lonToTileX(lon, zoom));
  const cy = Math.floor(latToTileY(lat, zoom));
  const x0 = cx - 1;
  const y0 = cy - 1;
  const count = 3;

  const outerZoom = 13;
  const ox0 = Math.floor(lonToTileX(lon, outerZoom)) - 1;
  const oy0 = Math.floor(latToTileY(lat, outerZoom)) - 1;

  const cacheKey = `v2_${zoom}_${x0}_${y0}`;
  const now = Date.now();
  const cached = portCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    if (cached.data.osmLoaded) {
      return cached.data;
    }
    if (typeof onProgress === 'function') {
      onProgress(cached.data);
    }
    const retried = await fetchOverpassPortFeatures(cached.data.bounds, signal).catch(() => (
      { piers: [], buildings: [], cranes: [], ok: false }
    ));
    if (retried.ok) {
      const upgraded = {
        ...cached.data,
        piers: retried.piers,
        buildings: retried.buildings,
        cranes: retried.cranes,
        osmLoaded: true,
        hasLand: cached.data.hasLand || retried.piers.length > 0 || retried.buildings.length > 0,
        stats: {
          ...cached.data.stats,
          pierCount: retried.piers.length,
          buildingCount: retried.buildings.length,
          craneCount: retried.cranes.length,
        },
      };
      portCache.set(cacheKey, { data: upgraded, expiresAt: now + PORT_CACHE_TTL_MS });
      return upgraded;
    }
    return cached.data;
  }

  const innerBounds = {
    minLon: tileXToLon(x0, zoom),
    maxLon: tileXToLon(x0 + count, zoom),
    maxLat: tileYToLat(y0, zoom),
    minLat: tileYToLat(y0 + count, zoom),
  };

  // Launch Overpass in parallel immediately, without blocking satellite + DEM terrain
  const overpassPromise = fetchOverpassPortFeatures(innerBounds, signal).catch(() => (
    { piers: [], buildings: [], cranes: [], ok: false }
  ));

  // Fetch inner high-res port (3x3 @ z=15) and outer horizon coastline (3x3 @ z=13) in parallel
  const [innerPatch, outerPatch] = await Promise.all([
    fetchLayerPatch(zoom, x0, y0, count, 81, signal),
    fetchLayerPatch(outerZoom, ox0, oy0, 3, 65, signal).catch(() => null),
  ]);

  if (!innerPatch) return null;

  const elevOffsetM = innerPatch.elevOffsetM || outerPatch?.elevOffsetM || 0;
  const maxElevM = Math.max(innerPatch.maxElevM, outerPatch?.maxElevM || 0);

  const baseResult = {
    cacheKey,
    bounds: innerPatch.bounds,
    gridRes: innerPatch.gridRes,
    elevOffsetM,
    maxElevM,
    terrainCanvas: innerPatch.terrainCanvas,
    landMaskGrid: innerPatch.landMaskGrid,
    heightGrid: innerPatch.heightGrid,
    outerPatch: outerPatch && outerPatch.hasLand ? {
      ...outerPatch,
      elevOffsetM,
    } : null,
    piers: [],
    buildings: [],
    cranes: [],
    osmLoaded: false,
    hasLand: innerPatch.hasLand || Boolean(outerPatch?.hasLand),
    stats: {
      pierCount: 0,
      buildingCount: 0,
      craneCount: 0,
      maxElevM: Math.round(maxElevM),
    },
  };

  if (typeof onProgress === 'function' && baseResult.hasLand) {
    onProgress(baseResult);
  }

  const osmFeatures = await overpassPromise;
  const finalResult = {
    ...baseResult,
    piers: osmFeatures.piers,
    buildings: osmFeatures.buildings,
    cranes: osmFeatures.cranes,
    osmLoaded: Boolean(osmFeatures.ok),
    hasLand: baseResult.hasLand || osmFeatures.piers.length > 0 || osmFeatures.buildings.length > 0,
    stats: {
      ...baseResult.stats,
      pierCount: osmFeatures.piers.length,
      buildingCount: osmFeatures.buildings.length,
      craneCount: osmFeatures.cranes.length,
    },
  };

  portCache.set(cacheKey, {
    data: finalResult,
    expiresAt: Date.now() + (finalResult.osmLoaded ? PORT_CACHE_TTL_MS : 2 * 60 * 1000),
  });
  return finalResult;
}
