// Layer query order: highest priority (clickable point icons) first, then lines/areas, then bathymetry.
export const SEAMARK_POINT_LAYERS = [
  'buoys',
  'topmarks',
  'lights',
  'light-major',
  'light-minor',
  'lights-label',
  'fogsignals',
  'radar-reflectors',
  'radar-stations',
  'radio_station',
  'racon-labels',
  'isolated-dangers',
  'rocks',
  'obstructions',
  'hazard-depths',
  'rescue-stations',
  'small-craft-facilities',
  'harhours', // upstream typo in tiles.openwaters.io/seamap/style.json
  'platforms',
  'cranes',
  'piles',
  'landmarks',
  'seamark-label',
  'soundings',
];

export const SEAMARK_AREA_LAYERS = [
  'restricted-areas',
  'restricted-areas-fill',
  'allowed-areas',
  'hazard-areas',
  'hazard-areas-fill',
  'TSS-separation-zone',
  'TSS-crossing-zone',
  'TSS-separation-lane-arrows',
  'TSS-separation-boundary',
  'TSS-separation-line',
  'cables-pipes',
  'navigation-lines',
  'navigation-tracks',
  'floating-barriers',
  'ferry',
  'pontoons',
  'water-pier-area',
  'water-dam-area',
  'shoreline-constructions',
  'sector-arc',
  'rocks_outline',
  'contour-lines',
  'contour-labels',
  'seamark-line-label',
  'depth-areas',
  'seabed',
  'sea-areas',
];

export const SEAMARK_CLICK_LAYERS = [...SEAMARK_POINT_LAYERS, ...SEAMARK_AREA_LAYERS];

