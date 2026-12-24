import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, Map as MapIcon, FileText, Anchor } from 'lucide-react';
import MiniGpsScreen from './MiniGpsScreen';
import { buildShipModel, disposeObjectRecursive, getShipCategory, SHIP_CATEGORY_META } from './shipModels';
import { getPingAge, isMooredVessel } from '../../utils/vesselFilters';
import { fetchPortAndTerrainData } from '../../utils/portTerrainData';
import { buildPortTerrainGroup } from './portTerrainBuilder';
import { buildVesselBranding, resolveVesselFlagCode } from '../../utils/vesselBranding';

const NEARBY_MAX_METERS = 15000;
const NEARBY_MAX_COUNT = 12;

function createCompassRingTexture(isDark) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.455;
  const innerR = size * 0.39;

  ctx.clearRect(0, 0, size, size);

  const primary = isDark ? 'rgba(241, 245, 249, 0.88)' : 'rgba(15, 23, 42, 0.84)';
  const subtle = isDark ? 'rgba(148, 163, 184, 0.42)' : 'rgba(15, 23, 42, 0.32)';
  const halo = isDark ? 'rgba(2, 6, 23, 0.65)' : 'rgba(255, 255, 255, 0.72)';
  const northCol = '#ff4d15';

  // Soft translucent compass band backing for high readability over waves
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2, true);
  ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.28)' : 'rgba(255, 255, 255, 0.24)';
  ctx.fill();

  // Outer & inner crisp rings
  ctx.strokeStyle = halo;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = primary;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = subtle;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.stroke();

  // Degree tick marks every 5° around full 360°
  for (let deg = 0; deg < 360; deg += 5) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const isCardinal = deg % 90 === 0;
    const isMajor = deg % 30 === 0;
    const isTen = deg % 10 === 0;
    const tickLen = isCardinal ? 28 : isMajor ? 22 : isTen ? 14 : 8;

    const r1 = outerR;
    const r2 = outerR - tickLen;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
    ctx.lineTo(cx + Math.cos(rad) * r2, cy + Math.sin(rad) * r2);
    ctx.strokeStyle = deg === 0 ? northCol : (isMajor ? primary : subtle);
    ctx.lineWidth = isCardinal ? 5 : isMajor ? 3.2 : isTen ? 2 : 1.2;
    ctx.stroke();

    // Subtle 30° radial degree numerals
    if (isMajor && !isCardinal) {
      const lr = outerR - 46;
      const lx = cx + Math.cos(rad) * lr;
      const ly = cy + Math.sin(rad) * lr;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate((deg * Math.PI) / 180);
      ctx.font = '700 26px Geist, ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 5;
      ctx.strokeStyle = halo;
      const label = String(deg).padStart(3, '0') + '°';
      ctx.strokeText(label, 0, 0);
      ctx.fillStyle = primary;
      ctx.fillText(label, 0, 0);
      ctx.restore();
    }
  }

  // Prominent North triangle pointer + Cardinal labels (N, E, S, W)
  const cardinals = [
    { deg: 0, text: 'N', color: northCol },
    { deg: 90, text: 'E', color: primary },
    { deg: 180, text: 'S', color: primary },
    { deg: 270, text: 'W', color: primary },
  ];
  cardinals.forEach(({ deg, text, color }) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    const lr = innerR - 42;
    const lx = cx + Math.cos(rad) * lr;
    const ly = cy + Math.sin(rad) * lr;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate((deg * Math.PI) / 180);
    ctx.font = '800 56px Geist, ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 8;
    ctx.strokeStyle = halo;
    ctx.strokeText(text, 0, 0);
    ctx.fillStyle = color;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  });

  // Crisp orange triangle right at 0° True North on outer ring
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR - 22);
  ctx.lineTo(cx - 16, cy - outerR + 4);
  ctx.lineTo(cx + 16, cy - outerR + 4);
  ctx.closePath();
  ctx.fillStyle = northCol;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Faint crosshair inside inner circle
  ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(15, 23, 42, 0.16)';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([8, 10]);
  [0, Math.PI / 2].forEach((a) => {
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (innerR - 92), cy + Math.sin(a) * (innerR - 92));
    ctx.lineTo(cx - Math.cos(a) * (innerR - 92), cy - Math.sin(a) * (innerR - 92));
    ctx.stroke();
  });
  ctx.setLineDash([]);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function getAntennaOffsetMeters(v) {
  if (!v) return { fwdM: 0, stbdM: 0 };
  const toBow = Number(v.to_bow ?? v.dim_a);
  const toStern = Number(v.to_stern ?? v.dim_b);
  const toPort = Number(v.to_port ?? v.dim_c);
  const toStbd = Number(v.to_starboard ?? v.dim_d);
  let fwdM = 0;
  let stbdM = 0;
  if (Number.isFinite(toBow) && Number.isFinite(toStern) && toBow >= 0 && toStern >= 0 && (toBow + toStern) >= 5) {
    // Positive = antenna sits forward of hull center; negative = antenna sits aft of hull center
    fwdM = (toStern - toBow) / 2;
  }
  if (Number.isFinite(toPort) && Number.isFinite(toStbd) && toPort >= 0 && toStbd >= 0 && (toPort + toStbd) >= 2) {
    // Positive = antenna sits to starboard of hull centerline
    stbdM = (toPort - toStbd) / 2;
  }
  return { fwdM, stbdM };
}

/**
 * Convert a vessel's AIS antenna GPS position into local hero-hull (X, Z) coords so the
 * pilothouse/bridge antenna (not the geometric center!) aligns precisely with the real dock/pier.
 */
function getAntennaLocalXZ(v, unitsPerM) {
  const { fwdM, stbdM } = getAntennaOffsetMeters(v);
  return {
    antX: stbdM * unitsPerM,
    antZ: -fwdM * unitsPerM, // bow is -Z, so forward offset is negative Z
  };
}

function getVesselHeading(v) {
  if (!v) return 0;
  if (typeof v.heading === 'number' && Number.isFinite(v.heading) && v.heading >= 0 && v.heading < 360) {
    return v.heading;
  }
  if (typeof v.cog === 'number' && Number.isFinite(v.cog) && v.cog >= 0 && v.cog < 360) {
    return v.cog;
  }
  return 0;
}

function getLabelAnchorY(category, scale = 1) {
  switch (category) {
    case 'sailboat': return 19.5 * scale;
    case 'catamaran': return 19.8 * scale;
    case 'passenger': return 12.2 * scale;
    case 'laker': return 8.8 * scale;
    case 'cargo': return 9.2 * scale;
    case 'tanker': return 8.4 * scale;
    case 'pleasure': return 7.8 * scale;
    case 'tug': return 7.2 * scale;
    case 'fishing': return 7.4 * scale;
    case 'military': return 10.2 * scale;
    default: return 8.8 * scale;
  }
}

function getNominalHullLength(category) {
  switch (category) {
    case 'passenger': return 25.8;
    case 'laker': return 25.9;
    case 'cargo': return 24.6;
    case 'tanker': return 24.6;
    case 'pleasure': return 19.8;
    case 'sailboat': return 17.4;
    case 'catamaran': return 18.0;
    case 'tug': return 15.1;
    case 'fishing': return 18.1;
    case 'military': return 25.8;
    default: return 24.0;
  }
}

function getDefaultLengthMeters(category) {
  switch (category) {
    case 'passenger': return 240;
    case 'laker': return 220;
    case 'cargo': return 200;
    case 'tanker': return 190;
    case 'pleasure': return 45;
    case 'sailboat': return 18;
    case 'catamaran': return 20;
    case 'tug': return 32;
    case 'fishing': return 38;
    case 'military': return 155;
    default: return 150;
  }
}

