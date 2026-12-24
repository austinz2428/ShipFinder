import * as THREE from 'three';

const COUNTRY_NAME_TO_ISO = {
  'antigua & barbuda': 'ag', 'antigua and barbuda': 'ag',
  argentina: 'ar', australia: 'au', bahamas: 'bs', bahrain: 'bh',
  bangladesh: 'bd', barbados: 'bb', belgium: 'be', belize: 'bz',
  bermuda: 'bm', brazil: 'br', 'british virgin islands': 'vg',
  bulgaria: 'bg', cambodia: 'kh', cameroon: 'cm', canada: 'ca',
  'cayman islands': 'ky', chile: 'cl', china: 'cn', colombia: 'co',
  croatia: 'hr', cyprus: 'cy', denmark: 'dk', egypt: 'eg',
  estonia: 'ee', finland: 'fi', france: 'fr', germany: 'de',
  gibraltar: 'gi', greece: 'gr', 'hong kong': 'hk', iceland: 'is',
  india: 'in', indonesia: 'id', ireland: 'ie', 'isle of man': 'im',
  israel: 'il', italy: 'it', japan: 'jp', kuwait: 'kw',
  latvia: 'lv', liberia: 'lr', lithuania: 'lt', malaysia: 'my',
  malta: 'mt', 'marshall islands': 'mh', mauritius: 'mu', mexico: 'mx',
  myanmar: 'mm', netherlands: 'nl', 'new zealand': 'nz', nigeria: 'ng',
  norway: 'no', oman: 'om', palau: 'pw', panama: 'pa',
  pakistan: 'pk', peru: 'pe', philippines: 'ph', poland: 'pl',
  portugal: 'pt', qatar: 'qa', romania: 'ro', russia: 'ru',
  'saudi arabia': 'sa', senegal: 'sn', seychelles: 'sc',
  'sierra leone': 'sl', singapore: 'sg', 'south africa': 'za',
  'south korea': 'kr', spain: 'es', 'sri lanka': 'lk',
  'st. kitts & nevis': 'kn', 'st. vincent': 'vc', sweden: 'se',
  taiwan: 'tw', tanzania: 'tz', thailand: 'th', togo: 'tg',
  turkey: 'tr', turkiye: 'tr', ukraine: 'ua', 'united arab emirates': 'ae',
  'united kingdom': 'gb', uk: 'gb', usa: 'us', 'united states': 'us',
  vanuatu: 'vu', vietnam: 'vn',
};

const MMSI_MID_TO_ISO = [
  [[303, 338, 366, 367, 368, 369], 'us'],
  [[316], 'ca'],
  [[308, 309, 311], 'bs'],
  [[351, 352, 353, 354, 355, 356, 357, 370, 371, 372, 373, 374], 'pa'],
  [[636, 637], 'lr'],
  [[538], 'mh'],
  [[215, 229, 248, 249, 256], 'mt'],
  [[232, 233, 234, 235], 'gb'],
  [[244, 245, 246], 'nl'],
  [[257, 258, 259], 'no'],
  [[211, 218], 'de'],
  [[226, 227, 228], 'fr'],
  [[247], 'it'],
  [[271], 'tr'],
  [[237, 239, 240, 241], 'gr'],
  [[412, 413, 414], 'cn'],
  [[477], 'hk'],
  [[431, 432], 'jp'],
  [[440, 441], 'kr'],
  [[563, 564, 565, 566], 'sg'],
  [[205], 'be'],
  [[219, 220], 'dk'],
  [[265, 266], 'se'],
  [[230], 'fi'],
  [[273], 'ru'],
  [[503], 'au'],
  [[224, 225], 'es'],
  [[255, 263], 'pt'],
  [[710], 'br'],
  [[345], 'mx'],
  [[209, 210, 212], 'cy'],
  [[304, 305], 'ag'],
  [[310], 'bm'],
  [[319], 'ky'],
  [[314], 'bb'],
  [[236], 'gi'],
  [[512], 'nz'],
  [[419], 'in'],
  [[525], 'id'],
  [[533], 'my'],
  [[548], 'ph'],
  [[416], 'tw'],
  [[567], 'th'],
  [[574], 'vn'],
  [[470], 'ae'],
];

const flagTextureCache = new Map();

export function resolveVesselFlagCode(vessel) {
  if (!vessel) return null;
  if (typeof vessel.flag_code === 'string') {
    const fc = vessel.flag_code.trim().toLowerCase();
    if (/^[a-z]{2}$/.test(fc)) return fc;
  }
  if (typeof vessel.flag === 'string') {
    const key = vessel.flag.trim().toLowerCase();
    if (/^[a-z]{2}$/.test(key)) return key;
    if (COUNTRY_NAME_TO_ISO[key]) return COUNTRY_NAME_TO_ISO[key];
  }
  if (vessel.mmsi) {
    const mid = Number(String(vessel.mmsi).slice(0, 3));
    if (Number.isFinite(mid)) {
      for (const [mids, iso] of MMSI_MID_TO_ISO) {
        if (mids.includes(mid)) return iso;
      }
    }
  }
  return null;
}