const TYPE_INFO = {
  buoy_lateral: {
    title: 'Lateral buoy',
    category: 'Buoy',
    tone: 'amber',
    summary: 'Marks the left (port) or right (starboard) edge of a navigable channel.',
  },
  buoy_cardinal: {
    title: 'Cardinal buoy',
    category: 'Buoy',
    tone: 'amber',
    summary: 'Indicates where the deepest, safest water lies relative to a nearby hazard (N/E/S/W).',
  },
  buoy_isolated_danger: {
    title: 'Isolated danger buoy',
    category: 'Hazard',
    tone: 'red',
    summary: 'Moored directly over a small hazard with navigable water all around it.',
  },
  buoy_safe_water: {
    title: 'Safe water buoy',
    category: 'Buoy',
    tone: 'sky',
    summary: 'Marks safe navigable water all around, such as a fairway center or channel entrance.',
  },
  buoy_special_purpose: {
    title: 'Special purpose buoy',
    category: 'Buoy',
    tone: 'amber',
    summary: 'Marks a special area or feature (such as an anchorage, cable, dredge zone, or race mark).',
  },
  buoy_installation: {
    title: 'Mooring / installation buoy',
    category: 'Buoy',
    tone: 'amber',
    summary: 'Marks an offshore installation or heavy mooring buoy.',
  },
  beacon_lateral: {
    title: 'Lateral beacon',
    category: 'Beacon',
    tone: 'amber',
    summary: 'Fixed structure marking the edge of a navigable channel.',
  },
  beacon_cardinal: {
    title: 'Cardinal beacon',
    category: 'Beacon',
    tone: 'amber',
    summary: 'Fixed marker showing the direction of safe water around a hazard.',
  },
  beacon_isolated_danger: {
    title: 'Isolated danger beacon',
    category: 'Hazard',
    tone: 'red',
    summary: 'Fixed marker standing over a localized underwater danger.',
  },
  beacon_safe_water: {
    title: 'Safe water beacon',
    category: 'Beacon',
    tone: 'sky',
    summary: 'Fixed marker indicating safe navigable water around it.',
  },
  beacon_special_purpose: {
    title: 'Special purpose beacon',
    category: 'Beacon',
    tone: 'amber',
    summary: 'Fixed structure identifying a special zone, pipeline, or local restriction.',
  },
  light_major: {
    title: 'Lighthouse / major light',
    category: 'Light',
    tone: 'yellow',
    summary: 'Major navigation light guiding vessels into ports, along coastlines, or past major hazards.',
  },
  light_minor: {
    title: 'Navigation light',
    category: 'Light',
    tone: 'yellow',
    summary: 'Local light marking a pier, breakwater, turn, or channel entrance at night.',
  },
  light_float: {
    title: 'Light float',
    category: 'Light',
    tone: 'yellow',
    summary: 'Floating unmanned light marking a shoal or channel approach.',
  },
  light_vessel: {
    title: 'Light vessel',
    category: 'Light',
    tone: 'yellow',
    summary: 'Moored vessel acting as a lighthouse where a fixed tower cannot be built.',
  },
  landmark: {
    title: 'Landmark',
    category: 'Landmark',
    tone: 'slate',
    summary: 'Conspicuous shore object (tower, stack, dome, spire) used for visual positioning.',
  },
  wreck: {
    title: 'Shipwreck',
    category: 'Hazard',
    tone: 'red',
    summary: 'Known sunken or partially submerged vessel — potential navigation hazard.',
  },
  rock: {
    title: 'Rock / underwater ledge',
    category: 'Hazard',
    tone: 'red',
    summary: 'Rocky hazard above, awash with, or beneath the water surface.',
  },
  obstruction: {
    title: 'Obstruction',
    category: 'Hazard',
    tone: 'red',
    summary: 'Reported underwater or surface object that could impede navigation.',
  },
  harbour: {
    title: 'Harbour / marina',
    category: 'Harbour',
    tone: 'emerald',
    summary: 'Sheltered harbour, basin, or marina facility for vessels.',
  },
  small_craft_facility: {
    title: 'Small craft facility',
    category: 'Marina',
    tone: 'emerald',
    summary: 'Shore service for boats such as fuel, slips, launch ramp, or club dock.',
  },
  anchorage: {
    title: 'Anchorage area',
    category: 'Zone',
    tone: 'indigo',
    summary: 'Designated area where vessels may safely drop anchor.',
  },
  restricted_area: {
    title: 'Restricted area',
    category: 'Restricted',
    tone: 'red',
    summary: 'Area with navigation, anchoring, fishing, or entry restrictions.',
  },
  cable_submarine: {
    title: 'Submarine cable',
    category: 'Cable',
    tone: 'indigo',
    summary: 'Underwater power or communications cable — avoid anchoring or dragging here.',
  },
  pipeline_submarine: {
    title: 'Submarine pipeline',
    category: 'Pipeline',
    tone: 'indigo',
    summary: 'Underwater pipeline — avoid anchoring or dragging here.',
  },
  rescue_station: {
    title: 'Rescue station',
    category: 'Safety',
    tone: 'emerald',
    summary: 'Coast guard or lifeboat rescue station.',
  },
  radar_station: {
    title: 'Radar station',
    category: 'Safety',
    tone: 'indigo',
    summary: 'Shore-based marine radar station monitoring vessel traffic.',
  },
  radio_station: {
    title: 'Radio station',
    category: 'Safety',
    tone: 'indigo',
    summary: 'Marine radio communication or traffic service station.',
  },
  mooring: {
    title: 'Mooring',
    category: 'Dock',
    tone: 'slate',
    summary: 'Fixed mooring point, dolphin, or tie-up post for vessels.',
  },
  pile: {
    title: 'Pile / marker post',
    category: 'Marker',
    tone: 'slate',
    summary: 'Single post or piling driven into the waterbed.',
  },
  shoreline_construction: {
    title: 'Pier / breakwater',
    category: 'Structure',
    tone: 'slate',
    summary: 'Man-made waterfront structure such as a breakwater, jetty, or quay.',
  },
  platform: {
    title: 'Offshore platform',
    category: 'Structure',
    tone: 'slate',
    summary: 'Fixed or floating marine structure or platform.',
  },
  crane: {
    title: 'Port crane',
    category: 'Port',
    tone: 'slate',
    summary: 'Cargo or dockside crane.',
  },
  navigation_line: {
    title: 'Leading / range line',
    category: 'Channel',
    tone: 'indigo',
    summary: 'Recommended sightline guiding ships cleanly down the center of a channel.',
  },
  recommended_track: {
    title: 'Recommended track',
    category: 'Channel',
    tone: 'indigo',
    summary: 'Preferred vessel route through a waterway or approach.',
  },
  separation_zone: {
    title: 'Traffic separation zone',
    category: 'Channel',
    tone: 'indigo',
    summary: 'Buffer zone dividing opposing shipping lanes.',
  },
  seabed_area: {
    title: 'Seabed / lakebed',
    category: 'Seabed',
    tone: 'sky',
    summary: 'Bottom material type (useful for judging anchor holding).',
  },
  gate: {
    title: 'Lock / canal gate',
    category: 'Structure',
    tone: 'amber',
    summary: 'Gate controlling vessel passage or water level in a lock or canal.',
  },
  bridge: {
    title: 'Bridge',
    category: 'Structure',
    tone: 'slate',
    summary: 'Bridge crossing over the waterway.',
  },
  ferry_route: {
    title: 'Ferry route',
    category: 'Route',
    tone: 'indigo',
    summary: 'Regular ferry crossing lane — watch for crossing traffic.',
  },
};

