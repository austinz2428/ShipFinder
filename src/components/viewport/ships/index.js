import * as THREE from 'three';
import { Kit, clamp, lerp } from './kit';
import { shipMaterials } from './materials';
import { MODELS, shipDimensions, shipModelKey } from './classify';
import { createSmoke } from './smoke';
import * as merchant from './merchant';
import * as passenger from './passenger';
import * as working from './working';
import * as guard from './guard';
import { unitOf } from './fleet';
import { loadFlag, paintedText, resolveVesselFlagCode } from '../../../utils/vesselBranding';
import { isMooredVessel } from '../../../utils/vesselFilters';
import { dimensionsOf } from '../../../utils/ship';

const BUILD = {
  ...merchant, ...passenger, ...working, ...guard,
  dredger: (k, o) => merchant.coaster(k, { ...o, dredger: true }),
  riverTanker: (k, o) => merchant.riverBarge(k, { ...o, tank: true }),
  pilot: (k, o) => working.launch(k, { ...o, livery: 'pilot' }),
  rescue: (k, o) => working.launch(k, { ...o, livery: 'rescue' }),
  patrol: (k, o) => working.launch(k, { ...o, livery: 'patrol' }),
  workboat: (k, o) => working.launch(k, { ...o, livery: 'workboat' }),
};