function getWorldUnitsPerMeter(vessel, category, scale) {
  const realLenM = Number(vessel?.length) > 5 ? Number(vessel.length) : getDefaultLengthMeters(category);
  const sceneLen = getNominalHullLength(category) * scale;
  return Math.max(0.065, Math.min(0.42, sceneLen / realLenM));
}

function computeNearbyShips(hero, allVessels, { portActive = false, worldUnitsPerMeter = 0.1 } = {}) {
  if (!hero || !Array.isArray(allVessels)) return [];
  const hLat = Number(hero.lat);
  const hLon = Number(hero.lon);
  if (!Number.isFinite(hLat) || !Number.isFinite(hLon)) return [];

  const cosLat = Math.max(0.1, Math.cos((hLat * Math.PI) / 180));
  const heroMmsi = String(hero.mmsi);
  const heroHeading = getVesselHeading(hero);
  const candidates = [];

  for (const v of allVessels) {
    if (!v || String(v.mmsi) === heroMmsi) continue;
    const lat = Number(v.lat);
    const lon = Number(v.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    // Fast bounding reject (~0.18 deg)
    if (Math.abs(lat - hLat) > 0.22 || Math.abs(lon - hLon) > 0.35) continue;

    const eastM = (lon - hLon) * cosLat * 111320;
    const northM = (lat - hLat) * 111320;
    const distM = Math.hypot(eastM, northM);
    if (distM < 15 || distM > NEARBY_MAX_METERS) continue;

    const bearingDeg = ((Math.atan2(eastM, northM) * 180) / Math.PI + 360) % 360;
    candidates.push({ vessel: v, distM, bearingDeg });
  }

  candidates.sort((a, b) => a.distM - b.distM);
  const picked = candidates.slice(0, NEARBY_MAX_COUNT);

  // When real 3D port terrain is active, place nearby ships at TRUE 1:1 GPS positions
  // (accounting for each ship's real AIS antenna offset!) so docked/moored vessels sit accurately
  // beside their real piers and slips with true scale and heading.
  if (portActive) {
    const heroScale = worldUnitsPerMeter;
    return picked
      .map((item) => {
        const relRad = ((item.bearingDeg - heroHeading) * Math.PI) / 180;
        const sceneR = item.distM * heroScale;
        return {
          ...item,
          x: sceneR * Math.sin(relRad),
          z: -sceneR * Math.cos(relRad),
        };
      })
      .filter((item) => Math.hypot(item.x, item.z) >= 12 && Math.hypot(item.x, item.z) <= 360);
  }

  // Open-water mode: map real meters into readable scenic ring (38..195 units) with pairwise separation
  const placed = picked.map((item) => {
    const norm = Math.min(1, Math.pow(item.distM / 12000, 0.55));
    const sceneR = 38 + norm * 155;
    const relRad = ((item.bearingDeg - heroHeading) * Math.PI) / 180;
    return {
      ...item,
      x: sceneR * Math.sin(relRad),
      z: -sceneR * Math.cos(relRad),
    };
  });

  // Gentle iterative collision separation so nearby hulls never clip into each other
  const minSep = 26;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const a = placed[i];
        const b = placed[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const d = Math.hypot(dx, dz) || 0.01;
        if (d < minSep) {
          const push = (minSep - d) * 0.52;
          const nx = dx / d;
          const nz = dz / d;
          a.x -= nx * push;
          a.z -= nz * push;
          b.x += nx * push;
          b.z += nz * push;
        }
      }
      // Keep outside hero ship + compass ring clearance
      const distHero = Math.hypot(placed[i].x, placed[i].z) || 0.01;
      if (distHero < 36) {
        placed[i].x *= 36 / distHero;
        placed[i].z *= 36 / distHero;
      }
    }
  }

  return placed;
}

function formatNearbyDist(distM) {
  if (distM < 1000) return `${Math.round(distM)} m`;
  return `${(distM / 1000).toFixed(1)} km`;
}

const WAVE_GLSL_SNIPPET = `
  float wave(vec2 p, vec2 dir, float freq, float amp, float speed) {
    return sin(dot(p, dir) * freq + uTime * speed) * amp;
  }

  float oceanHeight(vec2 worldXZ) {
    vec2 p = worldXZ + vec2(0.0, uTravelZ);
    float h = 0.0;
    h += wave(p, normalize(vec2(0.82, 0.57)), 0.14, 0.06, 1.3);
    h += wave(p, normalize(vec2(-0.45, 0.89)), 0.23, 0.036, 1.7);
    h += wave(p, normalize(vec2(0.25, -0.96)), 0.37, 0.02, 2.15);
    float dist = length(worldXZ);
    float damp = 1.0 - smoothstep(140.0, 360.0, dist);
    return h * damp;
  }
`;