const TONE_CLASSES = {
  amber: 'bg-amber-100 text-amber-800 border-amber-300',
  yellow: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  red: 'bg-red-100 text-red-700 border-red-300',
  sky: 'bg-sky-100 text-sky-800 border-sky-300',
  emerald: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  indigo: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  slate: 'bg-slate-100 text-slate-700 border-slate-300',
};

function humanize(val) {
  if (val === null || val === undefined || val === '') return '';
  return String(val)
    .replace(/[_;]+/g, ' ')
    .replace(/:/g, ' · ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function formatDepthUnit(valMeters, unit = 'ft') {
  const num = Number(valMeters);
  if (!Number.isFinite(num)) return null;
  if (unit === 'm') return `${num.toFixed(num < 10 ? 1 : 0)} m`;
  if (unit === 'fa') {
    const fa = num / 1.8288;
    return `${fa.toFixed(fa < 10 ? 1 : 0)} fa`;
  }
  const ft = num * 3.28084;
  return `${ft.toFixed(ft < 20 ? 1 : 0)} ft`;
}

export function computeDraftCheck(depthMeters, draftMeters, unit = 'ft') {
  const depth = Number(depthMeters);
  const draft = Number(draftMeters);
  if (!Number.isFinite(depth) || depth <= 0 || !Number.isFinite(draft) || draft <= 0) return null;
  const clearanceM = depth - draft;
  const formatted = formatDepthUnit(Math.abs(clearanceM), unit);
  if (clearanceM < 0) {
    return { tone: 'danger', label: `Shallower than draft by ${formatted}` };
  }
  if (clearanceM < 2.0) {
    return { tone: 'caution', label: `Tight clearance (+${formatted} under keel)` };
  }
  return { tone: 'safe', label: `Safe clearance (+${formatted} under keel)` };
}

export function computeBearingAndDistance(fromLat, fromLon, toLat, toLon) {
  const lat1 = Number(fromLat);
  const lon1 = Number(fromLon);
  const lat2 = Number(toLat);
  const lon2 = Number(toLon);
  if (![lat1, lon1, lat2, lon2].every(Number.isFinite)) return null;
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const distNm = 2 * 3440.065 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const y = Math.sin(dLon) * Math.cos(toRad(lat2));
  const x = Math.cos(toRad(lat1)) * Math.sin(toRad(lat2))
    - Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon);
  const bearingDeg = (toDeg(Math.atan2(y, x)) + 360) % 360;
  return { distNm, bearingDeg };
}

function formatDepth(metersVal) {
  const num = Number(metersVal);
  if (!Number.isFinite(num)) return null;
  const ft = num * 3.28084;
  return `${num.toFixed(num < 10 ? 1 : 0)} m (${ft.toFixed(ft < 20 ? 1 : 0)} ft)`;
}

