export const SEAMAP_STYLE_URL = 'https://tiles.openwaters.io/seamap/style.json';

let rawStyleCache = null;
let rawStylePromise = null;
let darkStyleCache = null;

export const CHART_LAYER_GROUPS = [
  {
    key: 'depths',
    label: 'Depths & contours',
    desc: 'Bathymetry shading, contours & soundings',
  },
  {
    key: 'aids',
    label: 'Buoys & lights',
    desc: 'Lateral/cardinal buoys, lights, sectors & racons',
  },
  {
    key: 'hazards',
    label: 'Lanes & hazards',
    desc: 'TSS shipping lanes, cables, rocks & restricted zones',
  },
  {
    key: 'harbors',
    label: 'Harbors & ferries',
    desc: 'Marinas, piers, dams, cranes & ferry routes',
  },
];

export const DEFAULT_CHART_LAYER_VISIBILITY = {
  depths: true,
  aids: true,
  hazards: true,
  harbors: true,
};

export const CHART_KEY_ITEMS = [
  { swatch: 'bg-red-500', label: 'Port / hazard marker', note: 'Red buoy, rock, or isolated danger' },
  { swatch: 'bg-emerald-500', label: 'Starboard / anchorage', note: 'Green buoy, marina, or permitted zone' },
  { swatch: 'bg-amber-400', label: 'Cardinal / special buoy', note: 'Safe-water direction or special area' },
  { swatch: 'bg-purple-500', label: 'TSS lanes / cables', note: 'Shipping lane arrows, pipelines & restricted' },
  { swatch: 'bg-sky-500', label: 'Depth bands & soundings', note: 'Lighter = shallower water, darker = deeper' },
];

const EXACT_GROUPS = {
  depths: new Set([
    'depth-shading', 'depth-areas', 'depth-hillshade', 'contour-lines',
    'contour-labels', 'soundings', 'hazard-depths', 'seabed', 'unsurveyed',
  ]),
  aids: new Set([
    'buoys', 'topmarks', 'lights', 'light-major', 'light-minor', 'lights-label',
    'fogsignals', 'sector-legs', 'sector-arc-casing', 'sector-arc',
    'sector-arc-obscured', 'radar-reflectors', 'radar-stations', 'radio_station',
    'racon-labels', 'landmarks',
  ]),
  hazards: new Set([
    'cables-pipes', 'restricted-areas', 'restricted-areas-stubs',
    'restricted-areas-label', 'restricted-areas-fill', 'restricted-areas-fill-pattern',
    'allowed-areas', 'allowed-areas-labels', 'hazard-areas-fill', 'hazard-areas',
    'isolated-dangers', 'rocks_outline', 'rocks', 'floating-barriers',
    'floating-barriers-label', 'obstructions', 'navigation-lines', 'navigation-tracks',
    'line_symbols', 'seamark-line-label',
  ]),
  harbors: new Set([
    'harhours', 'small-craft-facilities', 'ferry', 'pontoons', 'piles',
    'platforms', 'cranes', 'rescue-stations', 'shoreline-constructions',
    'water-pier', 'water-pier-area', 'water-dam', 'water-dam-area',
  ]),
};

export function getLayerGroup(layerId) {
  if (!layerId) return null;
  if (layerId.startsWith('TSS-')) return 'hazards';
  for (const [groupKey, idSet] of Object.entries(EXACT_GROUPS)) {
    if (idSet.has(layerId)) return groupKey;
  }
  return null;
}

export async function preloadSeamapStyle() {
  if (rawStyleCache) return rawStyleCache;
  if (rawStylePromise) return rawStylePromise;
  rawStylePromise = fetch(SEAMAP_STYLE_URL)
    .then((resp) => {
      if (!resp.ok) throw new Error(`Seamap style HTTP ${resp.status}`);
      return resp.json();
    })
    .then((json) => {
      rawStyleCache = json;
      return json;
    })
    .catch((err) => {
      rawStylePromise = null;
      throw err;
    });
  return rawStylePromise;
}