function createOceanShaderMaterial(isDark, sunDir) {
  return new THREE.ShaderMaterial({
    transparent: false,
    uniforms: {
      uTime: { value: 0 },
      uTravelZ: { value: 0 },
      uSunDir: { value: sunDir.clone().normalize() },
      uDeepColor: { value: new THREE.Color(isDark ? 0x06192c : 0x0a304d) },
      uShallowColor: { value: new THREE.Color(isDark ? 0x103b5d : 0x1a688e) },
      uSkyColor: { value: new THREE.Color(isDark ? 0x1a3552 : 0x7cb0db) },
      uHorizonColor: { value: new THREE.Color(isDark ? 0x12243a : 0xc6ddf0) },
      uSunColor: { value: new THREE.Color(isDark ? 0xffd7a3 : 0xfff6e3) },
      uFogDensity: { value: isDark ? 0.0046 : 0.0038 },
    },
    vertexShader: `
      uniform float uTime;
      uniform float uTravelZ;
      varying vec3 vWorldPos;
      varying float vWaveHeight;

      ${WAVE_GLSL_SNIPPET}

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float h = oceanHeight(wp.xz);
        wp.y += h;

        vWorldPos = wp.xyz;
        vWaveHeight = h;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uTravelZ;
      uniform vec3 uSunDir;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform float uFogDensity;

      varying vec3 vWorldPos;
      varying float vWaveHeight;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float waterFbm(vec2 p) {
        float val = 0.0;
        float amp = 0.5;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          val += amp * noise(p);
          p = rot * p * 2.05 + vec2(0.13 * uTime, -0.1 * uTime);
          amp *= 0.5;
        }
        return val;
      }

      void main() {
        vec2 p = vWorldPos.xz + vec2(0.0, uTravelZ);
        float dist = length(cameraPosition.xz - vWorldPos.xz);
        float detailFade = 1.0 - smoothstep(85.0, 270.0, dist);

        // Multi-directional ripple normal estimation via finite differences
        float eps = 0.3;
        float hC = waterFbm(p * 0.24 + vec2(0.0, uTime * 0.16));
        float hX = waterFbm((p + vec2(eps, 0.0)) * 0.24 + vec2(0.0, uTime * 0.16));
        float hZ = waterFbm((p + vec2(0.0, eps)) * 0.24 + vec2(0.0, uTime * 0.16));

        float swellX = cos(dot(p, normalize(vec2(0.82, 0.57))) * 0.14 + uTime * 1.3) * 0.05;
        float swellZ = cos(dot(p, normalize(vec2(-0.45, 0.89))) * 0.23 + uTime * 1.7) * 0.04;

        vec3 N = normalize(vec3(
          (hC - hX) * (1.35 * detailFade) + swellX,
          1.0,
          (hC - hZ) * (1.35 * detailFade) + swellZ
        ));

        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.8);
        fresnel = mix(0.12, 0.88, fresnel);

        // Deep marine trough -> sunlit teal crests -> Fresnel sky reflection
        float crest = smoothstep(-0.08, 0.11, vWaveHeight + (hC - 0.5) * 0.1);
        vec3 baseWater = mix(uDeepColor, uShallowColor, crest * 0.72);
        vec3 col = mix(baseWater, uSkyColor, fresnel * 0.68);

        // Crisp sunlight specular glitter along wave facets
        vec3 H = normalize(uSunDir + V);
        float specSharp = pow(max(dot(N, H), 0.0), 180.0);
        float specSoft = pow(max(dot(N, H), 0.0), 26.0);
        col += uSunColor * (specSharp * 1.1 + specSoft * 0.2) * detailFade;

        // Subtle wind-stretched crisp whitecap wisps (no blurry foam blotches)
        vec2 wispUv = vec2(p.x * 0.95, p.y * 0.36) - vec2(uTime * 0.06, uTime * 0.14);
        float wisp = waterFbm(wispUv);
        float whitecap = smoothstep(0.79, 0.91, wisp + vWaveHeight * 0.95) * 0.2 * detailFade;
        col = mix(col, vec3(0.92, 0.97, 1.0), whitecap);

        // Smooth atmospheric horizon fog matching sky dome seamlessly
        float fogDist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(fogDist * uFogDensity, 1.45));
        col = mix(col, uHorizonColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

function createWakeShaderMaterial(isBow = false) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uTravelZ: { value: 0 },
      uFoamScroll: { value: 0 },
      uStrength: { value: 0.75 },
      uIsBow: { value: isBow ? 1.0 : 0.0 },
    },
    vertexShader: `
      uniform float uTime;
      uniform float uTravelZ;
      varying vec2 vUv;

      ${WAVE_GLSL_SNIPPET}

      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // Ride strictly above max wave crest (0.116) so coarse ocean mesh chords never clip the wake
        wp.y = max(oceanHeight(wp.xz), 0.0) + 0.13;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uTravelZ;
      uniform float uFoamScroll;
      uniform float uStrength;
      uniform float uIsBow;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.5);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * noise(p);
          p *= 2.15;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        float x = (vUv.x - 0.5) * 2.0; // -1 .. +1 across beam
        float absX = abs(x);

        if (uIsBow > 0.5) {
          // Curling bow mustache foam radiating from stem (vUv.y = 1 is bow tip, 0 is aft)
          float t = 1.0 - vUv.y;
          float n = fbm(vec2(x * 6.5, t * 7.0 + uFoamScroll * 0.55));
          float armPos = mix(0.04, 0.88, pow(t, 0.72));
          float band = exp(-pow((absX - armPos) / (0.14 + t * 0.14), 2.0));
          float core = exp(-pow(absX / 0.28, 2.0)) * (1.0 - smoothstep(0.0, 0.42, t));
          float fade = smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.45, 1.0, t));
          float alpha = (band * 0.85 + core * 0.7) * fade * (1.0 - smoothstep(0.76, 1.0, absX)) * (0.45 + 0.85 * n);
          alpha = clamp(alpha * uStrength, 0.0, 0.78);
          vec3 foamCol = mix(vec3(0.76, 0.90, 0.98), vec3(0.96, 0.99, 1.0), smoothstep(0.25, 0.75, alpha));
          gl_FragColor = vec4(foamCol, alpha);
        } else {
          // Turbulent propeller boil + organic divergent Kelvin V-wake (vUv.y = 1 is transom, 0 is far astern)
          float t = 1.0 - vUv.y;
          float n1 = fbm(vec2(x * 5.2, t * 14.0 + uFoamScroll * 0.48));
          float n2 = fbm(vec2(x * 11.0 + uTime * 0.35, t * 22.0 + uFoamScroll * 0.75));
          float turb = 0.55 * n1 + 0.45 * n2;

          // Center churned prop wash widening gently behind transom
          float washWidth = mix(0.26, 0.56, t);
          float propWash = (1.0 - smoothstep(washWidth * 0.25, washWidth, absX)) * pow(1.0 - t, 1.15);

          // Organic feathered Kelvin V-wake crests broken up by turbulence
          float armPos = mix(0.18, 0.92, pow(t, 0.82));
          float armWidth = 0.065 + t * 0.14;
          float kelvin = exp(-pow((absX - armPos) / armWidth, 2.0)) * pow(1.0 - t, 0.75);

          // Inner secondary feather wave
          float arm2 = mix(0.11, 0.62, pow(t, 0.9));
          float kelvin2 = exp(-pow((absX - arm2) / (0.045 + t * 0.1), 2.0)) * pow(1.0 - t, 0.95) * 0.5;

          float alpha = (propWash * (0.48 + 0.72 * turb) + kelvin * (0.42 + 0.9 * turb) + kelvin2 * turb);
          alpha *= smoothstep(0.0, 0.04, t) * (1.0 - smoothstep(0.75, 1.0, t)) * (1.0 - smoothstep(0.74, 1.0, absX));
          alpha = clamp(alpha * uStrength, 0.0, 0.72);

          vec3 foamCol = mix(vec3(0.70, 0.87, 0.96), vec3(0.95, 0.99, 1.0), smoothstep(0.2, 0.65, alpha));
          gl_FragColor = vec4(foamCol, alpha);
        }
      }
    `,
  });
}

function createSkyDomeMaterial(isDark, sunDir) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunDir: { value: sunDir.clone().normalize() },
      uZenithColor: { value: new THREE.Color(isDark ? 0x071426 : 0x568fc6) },
      uHorizonColor: { value: new THREE.Color(isDark ? 0x12243a : 0xc6ddf0) },
      uSunColor: { value: new THREE.Color(isDark ? 0xffdfb3 : 0xfff6e3) },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      uniform vec3 uZenithColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uZenithColor, pow(h, 0.52));
        float sunAmt = max(dot(normalize(vDir), uSunDir), 0.0);
        col += uSunColor * (pow(sunAmt, 14.0) * 0.16 + pow(sunAmt, 260.0) * 0.55);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

function getVesselScale(vessel, category) {
  const len = Number(vessel?.length || 0);
  if (category === 'tug' || category === 'fishing') return 0.92;
  if (category === 'sailboat' || category === 'catamaran') {
    if (len <= 0) return 0.88;
    return Math.max(0.72, Math.min(1.08, len / 22));
  }
  if (category === 'pleasure') return 0.96;
  if (category === 'passenger') {
    if (len <= 0) return 1.04;
    return Math.max(0.86, Math.min(1.24, len / 230));
  }
  if (category === 'military') {
    if (len <= 0) return 0.98;
    return Math.max(0.82, Math.min(1.2, len / 160));
  }
  if (len <= 0) return 1.0;
  return Math.max(0.82, Math.min(1.22, len / 220));
}

function getWaterlineOffset(category) {
  if (category === 'sailboat') return -0.46;
  if (category === 'catamaran') return -0.44;
  if (category === 'pleasure') return -0.55;
  if (category === 'tug' || category === 'fishing') return -0.66;
  if (category === 'laker') return -0.68;
  if (category === 'passenger') return -0.68;
  if (category === 'military') return -0.68;
  return -0.73; // cargo & tanker sit at loaded boot-top with bulbous bow submerged
}

function getWakeAnchors(category) {
  switch (category) {
    case 'sailboat': return { sternZ: 8.4, bowZ: -9.0, halfBeam: 2.1 };
    case 'catamaran': return { sternZ: 8.2, bowZ: -9.6, halfBeam: 3.35 };
    case 'passenger': return { sternZ: 12.2, bowZ: -13.6, halfBeam: 2.38 };
    case 'laker': return { sternZ: 12.5, bowZ: -12.8, halfBeam: 2.04 };
    case 'tug': return { sternZ: 6.3, bowZ: -8.5, halfBeam: 2.18 };
    case 'fishing': return { sternZ: 7.7, bowZ: -9.8, halfBeam: 2.04 };
    case 'pleasure': return { sternZ: 10.4, bowZ: -10.8, halfBeam: 1.98 };
    case 'tanker': return { sternZ: 11.3, bowZ: -12.6, halfBeam: 2.26 };
    case 'military': return { sternZ: 12.2, bowZ: -13.6, halfBeam: 2.08 };
    default: return { sternZ: 11.3, bowZ: -12.6, halfBeam: 2.08 };
  }
}

export default function TopographicalView({
  vessel,
  allVessels = [],
  trackSegments = null,
  onReturnToGlobe,
  onToggleDrawer,
  showDrawer = false,
  layers = { tracks: true, anchorage: true, aisDark: false, bathymetry: false, weather: false }
}) {
  const containerRef = useRef(null);
  const heroLabelRef = useRef(null);
  const nearbyLabelElsRef = useRef(new Map());
  const [liveMetrics, setLiveMetrics] = useState({ sog: 0, heading: 0, name: '' });
  const [activeCategory, setActiveCategory] = useState(() => getShipCategory(vessel?.type, vessel));
  const [nearbyMeta, setNearbyMeta] = useState([]);
  const [showPortTerrain, setShowPortTerrain] = useState(true);
  const [portState, setPortState] = useState({ status: 'idle', data: null, rev: 0 });

  const vesselGroupRef = useRef(null);
  const modelRootRef = useRef(null);
  const brandingRootRef = useRef(null);
  const brandingTexturesRef = useRef([]);
  const flagAnimRef = useRef(null);
  const portRootRef = useRef(null);
  const portDataRef = useRef(null);
  const showPortTerrainRef = useRef(showPortTerrain);
  const portDisposableTexturesRef = useRef([]);
  const nearbyGroupRef = useRef(null);
  const nearbyMeshesRef = useRef([]);
  const activeCategoryRef = useRef(getShipCategory(vessel?.type, vessel));
  const vesselRef = useRef(vessel);
  const allVesselsRef = useRef(allVessels);
  const lastNearbySignatureRef = useRef('');

  useEffect(() => {
    allVesselsRef.current = allVessels;
  }, [allVessels]);

  useEffect(() => {
    showPortTerrainRef.current = showPortTerrain;
  }, [showPortTerrain]);

  // Fetch accurate real-world port piers, buildings, cranes, satellite shoreline & DEM terrain
  // Streams satellite + DEM terrain immediately, then layers in Overpass piers/buildings/cranes when ready.
  const portLatKey = typeof vessel?.lat === 'number' && Number.isFinite(vessel.lat) ? Math.round(vessel.lat * 200) : null;
  const portLonKey = typeof vessel?.lon === 'number' && Number.isFinite(vessel.lon) ? Math.round(vessel.lon * 200) : null;
  useEffect(() => {
    if (!showPortTerrain || portLatKey === null || portLonKey === null) {
      portDataRef.current = null;
      setPortState((prev) => ({ status: 'off', data: null, rev: prev.rev + 1 }));
      return;
    }
    const controller = new AbortController();
    setPortState((prev) => ({ status: 'loading', data: null, rev: prev.rev + 1 }));
    fetchPortAndTerrainData(
      vessel.lat,
      vessel.lon,
      controller.signal,
      (partial) => {
        if (controller.signal.aborted || !partial) return;
        portDataRef.current = partial;
        setPortState((prev) => ({ status: 'ready_base', data: partial, rev: prev.rev + 1 }));
      }
    )
      .then((res) => {
        if (controller.signal.aborted) return;
        portDataRef.current = res;
        if (res && res.hasLand) {
          setPortState((prev) => ({ status: 'ready', data: res, rev: prev.rev + 1 }));
        } else {
          setPortState((prev) => ({ status: 'open_water', data: null, rev: prev.rev + 1 }));
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setPortState((prev) => (prev.data ? { status: 'ready', data: prev.data, rev: prev.rev + 1 } : { status: 'error', data: null, rev: prev.rev + 1 }));
        }
      });
    return () => controller.abort();
  }, [showPortTerrain, vessel?.mmsi, portLatKey, portLonKey]);

  const clearPortRoot = (portRoot) => {
    portDisposableTexturesRef.current.forEach((tex) => {
      if (tex && typeof tex.dispose === 'function') tex.dispose();
    });
    portDisposableTexturesRef.current = [];
    if (portRoot) disposeObjectRecursive(portRoot);
  };

  // Rebuild 3D port & terrain meshes whenever data or theme changes
  useEffect(() => {
    const portRoot = portRootRef.current;
    if (!portRoot) return;
    clearPortRoot(portRoot);
    lastNearbySignatureRef.current = '';

    const canShow = showPortTerrain
      && (portState.status === 'ready_base' || portState.status === 'ready')
      && portState.data?.hasLand
      && vesselRef.current;
    if (!canShow) return;

    const hero = vesselRef.current;
    const cat = getShipCategory(hero.type, hero);
    const scale = getVesselScale(hero, cat);
    const unitsPerM = getWorldUnitsPerMeter(hero, cat, scale);
    const built = buildPortTerrainGroup(portState.data, hero.lat, hero.lon, unitsPerM, layers.aisDark);
    if (Array.isArray(built.userData?.disposableTextures)) {
      portDisposableTexturesRef.current.push(...built.userData.disposableTextures);
    }
    portRoot.add(built);
  }, [portState, showPortTerrain, layers.aisDark, vessel?.mmsi]);

  const clearBrandingRoot = (brandingRoot) => {
    brandingTexturesRef.current.forEach((tex) => {
      if (tex && typeof tex.dispose === 'function') tex.dispose();
    });
    brandingTexturesRef.current = [];
    flagAnimRef.current = null;
    if (brandingRoot) disposeObjectRecursive(brandingRoot);
  };

  const applyBranding = (brandingRoot, targetVessel, category, isDark) => {
    if (!brandingRoot || !targetVessel) return;
    clearBrandingRoot(brandingRoot);
    const built = buildVesselBranding(targetVessel, category, isDark);
    if (Array.isArray(built.group.userData?.disposableTextures)) {
      brandingTexturesRef.current.push(...built.group.userData.disposableTextures);
    }
    flagAnimRef.current = {
      mesh: built.flagMesh,
      base: built.flagBasePositions,
      width: built.flagW,
    };
    brandingRoot.add(built.group);
  };

  // Rebuild hull name decal & stern country flag only when vessel identity, flag, type, or theme changes
  useEffect(() => {
    if (!vessel || !brandingRootRef.current) return;
    const cat = getShipCategory(vessel.type, vessel);
    applyBranding(brandingRootRef.current, vessel, cat, layers.aisDark);
  }, [vessel?.mmsi, vessel?.name, vessel?.flag, vessel?.flag_code, vessel?.type, layers.aisDark]);

  useEffect(() => {
    vesselRef.current = vessel;
    if (vessel) {
      const cat = getShipCategory(vessel.type, vessel);
      setActiveCategory(cat);
      if (modelRootRef.current && activeCategoryRef.current !== cat) {
        activeCategoryRef.current = cat;
        buildShipModel(cat, modelRootRef.current, layers.aisDark);
      }
      if (vesselGroupRef.current) {
        vesselGroupRef.current.scale.setScalar(getVesselScale(vessel, cat));
      }
      setLiveMetrics({
        sog: typeof vessel.sog === 'number' ? vessel.sog : 0,
        heading: getVesselHeading(vessel),
        name: vessel.name || 'Vessel'
      });
    }
  }, [vessel, layers.aisDark]);

  const hasVessel = Boolean(vessel);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !hasVessel) return;

    const scene = new THREE.Scene();
    const horizonHex = layers.aisDark ? '#12243a' : '#c6ddf0';
    scene.background = new THREE.Color(horizonHex);

    const camera = new THREE.PerspectiveCamera(38, container.clientWidth / Math.max(1, container.clientHeight), 0.5, 2600);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = layers.aisDark ? 1.05 : 1.08;
    container.appendChild(renderer.domElement);

    const sunDir = new THREE.Vector3(42, 46, 30).normalize();

    // Seamless atmospheric horizon sky dome
    const skyGeo = new THREE.SphereGeometry(1300, 32, 16);
    const skyMat = createSkyDomeMaterial(layers.aisDark, sunDir);
    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyMesh);

    // Three-point nautical lighting for crisp specular steel, glass & soft shadows
    const hemiLight = new THREE.HemisphereLight(
      layers.aisDark ? 0x6ea8fe : 0xeef6ff,
      layers.aisDark ? 0x1e293b : 0x2b5575,
      layers.aisDark ? 0.72 : 0.98
    );
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(layers.aisDark ? 0xffdfb3 : 0xfff6e3, layers.aisDark ? 1.15 : 1.75);
    sunLight.position.copy(sunDir).multiplyScalar(75);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 190;
    sunLight.shadow.camera.left = -45;
    sunLight.shadow.camera.right = 45;
    sunLight.shadow.camera.top = 45;
    sunLight.shadow.camera.bottom = -45;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, layers.aisDark ? 0.52 : 0.42);
    rimLight.position.set(-45, 22, -40);
    scene.add(rimLight);

    // Realistic animated GLSL ocean / Great Lakes water stretching to the horizon
    const waterGeo = new THREE.PlaneGeometry(2600, 2600, 180, 180);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = createOceanShaderMaterial(layers.aisDark, sunDir);
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.y = 0.0;
    scene.add(waterMesh);

    // Subtle transparent shadow catcher sitting just on top of the ocean so the hull casts a crisp water shadow
    const shadowCatchGeo = new THREE.PlaneGeometry(60, 60);
    shadowCatchGeo.rotateX(-Math.PI / 2);
    const shadowCatchMat = new THREE.ShadowMaterial({ opacity: layers.aisDark ? 0.36 : 0.24 });
    const shadowCatcher = new THREE.Mesh(shadowCatchGeo, shadowCatchMat);
    shadowCatcher.position.y = 0.03;
    shadowCatcher.receiveShadow = true;
    scene.add(shadowCatcher);

    // Wave-synced animated stern Kelvin V-wake + curling bow spray (never buried under wave crests)
    const wakeMat = createWakeShaderMaterial(false);
    const wakeGeo = new THREE.PlaneGeometry(11.5, 34, 16, 28);
    wakeGeo.rotateX(-Math.PI / 2);
    const wakeMesh = new THREE.Mesh(wakeGeo, wakeMat);
    wakeMesh.renderOrder = 2;

    const bowWaveMat = createWakeShaderMaterial(true);
    const bowWaveGeo = new THREE.PlaneGeometry(8.2, 9.5, 16, 16);
    bowWaveGeo.rotateX(-Math.PI / 2);
    const bowWaveMesh = new THREE.Mesh(bowWaveGeo, bowWaveMat);
    bowWaveMesh.renderOrder = 2;

    scene.add(wakeMesh);
    scene.add(bowWaveMesh);

    // 360° True-North Compass Ring lying cleanly on the ocean plane around the hero ship
    const compassTex = createCompassRingTexture(layers.aisDark);
    const compassGeo = new THREE.PlaneGeometry(46, 46);
    compassGeo.rotateX(-Math.PI / 2);
    const compassMat = new THREE.MeshBasicMaterial({
      map: compassTex,
      transparent: true,
      depthWrite: false,
    });
    const compassMesh = new THREE.Mesh(compassGeo, compassMat);
    compassMesh.position.y = 0.16;
    compassMesh.renderOrder = 3;
    scene.add(compassMesh);

    // Fixed bow heading lubber arrow extending forward (-Z) from ship bow to compass ring
    const lubberGeo = new THREE.PlaneGeometry(0.32, 8.2);
    lubberGeo.rotateX(-Math.PI / 2);
    const lubberMat = new THREE.MeshBasicMaterial({
      color: 0xff4d15,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const lubberMesh = new THREE.Mesh(lubberGeo, lubberMat);
    lubberMesh.position.set(0, 0.17, -18.5);
    lubberMesh.renderOrder = 4;
    scene.add(lubberMesh);

    // Real-world Port, Piers, Buildings, Cranes & DEM Terrain container (North-Up, rotates with compass)
    const portRoot = new THREE.Group();
    scene.add(portRoot);
    portRootRef.current = portRoot;

    // Populate immediately if port data already cached for current vessel
    if (showPortTerrainRef.current && portDataRef.current?.hasLand && vesselRef.current) {
      const heroInit = vesselRef.current;
      const catInit = getShipCategory(heroInit.type, heroInit);
      const scaleInit = getVesselScale(heroInit, catInit);
      const unitsInit = getWorldUnitsPerMeter(heroInit, catInit, scaleInit);
      const built = buildPortTerrainGroup(portDataRef.current, heroInit.lat, heroInit.lon, unitsInit, layers.aisDark);
      if (Array.isArray(built.userData?.disposableTextures)) {
        portDisposableTexturesRef.current.push(...built.userData.disposableTextures);
      }
      portRoot.add(built);
    }

    // Nearby real AIS ships container
    const nearbyGroup = new THREE.Group();
    scene.add(nearbyGroup);
    nearbyGroupRef.current = nearbyGroup;
    nearbyMeshesRef.current = [];
    lastNearbySignatureRef.current = '';

    // Dynamic vessel root + model sub-group + hull name/stern flag branding
    const vesselGroup = new THREE.Group();
    const modelRoot = new THREE.Group();
    const brandingRoot = new THREE.Group();
    vesselGroup.add(modelRoot);
    vesselGroup.add(brandingRoot);
    scene.add(vesselGroup);

    vesselGroupRef.current = vesselGroup;
    modelRootRef.current = modelRoot;
    brandingRootRef.current = brandingRoot;

    const initialCategory = getShipCategory(vesselRef.current?.type, vesselRef.current);
    activeCategoryRef.current = initialCategory;
    buildShipModel(initialCategory, modelRoot, layers.aisDark);
    if (vesselRef.current) {
      applyBranding(brandingRoot, vesselRef.current, initialCategory, layers.aisDark);
    }
    vesselGroup.scale.setScalar(getVesselScale(vesselRef.current, initialCategory));

    // Orbit controls (closer zoom allowed to inspect hull/sails, wider zoom to see nearby traffic & 360° compass)
    const isTallRig = initialCategory === 'sailboat' || initialCategory === 'catamaran' || initialCategory === 'passenger';
    const isPortraitPhone = container.clientWidth < 520;
    let isOrbiting = false;
    let prevMouse = { x: 0, y: 0 };
    const cameraSpherical = {
      radius: isPortraitPhone ? (isTallRig ? 90 : 74) : (isTallRig ? 64 : 44),
      theta: 0.78,
      phi: isTallRig ? 1.12 : 1.04
    };

    const onMouseDown = (e) => {
      isOrbiting = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onMouseMove = (e) => {
      if (!isOrbiting) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      cameraSpherical.theta += dx * 0.006;
      cameraSpherical.phi = Math.max(0.18, Math.min(Math.PI / 2.08, cameraSpherical.phi - dy * 0.006));
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onMouseUp = () => { isOrbiting = false; };
    const onWheel = (e) => {
      e.preventDefault();
      cameraSpherical.radius = Math.max(14, Math.min(460, cameraSpherical.radius + e.deltaY * 0.1));
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('wheel', onWheel, { passive: false });

    let prevTouch = null;
    let prevPinchDist = null;
    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        prevTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length === 2) {
        prevPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    };
    const onTouchMove = (e) => {
      if (e.touches.length === 1 && prevTouch) {
        const dx = e.touches[0].clientX - prevTouch.x;
        const dy = e.touches[0].clientY - prevTouch.y;
        cameraSpherical.theta += dx * 0.008;
        cameraSpherical.phi = Math.max(0.22, Math.min(Math.PI / 2.08, cameraSpherical.phi - dy * 0.008));
        prevTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length === 2 && prevPinchDist) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        cameraSpherical.radius = Math.max(14, Math.min(460, cameraSpherical.radius + (prevPinchDist - dist) * 0.24));
        prevPinchDist = dist;
      }
    };
    const onTouchEnd = () => {
      prevTouch = null;
      prevPinchDist = null;
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    const rebuildNearbyShips = (hero, vesselsList) => {
      const catHero = getShipCategory(hero?.type, hero);
      const heroScale = getVesselScale(hero, catHero);
      const unitsPerM = getWorldUnitsPerMeter(hero, catHero, heroScale);
      const portActive = Boolean(showPortTerrainRef.current && portDataRef.current?.hasLand);
      const nearby = computeNearbyShips(hero, vesselsList, { portActive, worldUnitsPerMeter: unitsPerM });
      const sig = `${hero?.mmsi || ''}:${portActive ? 'P' : 'O'}:${Math.round(getVesselHeading(hero))}:${nearby
        .map((n) => `${n.vessel.mmsi}@${Math.round(n.x)},${Math.round(n.z)},${Math.round(getVesselHeading(n.vessel))}`)
        .join('|')}`;
      if (sig === lastNearbySignatureRef.current) return;
      lastNearbySignatureRef.current = sig;

      // Clear & dispose previous nearby ships cleanly
      disposeObjectRecursive(nearbyGroup);
      nearbyMeshesRef.current = [];

      const heroHeading = getVesselHeading(hero);
      const { antX: heroAntX, antZ: heroAntZ } = portActive
        ? getAntennaLocalXZ(hero, unitsPerM)
        : { antX: 0, antZ: 0 };
      const metaList = [];

      nearby.forEach((item, idx) => {
        const nv = item.vessel;
        const nCat = getShipCategory(nv.type, nv);
        // When port terrain is active, scale every nearby vessel 1:1 with the real piers/slips
        // so tiny marina yachts fit neatly in their slips and full freighters look true to size!
        let nScale;
        if (portActive) {
          const realLenM = Number(nv?.length) > 4 ? Number(nv.length) : getDefaultLengthMeters(nCat);
          nScale = Math.max(0.18, Math.min(1.45, (realLenM * unitsPerM) / getNominalHullLength(nCat)));
        } else {
          nScale = Math.min(0.86, Math.max(0.56, getVesselScale(nv, nCat) * 0.78));
        }

        const g = new THREE.Group();
        const mRoot = new THREE.Group();
        buildShipModel(nCat, mRoot, layers.aisDark);
        g.add(mRoot);
        g.scale.setScalar(nScale);

        const relOtherRad = ((getVesselHeading(nv) - heroHeading) * Math.PI) / 180;
        const rotY = -relOtherRad;

        // Place nearby hull center relative to hero's antenna origin, subtracting nearby ship's own antenna offset
        let px = heroAntX + item.x;
        let pz = heroAntZ + item.z;
        if (portActive) {
          const { antX: nAntX, antZ: nAntZ } = getAntennaLocalXZ(nv, unitsPerM);
          const cosR = Math.cos(rotY);
          const sinR = Math.sin(rotY);
          px -= (nAntX * cosR + nAntZ * sinR);
          pz -= (-nAntX * sinR + nAntZ * cosR);
        }

        g.position.set(px, getWaterlineOffset(nCat) * nScale, pz);
        g.rotation.y = rotY;

        nearbyGroup.add(g);

        const entry = {
          mmsi: String(nv.mmsi),
          name: nv.name || 'Vessel',
          distLabel: formatNearbyDist(item.distM),
          cat: nCat,
          scale: nScale,
          baseY: getWaterlineOffset(nCat) * nScale,
          rotY,
          x: px,
          z: pz,
          phase: idx * 1.17,
          underway: !isMooredVessel(nv),
          group: g,
        };
        nearbyMeshesRef.current.push(entry);
        metaList.push({
          mmsi: entry.mmsi,
          name: entry.name,
          distLabel: entry.distLabel,
          dotColor: (SHIP_CATEGORY_META[nCat] || SHIP_CATEGORY_META.cargo).dotColor,
        });
      });

      setNearbyMeta(metaList);
    };

    let animId;
    let openTravelZ = 0;
    let wakeFoamScroll = 0;
    let driftZ = 0;
    let lastFixKey = '';
    let lastNearbyCheck = -10;
    const clock = new THREE.Clock();
    const target = new THREE.Vector3(0, 2.2, 0);
    const proj = new THREE.Vector3();
    const anchorVec = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = Math.min(0.05, clock.getDelta());
      const elapsedTime = clock.getElapsedTime();

      const currentVessel = vesselRef.current;
      const cat = activeCategoryRef.current || 'cargo';
      const realSog = typeof currentVessel?.sog === 'number' ? currentVessel.sog : 0;
      const heroHeading = getVesselHeading(currentVessel);
      const underway = !isMooredVessel(currentVessel);

      // Refresh nearby real AIS ships every ~1.5s
      if (elapsedTime - lastNearbyCheck >= 1.5) {
        lastNearbyCheck = elapsedTime;
        rebuildNearbyShips(currentVessel, allVesselsRef.current);
      }

      // Dead-reckon real-world shoreline, piers, buildings, and anchored nearby vessels astern (+Z)
      // when underway so the vessel visibly moves past terrain in exact lockstep with the water.
      // Reset driftZ whenever the selected vessel or its GPS fix updates.
      const fixKey = `${currentVessel?.mmsi || ''}|${currentVessel?.lat ?? ''}|${currentVessel?.lon ?? ''}|${currentVessel?.time_utc ?? ''}`;
      if (fixKey !== lastFixKey) {
        lastFixKey = fixKey;
        driftZ = 0;
      }

      const scale = vesselGroup.scale.x;
      const unitsPerMNow = getWorldUnitsPerMeter(currentVessel, cat, scale);
      const portActive = Boolean(showPortTerrainRef.current && portDataRef.current?.hasLand);

      if (underway) {
        const foamSpeed = Math.max(1.2, Math.min(6.5, realSog * 0.36));
        wakeFoamScroll -= delta * foamSpeed;
        if (portActive) {
          // 1 knot = 0.514444 m/s -> exact 1:1 world units/sec matching piers & terrain scale
          const driftUnitsPerSec = Math.max(0.05, realSog * 0.514444 * unitsPerMNow);
          const maxDriftZ = Math.max(180, Math.min(900, 1800 * unitsPerMNow));
          driftZ = Math.min(maxDriftZ, driftZ + delta * driftUnitsPerSec);
        } else {
          openTravelZ -= delta * foamSpeed;
        }
      }
      const waterTravelZ = portActive ? -driftZ : openTravelZ;
      waterMat.uniforms.uTime.value = elapsedTime;
      waterMat.uniforms.uTravelZ.value = waterTravelZ;
      wakeMat.uniforms.uTime.value = elapsedTime;
      wakeMat.uniforms.uTravelZ.value = waterTravelZ;
      wakeMat.uniforms.uFoamScroll.value = wakeFoamScroll;
      bowWaveMat.uniforms.uTime.value = elapsedTime;
      bowWaveMat.uniforms.uTravelZ.value = waterTravelZ;
      bowWaveMat.uniforms.uFoamScroll.value = wakeFoamScroll;

      // Seat hull accurately right at its waterline with realistic wave bobbing (+ gentle breeze heel for sailboats)
      const baseWaterlineY = getWaterlineOffset(cat) * vesselGroup.scale.y;
      const motionAmp = underway ? 1.0 : 0.35;
      const heave = Math.sin(elapsedTime * 1.7) * 0.045 * motionAmp;
      const pitchBob = Math.sin(elapsedTime * 1.95) * 0.012 * motionAmp;
      const sailHeel = cat === 'sailboat' && underway ? -0.08 : (cat === 'catamaran' && underway ? -0.018 : 0);
      const rollBob = sailHeel + Math.cos(elapsedTime * 1.55) * 0.016 * motionAmp;

      vesselGroup.position.set(0, baseWaterlineY + heave, 0);
      vesselGroup.rotation.set(pitchBob, 0, rollBob);

      // Scale & rotate 360° compass ring + accurate 3D port terrain so N always points True North.
      // Shift portRoot so the hero vessel's exact AIS GPS antenna (to_bow/to_stern/to_port/to_starboard)
      // starts precisely over its real (lat, lon) pier/berth coordinate and drifts astern (+Z) while underway.
      const compassScale = Math.max(0.88, Math.min(1.22, scale));
      const headingRad = (heroHeading * Math.PI) / 180;
      compassMesh.scale.setScalar(compassScale);
      compassMesh.rotation.y = headingRad;
      const { antX: heroAntX, antZ: heroAntZ } = getAntennaLocalXZ(currentVessel, unitsPerMNow);
      const activeDriftZ = portActive ? driftZ : 0;
      portRoot.position.set(heroAntX, 0, heroAntZ + activeDriftZ);
      portRoot.rotation.y = headingRad;
      nearbyGroup.position.set(0, 0, activeDriftZ);
      const lubberDist = 14.5 * compassScale;
      lubberMesh.position.set(0, 0.17, -lubberDist - 2.6);
      lubberMesh.scale.set(1, 1, Math.max(0.65, compassScale * 0.85));

      // Wave-riding bow spray + trailing turbulent Kelvin V-wake (vanish cleanly when moored)
      const anchors = getWakeAnchors(cat);
      wakeMesh.visible = underway;
      bowWaveMesh.visible = underway;
      if (underway) {
        const speedNorm = Math.max(0.35, Math.min(1.4, realSog / 12.0));
        const wakeScaleZ = (0.65 + speedNorm * 0.55) * scale;
        wakeMesh.scale.set((0.78 + speedNorm * 0.34) * scale, 1, wakeScaleZ);
        wakeMesh.position.z = anchors.sternZ * scale + (17.0 * wakeScaleZ) - 1.1 * scale;
        wakeMat.uniforms.uStrength.value = 0.58 + 0.32 * speedNorm;

        const bowScaleZ = (0.78 + speedNorm * 0.25) * scale;
        bowWaveMesh.scale.set((anchors.halfBeam / 2.1) * (0.86 + speedNorm * 0.24) * scale, 1, bowScaleZ);
        bowWaveMesh.position.z = anchors.bowZ * scale + 3.2 * bowScaleZ;
        bowWaveMat.uniforms.uStrength.value = 0.5 + 0.34 * speedNorm;
      }

      // Animate stern country flag rippling in the breeze (faster ripple when underway)
      const fa = flagAnimRef.current;
      if (fa && fa.mesh && fa.base) {
        const pos = fa.mesh.geometry.attributes.position;
        const arr = pos.array;
        const base = fa.base;
        const windAmp = underway ? (0.14 + Math.min(0.14, realSog * 0.008)) : 0.1;
        const windSpeed = underway ? (5.2 + Math.min(4.0, realSog * 0.25)) : 3.2;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = base[i];
          const by = base[i + 1];
          const u = Math.max(0, Math.min(1, bx / Math.max(0.1, fa.width))); // 0 at flagpole, 1 at trailing edge
          arr[i + 2] = Math.sin(u * 6.0 - elapsedTime * windSpeed + by * 1.4) * windAmp * Math.pow(u, 1.15);
          arr[i + 1] = by - Math.sin(u * 2.5 - elapsedTime * (windSpeed * 0.6)) * 0.025 * u;
        }
        pos.needsUpdate = true;
        fa.mesh.geometry.computeVertexNormals();
      }

      // Spin all open-array marine radar scanners on hero & nearby vessels
      modelRoot.traverse((obj) => {
        if (obj.userData && obj.userData.spinSpeed) {
          obj.rotation.y += delta * obj.userData.spinSpeed;
        }
      });
      nearbyMeshesRef.current.forEach((n) => {
        const mAmp = n.underway ? 0.9 : 0.35;
        n.group.position.y = n.baseY + Math.sin(elapsedTime * 1.4 + n.phase) * 0.05 * mAmp;
        n.group.rotation.z = Math.cos(elapsedTime * 1.3 + n.phase) * 0.014 * mAmp;
      });

      // Adjust camera focus height cleanly for tall sails / cruise decks
      const targetY = cat === 'sailboat' || cat === 'catamaran' ? 6.2 : (cat === 'passenger' ? 4.2 : 2.2);
      target.y += (targetY - target.y) * Math.min(1, delta * 5);

      // Smooth orbit camera centered on hull
      const camX = target.x + cameraSpherical.radius * Math.sin(cameraSpherical.phi) * Math.sin(cameraSpherical.theta);
      const camY = Math.max(1.2, target.y + cameraSpherical.radius * Math.cos(cameraSpherical.phi));
      const camZ = target.z + cameraSpherical.radius * Math.sin(cameraSpherical.phi) * Math.cos(cameraSpherical.theta);
      camera.position.set(camX, camY, camZ);
      camera.lookAt(target);

      const cw = container.clientWidth;
      const ch = container.clientHeight;

      // Project crisp HTML ship-name badge directly over the hero model
      const heroEl = heroLabelRef.current;
      if (heroEl) {
        anchorVec.set(0, getLabelAnchorY(cat, scale), 0);
        proj.copy(anchorVec).project(camera);
        if (proj.z < 1 && proj.x > -1.05 && proj.x < 1.05 && proj.y > -1.05 && proj.y < 1.05) {
          const sx = ((proj.x + 1) * cw) / 2;
          const sy = Math.max(54, ((-proj.y + 1) * ch) / 2);
          heroEl.style.display = 'flex';
          heroEl.style.left = `${sx}px`;
          heroEl.style.top = `${sy}px`;
        } else {
          heroEl.style.display = 'none';
        }
      }

      // Project crisp HTML ship-name badge directly over each nearby ship model
      nearbyMeshesRef.current.forEach((n) => {
        const el = nearbyLabelElsRef.current.get(n.mmsi);
        if (!el) return;
        anchorVec.set(
          n.x + nearbyGroup.position.x,
          n.baseY + getLabelAnchorY(n.cat, n.scale),
          n.z + nearbyGroup.position.z
        );
        proj.copy(anchorVec).project(camera);
        if (proj.z < 1 && proj.z > -1 && proj.x > -1.02 && proj.x < 1.02 && proj.y > -1.02 && proj.y < 1.02) {
          const sx = ((proj.x + 1) * cw) / 2;
          const sy = ((-proj.y + 1) * ch) / 2;
          el.style.display = 'flex';
          el.style.left = `${sx}px`;
          el.style.top = `${sy}px`;
        } else {
          el.style.display = 'none';
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', handleResize);
      clearPortRoot(portRoot);
      clearBrandingRoot(brandingRoot);
      disposeObjectRecursive(nearbyGroup);
      disposeObjectRecursive(modelRoot);
      compassTex.dispose();
      compassGeo.dispose();
      compassMat.dispose();
      lubberGeo.dispose();
      lubberMat.dispose();
      wakeMat.dispose();
      wakeGeo.dispose();
      bowWaveMat.dispose();
      bowWaveGeo.dispose();
      shadowCatchGeo.dispose();
      shadowCatchMat.dispose();
      waterGeo.dispose();
      waterMat.dispose();
      skyGeo.dispose();
      skyMat.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      vesselGroupRef.current = null;
      modelRootRef.current = null;
      brandingRootRef.current = null;
      portRootRef.current = null;
      nearbyGroupRef.current = null;
      nearbyMeshesRef.current = [];
      activeCategoryRef.current = null;
      renderer.dispose();
    };
  }, [layers, hasVessel]);

  const catMeta = SHIP_CATEGORY_META[activeCategory] || SHIP_CATEGORY_META.cargo;
  const pingInfo = getPingAge(vessel);
  const moored = isMooredVessel(vessel);

  if (!vessel) {
    return (
      <div className={`w-full h-full flex items-center justify-center p-6 ${layers.aisDark ? 'bg-[#0b172a] text-gray-100' : 'bg-[#e6eef6] text-tactical-text'}`}>
        <div className="max-w-sm w-full bg-white/95 border border-tactical-border rounded-lg shadow-xl p-6 text-center font-mono flex flex-col items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-tactical-orange/15 text-tactical-orange flex items-center justify-center">
            <Anchor className="w-5 h-5" />
          </div>
          <h2 className="text-sm font-bold text-tactical-text">No vessel selected</h2>
          <p className="text-xs text-tactical-muted leading-relaxed">
            Click any ship on the Live Map or in the Fleet Directory to inspect its 3D model, hull markings, flag, and surrounding shoreline.
          </p>
          <button
            onClick={onReturnToGlobe}
            className="mt-1 flex items-center gap-1.5 bg-tactical-orange hover:bg-[#e03d07] text-white px-4 py-2 rounded font-semibold text-xs shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Open Live Map</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {/* 3D WebGL Canvas */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing touch-none" />

      {/* Crisp 3D-Projected Ship Name Label on Hero Model */}
      <div
        ref={heroLabelRef}
        className="absolute pointer-events-none z-10 flex-col items-center"
        style={{ transform: 'translate(-50%, -100%)', display: 'none' }}
      >
        <div className="bg-white/95 backdrop-blur-sm border border-tactical-orange px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
          <span className={`w-2 h-2 rounded-full ${catMeta.dotColor} shrink-0`} />
          <span className="text-[11px] font-bold text-tactical-text leading-none">
            {liveMetrics.name}
          </span>
        </div>
        <div className="w-px h-3.5 bg-tactical-orange/85" />
        <div className="w-1.5 h-1.5 rounded-full bg-tactical-orange shadow" />
      </div>

      {/* Crisp 3D-Projected Ship Name Labels on Each Nearby Model */}
      {nearbyMeta.map((n) => (
        <div
          key={n.mmsi}
          ref={(el) => {
            if (el) nearbyLabelElsRef.current.set(n.mmsi, el);
            else nearbyLabelElsRef.current.delete(n.mmsi);
          }}
          className="absolute pointer-events-none z-10 flex-col items-center"
          style={{ transform: 'translate(-50%, -100%)', display: 'none' }}
        >
          <div className="bg-white/90 backdrop-blur-sm border border-tactical-border px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
            <span className={`w-1.5 h-1.5 rounded-full ${n.dotColor} shrink-0`} />
            <span className="text-[10px] font-semibold text-tactical-text leading-none">
              {n.name}
            </span>
            <span className="text-[9px] text-tactical-muted leading-none">
              · {n.distLabel}
            </span>
          </div>
          <div className="w-px h-2.5 bg-gray-400/75" />
        </div>
      ))}

      {/* Bottom Vessel Readout */}
      <div className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-6 left-2.5 right-2.5 sm:right-auto sm:left-8 pointer-events-none bg-white/95 backdrop-blur-md border border-tactical-border px-3 sm:px-4 py-2 sm:py-2.5 rounded shadow-lg flex items-center gap-2.5 sm:gap-3.5 font-mono z-20">
        <div className={`w-3 h-3 rounded-full ${catMeta.dotColor} ${moored ? '' : 'animate-pulse'} shrink-0`} />
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-tactical-text tracking-wide">
              {liveMetrics.name}
            </span>
            <span className={`text-[9px] px-2 py-0.5 rounded font-semibold border ${catMeta.badgeClass}`}>
              {catMeta.shortLabel}
            </span>
          </div>
          <div className="text-xs font-semibold text-tactical-dim flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-tactical-text">{liveMetrics.sog} kn</span>
            <span className="text-[10px] text-tactical-muted">({(liveMetrics.sog * 1.852).toFixed(1)} km/h)</span>
            <span className="text-[10px] text-tactical-muted">· {String(Math.round(liveMetrics.heading)).padStart(3, '0')}°T</span>
            <span className={`text-[10px] font-semibold ${moored ? 'text-amber-600' : pingInfo.isRecent ? 'text-emerald-600' : 'text-amber-600'}`}>
              ● {moored ? `Moored · ${pingInfo.label}` : pingInfo.label}
            </span>
            {nearbyMeta.length > 0 && (
              <span className="text-[10px] text-tactical-muted">
                · {nearbyMeta.length} nearby
              </span>
            )}
            {showPortTerrain && portState.status === 'ready_base' && (
              <span className="text-[10px] text-sky-700 animate-pulse">
                · Shoreline loaded · loading piers...
              </span>
            )}
            {showPortTerrain && portState.status === 'ready' && portState.data && (
              <span className="text-[10px] text-sky-700 font-semibold">
                · Port: {portState.data.stats.pierCount} piers, {portState.data.stats.buildingCount} bldgs
              </span>
            )}
            {showPortTerrain && portState.status === 'loading' && (
              <span className="text-[10px] text-tactical-muted animate-pulse">
                · Loading port terrain...
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Top Right Controls */}
      <div className="absolute top-2.5 left-2.5 right-2.5 sm:left-auto sm:top-4 sm:right-6 flex items-center justify-end gap-1.5 sm:gap-2 z-20 flex-wrap">
        <button
          onClick={() => setShowPortTerrain((prev) => !prev)}
          className={`flex items-center gap-1.5 border px-2 sm:px-2.5 py-1.5 rounded shadow-sm text-xs font-medium font-mono transition-all cursor-pointer ${
            showPortTerrain
              ? 'bg-sky-600 text-white border-sky-700 hover:bg-sky-700'
              : 'bg-white/95 hover:bg-gray-100 text-tactical-text border-tactical-border'
          }`}
          title="Toggle real-world satellite terrain, piers, buildings & cranes"
        >
          <Anchor className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Port &amp; Terrain</span>
          <span className="sm:hidden font-bold">Port</span>
        </button>

        <button
          onClick={onReturnToGlobe}
          className="flex items-center gap-1.5 bg-white/95 hover:bg-[#ff4d15] hover:text-white text-tactical-text border border-tactical-border px-2.5 sm:px-3 py-1.5 rounded shadow-sm text-xs font-medium font-mono transition-all active:scale-95 cursor-pointer"
          title="Return to Live Map"
        >
          <MapIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Return to Live Map</span>
          <span className="sm:hidden font-bold">Map</span>
        </button>

        {onToggleDrawer && (
          <button
            onClick={onToggleDrawer}
            className={`flex items-center gap-1.5 border px-2 sm:px-2.5 py-1.5 rounded shadow-sm text-xs font-medium font-mono transition-all cursor-pointer ${
              showDrawer
                ? 'bg-tactical-orange text-white border-tactical-orange'
                : 'bg-white/95 hover:bg-gray-100 text-tactical-text border-tactical-border'
            }`}
            title="Toggle Ship Details"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ship Details</span>
            <span className="sm:hidden font-bold">Specs</span>
          </button>
        )}

        <div className="hidden lg:flex bg-white/95 border border-tactical-border rounded px-2.5 py-1.5 items-center gap-2 text-xs font-mono text-tactical-muted shadow-sm">
          <Eye className="w-3.5 h-3.5 text-tactical-orange" />
          <span>Drag to orbit · Scroll to zoom</span>
        </div>
      </div>

      {/* Live Mini GPS Screen Widget */}
      {!showDrawer && (
        <MiniGpsScreen
          vessel={vessel}
          trackSegments={trackSegments}
          onExpandToFullMap={onReturnToGlobe}
        />
      )}
    </div>
  );
}