function fallbackInfoFromLayer(layerId) {
  if (layerId === 'soundings') {
    return {
      title: 'Depth sounding',
      category: 'Depth',
      tone: 'sky',
      summary: 'Approximate water depth at this spot (not reduced to a chart datum).',
    };
  }
  if (layerId.includes('contour')) {
    return {
      title: 'Depth contour',
      category: 'Depth',
      tone: 'sky',
      summary: 'Line connecting points of equal approximate water depth.',
    };
  }
  if (layerId.includes('sector')) {
    return {
      title: 'Light sector arc',
      category: 'Light',
      tone: 'yellow',
      summary: 'Shows the compass arc and color visible from a navigation light.',
    };
  }
  if (layerId.includes('buoy')) {
    return { title: 'Navigation buoy', category: 'Buoy', tone: 'amber', summary: 'Floating marker aiding vessel navigation.' };
  }
  if (layerId.includes('light')) {
    return { title: 'Navigation light', category: 'Light', tone: 'yellow', summary: 'Lit navigation aid marking a port, turn, or hazard.' };
  }
  if (layerId.includes('topmark')) {
    return { title: 'Beacon / buoy topmark', category: 'Marker', tone: 'amber', summary: 'Shape mounted atop a buoy or beacon to identify its meaning.' };
  }
  if (layerId.includes('rock')) {
    return { title: 'Rock / shoal', category: 'Hazard', tone: 'red', summary: 'Rocky hazard near or beneath the water surface.' };
  }
  if (layerId.includes('obstruction') || layerId.includes('isolated-danger') || layerId.includes('hazard')) {
    return { title: 'Navigation hazard', category: 'Hazard', tone: 'red', summary: 'Reported hazard or caution area on the waterway.' };
  }
  if (layerId.includes('restricted')) {
    return { title: 'Restricted area', category: 'Restricted', tone: 'red', summary: 'Area with navigation, anchoring, or entry restrictions.' };
  }
  if (layerId.includes('allowed')) {
    return { title: 'Permitted / anchorage area', category: 'Zone', tone: 'emerald', summary: 'Designated area allowing specific marine activities such as anchoring.' };
  }
  if (layerId.includes('TSS')) {
    return { title: 'Traffic separation scheme', category: 'Channel', tone: 'indigo', summary: 'Routing lane organizing opposing ship traffic safely.' };
  }
  if (layerId.includes('cables-pipes')) {
    return { title: 'Submarine cable / pipeline', category: 'Caution', tone: 'indigo', summary: 'Underwater utility line — avoid anchoring here.' };
  }
  if (layerId.includes('harhour') || layerId.includes('small-craft')) {
    return { title: 'Marina / harbour', category: 'Harbour', tone: 'emerald', summary: 'Sheltered harbour or boat service facility.' };
  }
  if (layerId.includes('ferry')) {
    return { title: 'Ferry route', category: 'Route', tone: 'indigo', summary: 'Regular ferry crossing lane.' };
  }
  if (layerId.includes('navigation')) {
    return { title: 'Navigation line', category: 'Channel', tone: 'indigo', summary: 'Recommended shipping track or channel centerline.' };
  }
  if (layerId === 'depth-areas' || layerId === 'depth-shading') {
    return {
      title: 'Depth zone',
      category: 'Depth',
      tone: 'sky',
      summary: 'Shaded bathymetry band showing approximate water depth range.',
    };
  }
  if (layerId === 'water-pier-area') {
    return {
      title: 'Pier / quay structure',
      category: 'Harbour',
      tone: 'slate',
      summary: 'Solid dock, pier, or quay apron alongside navigable water.',
    };
  }
  if (layerId === 'water-dam-area') {
    return {
      title: 'Dam / weir',
      category: 'Hazard',
      tone: 'red',
      summary: 'Water-control barrier or lock dam — do not cross outside designated lock channels.',
    };
  }
  if (layerId === 'TSS-separation-lane-arrows') {
    return {
      title: 'Traffic lane direction',
      category: 'Channel',
      tone: 'indigo',
      summary: 'Recommended one-way direction of ship traffic inside a separation scheme.',
    };
  }
  if (layerId.includes('sea-areas')) {
    return { title: 'Waterway', category: 'Area', tone: 'sky', summary: 'Named lake, river, sea, or bay.' };
  }
  return { title: 'Seamap feature', category: 'Chart', tone: 'slate', summary: 'Nautical chart marker from OpenStreetMap seamark data.' };
}