function buildEcdisDarkStyle(baseStyle) {
  const cloned = JSON.parse(JSON.stringify(baseStyle));
  const darkLandColors = {
    land_area: '#161f2b',
    'land-glacier': '#1e2c3d',
    'land-commercial': '#1d2736',
    'land-industrial': '#1b2430',
    'land-residential': '#19222f',
    'land-agriculture': '#162129',
    'land-waste': '#18202b',
    'land-park': '#142622',
    'land-garden': '#142622',
    'land-burial': '#162223',
    'land-leisure': '#152524',
    'land-rock': '#1c2430',
    'land-forest': '#13241f',
    'land-grass': '#142420',
    'land-vegetation': '#142420',
    'land-sand': '#24292e',
    'land-wetland': '#13252a',
  };

  for (const layer of cloned.layers || []) {
    const id = layer.id || '';
    const paint = layer.paint || {};

    // Deep midnight nautical water (replaces light-blue pattern tile)
    if (layer.type === 'background') {
      layer.paint = { ...paint, 'background-color': '#091829' };
      continue;
    }
    if (id === 'water-area' || id === 'water-area-river' || id === 'water-area-small') {
      const nextPaint = { ...paint };
      delete nextPaint['fill-pattern'];
      nextPaint['fill-color'] = id === 'water-area' ? '#0b2036' : '#0d2640';
      layer.paint = nextPaint;
      continue;
    }
    if (id === 'depth-shading') {
      layer.paint = { ...paint, 'color-relief-opacity': 0.32 };
      continue;
    }
    if (id === 'depth-areas') {
      layer.paint = { ...paint, 'fill-opacity': 0.28 };
      continue;
    }
    if (id === 'depth-hillshade') {
      layer.paint = {
        ...paint,
        'hillshade-exaggeration': 0.28,
        'hillshade-shadow-color': '#030812',
        'hillshade-highlight-color': '#1e4266',
      };
      continue;
    }
    if (id === 'contour-lines') {
      layer.paint = { ...paint, 'line-color': '#2b6cb0', 'line-opacity': 0.55 };
      continue;
    }
    if (id === 'contour-labels' || id === 'soundings') {
      layer.paint = {
        ...paint,
        'text-color': '#93c5fd',
        'text-halo-color': '#071320',
        'text-halo-width': 1.4,
      };
      continue;
    }
    if (id === 'land_outline') {
      layer.paint = { ...paint, 'line-color': '#35485e' };
      continue;
    }
    if (darkLandColors[id]) {
      const nextPaint = { ...paint };
      delete nextPaint['fill-pattern'];
      nextPaint['fill-color'] = darkLandColors[id];
      layer.paint = nextPaint;
      continue;
    }
    if (id === 'hillshade') {
      layer.paint = {
        ...paint,
        'hillshade-exaggeration': 0.22,
        'hillshade-shadow-color': '#090e15',
        'hillshade-highlight-color': '#2b394a',
      };
      continue;
    }
    if (id === 'water-pier-area' || id === 'water-dam-area') {
      layer.paint = { ...paint, 'fill-color': '#263242' };
      continue;
    }
    if (id === 'water-pier' || id === 'water-dam') {
      layer.paint = { ...paint, 'line-color': '#42556b' };
      continue;
    }
    // Mute building footprints & land roads while leaving IALA buoys/lights/TSS untouched
    if (id.startsWith('building')) {
      if (layer.type === 'fill') {
        layer.paint = { ...paint, 'fill-color': '#202b3a', 'fill-opacity': 0.85 };
      } else if (layer.type === 'line') {
        layer.paint = { ...paint, 'line-color': '#2d3b4f' };
      }
      continue;
    }
    if (id.includes('street-') || id.includes('transport-') || id.includes('tunnel-') || id.startsWith('bridge')) {
      if (layer.type === 'line' && !id.includes('outline')) {
        layer.paint = { ...paint, 'line-color': '#2c394b' };
      } else if (layer.type === 'line') {
        layer.paint = { ...paint, 'line-color': '#121923' };
      }
      continue;
    }
    if (layer.type === 'symbol' && id.startsWith('label-') && id !== 'label-water') {
      layer.paint = {
        ...paint,
        'text-color': '#94a3b8',
        'text-halo-color': '#0c131d',
        'text-halo-width': 1.4,
      };
      continue;
    }
    if (id === 'label-water' || id === 'sea-areas') {
      layer.paint = {
        ...paint,
        'text-color': '#7dd3fc',
        'text-halo-color': '#071320',
        'text-halo-width': 1.4,
      };
    }
  }
  return cloned;
}