function createFallbackFlagTexture() {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 100;
  const ctx = c.getContext('2d');
  // Classic maritime international courtesy flag (blue/white quarters)
  ctx.fillStyle = '#0f3b6e';
  ctx.fillRect(0, 0, 160, 100);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(80, 0, 80, 50);
  ctx.fillRect(0, 50, 80, 50);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 156, 96);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.userData.shared = true;
  return tex;
}

function loadCountryFlagTexture(isoCode) {
  if (!isoCode) return createFallbackFlagTexture();
  if (flagTextureCache.has(isoCode)) return flagTextureCache.get(isoCode);

  const fallback = createFallbackFlagTexture();
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin('anonymous');
  const tex = loader.load(
    `https://flagcdn.com/w160/${isoCode}.png`,
    (loaded) => {
      loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.anisotropy = 4;
      loaded.needsUpdate = true;
    },
    undefined,
    () => {
      // Keep fallback image if CDN fails
      tex.image = fallback.image;
      tex.needsUpdate = true;
    }
  );
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.userData.shared = true;
  flagTextureCache.set(isoCode, tex);
  return tex;
}

export function createHullNameTexture(name, isLightHull = false) {
  const text = String(name || '').trim().toUpperCase();
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);

  if (!text) {
    const emptyTex = new THREE.CanvasTexture(c);
    emptyTex.colorSpace = THREE.SRGBColorSpace;
    return emptyTex;
  }

  let fontSize = 86;
  ctx.font = `800 ${fontSize}px Geist, ui-sans-serif, system-ui, sans-serif`;
  while (ctx.measureText(text).width > 940 && fontSize > 34) {
    fontSize -= 4;
    ctx.font = `800 ${fontSize}px Geist, ui-sans-serif, system-ui, sans-serif`;
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (isLightHull) {
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 6;
    ctx.strokeText(text, c.width / 2, c.height / 2);
    ctx.fillStyle = '#0f172a';
    ctx.fillText(text, c.width / 2, c.height / 2);
  } else {
    ctx.strokeStyle = 'rgba(0,0,0,0.65)';
    ctx.lineWidth = 8;
    ctx.strokeText(text, c.width / 2, c.height / 2);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(text, c.width / 2, c.height / 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function getBrandingLayout(category, isDark = false) {
  switch (category) {
    case 'laker':
      return {
        hullX: 2.07, hullY: 1.44, hullZ: -0.6, nameLen: 11.2, nameH: 0.92, isLightHull: false,
        flagX: 0, flagY: 2.05, flagZ: 12.25, poleH: 2.75, flagW: 1.95, flagH: 1.25,
      };
    case 'cargo':
      return {
        hullX: 2.11, hullY: 1.50, hullZ: -0.8, nameLen: 10.0, nameH: 0.90, isLightHull: false,
        flagX: 0, flagY: 2.08, flagZ: 11.1, poleH: 2.7, flagW: 1.9, flagH: 1.22,
      };
    case 'tanker':
      return {
        hullX: 2.30, hullY: 1.50, hullZ: -1.0, nameLen: 9.8, nameH: 0.90, isLightHull: false,
        flagX: 0, flagY: 2.08, flagZ: 11.1, poleH: 2.7, flagW: 1.9, flagH: 1.22,
      };
    case 'passenger':
      return {
        hullX: 2.49, hullY: 1.80, hullZ: -2.0, nameLen: 11.4, nameH: 1.05, isLightHull: false,
        flagX: 0, flagY: 2.52, flagZ: 11.95, poleH: 3.1, flagW: 2.15, flagH: 1.38,
      };
    case 'pleasure':
      return {
        hullX: 2.01, hullY: 1.44, hullZ: 0.6, nameLen: 6.4, nameH: 0.68, isLightHull: true,
        flagX: 0, flagY: 0.78, flagZ: 10.45, poleH: 2.25, flagW: 1.5, flagH: 0.98,
      };
    case 'sailboat':
      return {
        hullX: 2.20, hullY: 1.22, hullZ: 2.0, nameLen: 5.0, nameH: 0.56, isLightHull: !isDark,
        flagX: 0.48, flagY: 1.62, flagZ: 8.15, poleH: 2.4, flagW: 1.45, flagH: 0.94,
      };
    case 'catamaran':
      return {
        hullX: 3.69, hullY: 1.04, hullZ: 0.8, nameLen: 5.8, nameH: 0.54, isLightHull: true,
        flagX: 2.55, flagY: 1.98, flagZ: 8.05, poleH: 2.5, flagW: 1.55, flagH: 1.0,
      };
    case 'tug':
      return {
        hullX: 2.25, hullY: 1.42, hullZ: 0.8, nameLen: 4.8, nameH: 0.62, isLightHull: false,
        flagX: 0, flagY: 2.0, flagZ: 6.2, poleH: 2.3, flagW: 1.45, flagH: 0.94,
      };
    case 'fishing':
      return {
        hullX: 2.06, hullY: 1.42, hullZ: 0.9, nameLen: 5.4, nameH: 0.64, isLightHull: false,
        flagX: 0, flagY: 1.99, flagZ: 7.55, poleH: 2.4, flagW: 1.48, flagH: 0.96,
      };
    case 'military':
      return {
        hullX: 2.10, hullY: 1.50, hullZ: -0.6, nameLen: 9.2, nameH: 0.80, isLightHull: false,
        flagX: 0, flagY: 2.10, flagZ: 12.05, poleH: 2.75, flagW: 1.95, flagH: 1.25,
      };
    default:
      return {
        hullX: 2.11, hullY: 1.50, hullZ: -0.8, nameLen: 9.6, nameH: 0.88, isLightHull: false,
        flagX: 0, flagY: 2.08, flagZ: 11.1, poleH: 2.7, flagW: 1.9, flagH: 1.22,
      };
  }
}

/**
 * Build hull-side painted vessel name decals (port & starboard) plus an animated stern ensign flagpole
 * flying the ship's real ISO country flag from flagcdn.com.
 */
export function buildVesselBranding(vessel, category, isDark = false) {
  const group = new THREE.Group();
  const layout = getBrandingLayout(category, isDark);
  const disposableTextures = [];

  // 1. Painted vessel name on BOTH port & starboard sides of the hull
  const nameTex = createHullNameTexture(vessel?.name, layout.isLightHull);
  disposableTextures.push(nameTex);
  const nameMat = new THREE.MeshBasicMaterial({
    map: nameTex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const nameGeo = new THREE.PlaneGeometry(layout.nameLen, layout.nameH);

  // Starboard (+X side, bow is -Z so +X faces outward reading bow→stern left→right)
  const stbdMesh = new THREE.Mesh(nameGeo, nameMat);
  stbdMesh.position.set(layout.hullX, layout.hullY, layout.hullZ);
  stbdMesh.rotation.y = Math.PI / 2;
  stbdMesh.renderOrder = 3;
  group.add(stbdMesh);

  // Port (-X side, facing outward reading stern→bow left→right)
  const portMesh = new THREE.Mesh(nameGeo, nameMat);
  portMesh.position.set(-layout.hullX, layout.hullY, layout.hullZ);
  portMesh.rotation.y = -Math.PI / 2;
  portMesh.renderOrder = 3;
  group.add(portMesh);

  // 2. Angled stern ensign flagstaff + waving country flag
  const poleGroup = new THREE.Group();
  poleGroup.position.set(layout.flagX, layout.flagY, layout.flagZ);
  poleGroup.rotation.x = 0.24; // Classic nautical aft rake

  const poleMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.28,
    metalness: 0.8,
  });
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.045, layout.poleH, 8),
    poleMat
  );
  pole.position.y = layout.poleH / 2;
  pole.castShadow = true;
  poleGroup.add(pole);

  // Brass truck ball finial at top of ensign staff
  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.072, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.85 })
  );
  finial.position.y = layout.poleH + 0.04;
  poleGroup.add(finial);

  // Flag cloth trailing aft (+Z) from the staff
  const isoCode = resolveVesselFlagCode(vessel);
  const flagTex = loadCountryFlagTexture(isoCode);
  const segX = 14;
  const segY = 6;
  const flagGeo = new THREE.PlaneGeometry(layout.flagW, layout.flagH, segX, segY);
  // Shift hoist edge to x = 0 so the flag attaches right at the flagpole, then rotate -PI/2 around Y so it trails along +Z
  flagGeo.translate(layout.flagW / 2, 0, 0);
  const flagBasePositions = new Float32Array(flagGeo.attributes.position.array);

  const flagMat = new THREE.MeshStandardMaterial({
    map: flagTex,
    side: THREE.DoubleSide,
    roughness: 0.8,
    metalness: 0.02,
  });
  const flagMesh = new THREE.Mesh(flagGeo, flagMat);
  flagMesh.position.set(0, layout.poleH - layout.flagH / 2 - 0.14, 0.02);
  flagMesh.rotation.y = -Math.PI / 2;
  flagMesh.castShadow = true;
  poleGroup.add(flagMesh);

  group.add(poleGroup);

  group.userData.disposableTextures = disposableTextures;
  return {
    group,
    flagMesh,
    flagBasePositions,
    flagW: layout.flagW,
    isoCode,
  };
}