function textMaterial(text, light) {
  const { texture, aspect } = paintedText(text, { light });
  const mat = new THREE.MeshStandardMaterial({ map: texture, transparent: true, depthWrite: false, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  return { mat, aspect };
}

/** Lettering that follows the curve of the hull: `at(u, v)` gives points on the shell. */
function decal(at, mat, nu = 24, nv = 4) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nv; j += 1) for (let i = 0; i <= nu; i += 1) {
    pos.push(...at(i / nu, j / nv));
    uv.push(i / nu, j / nv);
  }
  for (let j = 0; j < nv; j += 1) for (let i = 0; i < nu; i += 1) {
    const a = j * (nu + 1) + i, b = a + 1, c = b + nu + 1, d = c - 1;
    idx.push(a, b, c, a, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.renderOrder = 2;
  return mesh;
}

/** Is the hull dark enough at the lettering for white paint? */
function hullIsDark(k, L) {
  const p = k.parts.hull || k.parts.gloss;
  let best = null, score = Infinity;
  for (let i = 0; i < p.pos.length; i += 3) {
    const d = Math.abs(p.pos[i + 2] + L * 0.3) + Math.abs(p.pos[i + 1] - k.nameAt) * 6;
    if (d < score) { score = d; best = i; }
  }
  return p.col[best] * 0.3 + p.col[best + 1] * 0.59 + p.col[best + 2] * 0.11 < 0.3;
}

const LOADS = new Set(['container', 'bulker', 'carCarrier', 'coaster', 'dredger', 'riverBarge', 'riverTanker', 'laker', 'lakerBulk', 'lakerClassic', 'tanker', 'gasCarrier']);

/** Metres the hull sits above (or, negative, below) its designed waterline, from the reported draught. */
export function rideHeight(v, key, T) {
  const { draught } = dimensionsOf(v);
  // A joined tug's draught counts only when she reports for the whole unit
  if (!draught || !(LOADS.has(key) || (key === 'tugBarge' && !unitOf(v)?.aft))) return 0;
  return clamp(T - draught, -0.07 * T, 0.4 * T);
}

/**
 * Builds a ship from its AIS record. The group is in metres, waterline at y = 0, bow towards -Z.
 * `lite` drops rails and fine detail for ships seen in the distance.
 */
export function buildShip(v, { dark = false, lite = false, swing = 0 } = {}) {
  const key = shipModelKey(v);
  const dims = shipDimensions(v, key);
  const underway = !isMooredVessel(v);
  const k = new Kit({ seed: Math.abs(Number(v?.mmsi) || 1) * 7919, lite });
  for (let i = 0; i < 5; i += 1) k.rand();
  const spec = BUILD[key](k, { ...dims, v, swing, sails: underway });
  const { hull } = spec, { L, B } = hull;
  const own = [];
  const group = k.build(shipMaterials(dark));
  // The hull floats as deep as the crew say it does: high when empty, down to its marks when loaded
  const ship = new THREE.Group(), root = new THREE.Group(), ride = rideHeight(v, key, dims.T);
  ship.position.y = ride;
  root.add(ship);
  ship.add(group);

  const name = String(v?.name || '').trim().toUpperCase();
  const zn = -L / 2 + L * (spec.nameZ ?? 0.13);
  const top = hull.topY(zn), [h0, h1] = spec.nameH || [Math.max(0.6, top * 0.48), Math.max(0.6, top * 0.48) + top * 0.3];
  k.nameAt = (h0 + h1) / 2;
  const light = hullIsDark(k, L);
  if (name) {
    const { mat, aspect } = textMaterial(name, light);
    own.push(mat, mat.map);
    // Long names shrink rather than run into the stern
    const room = L * (1 - (spec.nameZ ?? 0.13)) * (spec.nameZ > 0.4 ? 0.82 : 0.42);
    const h = Math.min(h1 - h0, room / aspect), w = h * aspect, y0 = (h0 + h1 - h) / 2;
    for (const s of [-1, 1]) {
      ship.add(decal((a, b) => {
        const y = y0 + b * h, z = s < 0 ? lerp(zn, zn + w, a) : lerp(zn + w, zn, a);
        return [s * (hull.half(z, y) + 0.05 + B * 0.0045), y, z];
      }, mat));
    }
    if (!lite && !spec.noStern) {
      const yt = hull.topY(L / 2), half = hull.half(hull.zStern(yt * 0.6), yt * 0.6);
      const sh = Math.min(yt * 0.3, (half * 1.5) / aspect), sw = sh * aspect, y1 = yt * 0.56;
      ship.add(decal((a, b) => { const y = y1 + b * sh; return [(a - 0.5) * sw, y, hull.zStern(y) + 0.06 + B * 0.001]; }, mat));
    }
  }
  k.names.forEach((n) => {
    const { mat, aspect } = textMaterial(n.text, n.light);
    own.push(mat, mat.map);
    const w = n.h * aspect;
    ship.add(decal((a, b) => [n.x, n.y + b * n.h, n.z + (n.side < 0 ? a - 0.5 : 0.5 - a) * w], mat, 1, 1));
  });

  // Ensign staff at the stern. A ship whose country can't be determined flies nothing.
  const iso = resolveVesselFlagCode(v);
  const fs = clamp(0.55 + L * 0.0135, 0.75, 4.2) * (spec.flagS ?? 1), poleH = fs * 2;
  const staff = new THREE.Group();
  const fz = spec.flagZ ?? L / 2 - clamp(L * 0.004, 0.15, 0.8);
  staff.position.set(spec.flagX ?? 0, spec.flagY ?? hull.topY(fz), fz);
  staff.rotation.x = 0.2;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(fs * 0.018, fs * 0.026, poleH, 8), new THREE.MeshStandardMaterial({ color: 0xe6e3da, roughness: 0.5 }));
  pole.position.y = poleH / 2;
  pole.castShadow = true;
  staff.add(pole);
  own.push(pole.material);
  ship.add(staff);
  let flag = null, gone = false;
  if (iso) {
    loadFlag(iso).then((tex) => {
      if (!tex || gone) return;
      const ratio = clamp(tex.image.width / tex.image.height, 1, 2);
      const geo = new THREE.PlaneGeometry(fs * ratio, fs, lite ? 8 : 22, lite ? 3 : 8);
      geo.translate((fs * ratio) / 2, 0, 0);
      const mat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.85 });
      own.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = poleH - fs / 2 - fs * 0.06;
      mesh.rotation.y = -Math.PI / 2;
      mesh.castShadow = true;
      staff.add(mesh);
      flag = { mesh, base: Float32Array.from(geo.attributes.position.array), w: fs * ratio };
    });
  }

  const smoke = k.stacks.length ? createSmoke(k.stacks, { length: L, dark }) : null;
  if (smoke) ship.add(smoke.mesh);
  // The shape the hull cuts in the water: half its width at even steps from stem to stern
  const z0 = hull.zBow(-ride), z1 = hull.zStern(-ride);
  const waterline = { z0, z1, half: Float32Array.from({ length: 24 }, (_, i) => clamp(hull.half(lerp(z0, z1, i / 23), -ride) || 0, 0, B / 2)) };
  const phase = k.rand() * 20;
  const spinners = group.children.filter((c) => c.userData.spinSpeed);
  const height = new THREE.Box3().setFromObject(group).max.y;

  return {
    group: root, waterline, key, ride, label: MODELS[key][0], iso, L, B, T: dims.T, height: height + ride,
    eye: (([x, y, z]) => [x, y + ride, z])(k.eye || [0, height * 0.7, -L * 0.2]),
    bowZ: hull.zBow(0), sternZ: hull.zStern(0),
    // For making lines fast: the hull and a tug's towing points, in the frame of `deck`, which moves with the swell
    hull, deck: ship, tow: spec.tow || null,
    /** Animates smoke, flag and radar, and how she rides the water (not when `calm`). `time` in seconds. */
    update(time, dt, { underway: moving, speed, calm }) {
      if (!calm) {
        // Big hulls barely stir; a launch is never still
        const t = time + phase, lively = (moving ? 1 : 0.45) * (9 / (9 + B)), pace = 2.6 / Math.sqrt(1 + B / 6);
        ship.position.y = ride + Math.sin(t * pace * 0.8) * 0.12 * lively;
        ship.rotation.z = Math.sin(t * pace) * 0.028 * lively;
        ship.rotation.x = Math.sin(t * pace * 0.63 + 1) * 0.35 * lively / Math.max(20, L);
      }
      smoke?.update(time, { underway: moving, speed });
      spinners.forEach((s) => { s.rotation.y += dt * s.userData.spinSpeed; });
      if (!flag || lite) return;
      const p = flag.mesh.geometry.attributes.position, a = p.array, { base, w } = flag;
      const wind = moving ? clamp(0.45 + (speed || 0) / 22, 0.45, 1.15) : 0.4;
      for (let i = 0; i < a.length; i += 3) {
        const u = Math.max(0, base[i] / w), ph = u * 7.5 - time * (3 + wind * 4.4) + base[i + 1] / fs;
        const droop = (1 - Math.min(1, wind)) * u * u * w * 0.75;
        a[i] = base[i] * (1 - 0.1 * (1.2 - wind) * u);
        a[i + 1] = base[i + 1] - droop - Math.sin(ph * 0.6) * 0.03 * fs * u;
        a[i + 2] = Math.sin(ph) * 0.13 * fs * u ** 0.8;
      }
      p.needsUpdate = true;
      flag.mesh.geometry.computeVertexNormals();
    },
    dispose() {
      gone = true;
      smoke?.dispose();
      ship.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
      own.forEach((o) => o.dispose());
    },
  };
}

export { MODELS, shipModelKey, shipDimensions } from './classify';