export function describeSeamarkFeature(feature, latLng) {
  if (!feature) return null;
  const layerId = feature.layer?.id || '';
  const p = feature.properties || {};

  const rawType = String(p.type || p['seamark:type'] || '').trim();
  const base = TYPE_INFO[rawType] || fallbackInfoFromLayer(layerId);

  // Build readable title: prefer actual named marker, otherwise friendly category title
  const rawName = String(p.name || p['seamark:name'] || '').trim();
  let title = rawName || base.title;
  let subtitle = rawName ? base.title : null;

  // For depth soundings & contours, put the actual depth right in the headline
  const depthRaw = p.depth_m ?? p.depth_abs_m ?? p.depth ?? p.seabed_depth;
  const depthNum = Number(depthRaw);
  const hasDepth = Number.isFinite(depthNum) && depthNum > 0;
  const depthFormatted = hasDepth ? formatDepth(depthNum) : null;
  if ((layerId === 'soundings' || layerId.includes('contour') || layerId === 'depth-areas') && depthFormatted && !rawName) {
    title = `${depthFormatted} depth`;
    subtitle = base.title;
  }

  const rows = [];
  const addRow = (label, value) => {
    if (value !== null && value !== undefined && String(value).trim() !== '') {
      rows.push([label, String(value).trim()]);
    }
  };

  if (p.category) addRow('Category', humanize(p.category));
  if (depthFormatted && !title.includes(depthFormatted)) addRow('Depth', depthFormatted);
  if (p.surrounding_depth !== undefined && p.surrounding_depth !== null) {
    addRow('Surrounding depth', formatDepth(p.surrounding_depth));
  }
  if (p.color) addRow('Color', humanize(p.color));
  if (p.color_pattern) addRow('Pattern', humanize(p.color_pattern));
  if (p.shape) addRow('Shape', humanize(p.shape));
  if (p.topmark_shape) {
    const tm = [p.topmark_color ? humanize(p.topmark_color) : '', humanize(p.topmark_shape)].filter(Boolean).join(' ');
    addRow('Topmark', tm);
  }
  const lightChar = p.light || p['seamark:light:character'] || p['seamark:light:1:character'];
  const lightCol = p.light_color || p['seamark:light:colour'] || p['seamark:light:1:colour'];
  if (lightChar || lightCol) {
    const lightStr = [lightCol ? humanize(lightCol) : '', lightChar || ''].filter(Boolean).join(' · ');
    addRow('Light', lightStr);
  }
  if (p['seamark:fog_signal:category']) addRow('Fog signal', humanize(p['seamark:fog_signal:category']));
  if (p.radar_transponder) {
    addRow('Radar beacon', p.radar_transponder_group ? `Racon (${p.radar_transponder_group})` : humanize(p.radar_transponder));
  } else if (p.radar_reflector) {
    addRow('Radar reflector', 'Yes');
  }
  const waterLevel = p.water_level || p['seamark:rock:water_level'] || p['seamark:water_level'] || p['seamark:shoreline_construction:water_level'];
  if (waterLevel) addRow('Water level', humanize(waterLevel));
  const restriction = p.restriction || p['seamark:restriction'];
  if (restriction) addRow('Restriction', humanize(restriction));
  const surface = p['seamark:seabed_area:surface'];
  if (surface) addRow('Bottom', humanize(surface));
  if (p.function) addRow('Function', humanize(p.function));
  if (p.fuel) addRow('Fuel', humanize(p.fuel));
  if (p.access) addRow('Access', humanize(p.access));
  if (latLng) {
    addRow('Location', `${latLng.lat.toFixed(4)}°, ${latLng.lng.toFixed(4)}°`);
  }

  return {
    title,
    rawName: rawName || null,
    isDepthHeadline: (layerId === 'soundings' || layerId.includes('contour') || layerId === 'depth-areas') && hasDepth && !rawName,
    depthMeters: hasDepth ? depthNum : null,
    subtitle,
    category: base.category,
    badgeClass: TONE_CLASSES[base.tone] || TONE_CLASSES.slate,
    summary: base.summary,
    rows,
    lat: latLng?.lat ?? 0,
    lon: latLng?.lng ?? 0,
  };
}