export async function getSeamapStyle(isDark = false) {
  const base = await preloadSeamapStyle();
  if (!isDark) return base;
  if (!darkStyleCache) {
    darkStyleCache = buildEcdisDarkStyle(base);
  }
  return darkStyleCache;
}

export function getCachedSeamapStyleSync(isDark = false) {
  if (!rawStyleCache) return null;
  if (!isDark) return rawStyleCache;
  if (!darkStyleCache) darkStyleCache = buildEcdisDarkStyle(rawStyleCache);
  return darkStyleCache;
}

const SUBSCRIPT_MATCH = (tenthsExpr) => [
  'match',
  tenthsExpr,
  1, '\u200a\u2081',
  2, '\u200a\u2082',
  3, '\u200a\u2083',
  4, '\u200a\u2084',
  5, '\u200a\u2085',
  6, '\u200a\u2086',
  7, '\u200a\u2087',
  8, '\u200a\u2088',
  9, '\u200a\u2089',
  '',
];

function buildConvertedSoundingExpr(propName, unit) {
  const metersExpr = ['to-number', ['get', propName], 0];
  if (unit === 'ft') {
    const valExpr = ['*', metersExpr, 3.28084];
    return ['concat', ['to-string', ['round', valExpr]], ' ft'];
  }
  const factor = unit === 'fa' ? 0.546806649 : 1.0;
  const scaled = factor === 1.0 ? metersExpr : ['*', metersExpr, factor];
  const roundedTenths = ['round', ['*', scaled, 10]];
  const whole = ['floor', ['/', roundedTenths, 10]];
  const tenths = ['%', roundedTenths, 10];
  return [
    'concat',
    ['to-string', whole],
    SUBSCRIPT_MATCH(tenths),
  ];
}

function buildConvertedContourExpr(propName, unit) {
  const metersExpr = ['to-number', ['get', propName], 0];
  if (unit === 'ft') {
    return ['concat', ['to-string', ['round', ['*', metersExpr, 3.28084]]], ' ft'];
  }
  if (unit === 'fa') {
    const faRounded = ['/', ['round', ['*', ['*', metersExpr, 0.546806649], 10]], 10];
    return ['concat', ['to-string', faRounded], ' fa'];
  }
  return ['to-string', ['get', propName]];
}

/**
 * Update live Seamap vector chart depth soundings, contour labels, and hazard depths
 * directly on the MapLibre GL style so switching ft / m / fa updates the entire chart instantly.
 */
export function applyChartDepthUnits(gl, unit = 'ft') {
  if (!gl || typeof gl.getLayer !== 'function') return;
  const updates = [
    ['soundings', buildConvertedSoundingExpr('depth_m', unit)],
    ['contour-labels', buildConvertedContourExpr('depth_abs_m', unit)],
    ['hazard-depths', buildConvertedSoundingExpr('depth', unit)],
  ];
  for (const [layerId, expr] of updates) {
    try {
      if (gl.getLayer(layerId)) {
        gl.setLayoutProperty(layerId, 'text-field', expr);
      }
    } catch {
      // Ignore transient style load states
    }
  }
}

export function applyChartLayerVisibility(gl, visibility) {
  if (!gl || typeof gl.getStyle !== 'function') return;
  const styleLayers = gl.getStyle()?.layers;
  if (!Array.isArray(styleLayers)) return;
  for (const layer of styleLayers) {
    const groupKey = getLayerGroup(layer.id);
    if (!groupKey) continue;
    const isVisible = visibility?.[groupKey] !== false;
    try {
      gl.setLayoutProperty(layer.id, 'visibility', isVisible ? 'visible' : 'none');
    } catch {
      // Ignore layers that reject visibility updates during style transitions
    }
  }
}
