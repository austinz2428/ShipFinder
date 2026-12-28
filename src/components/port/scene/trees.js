import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Woods, parks and gardens are where the map puts them; the single trees within them are planted by eye.

const rand = (n) => { const s = Math.sin(n * 91.7 + 4.1) * 43758.5453; return s - Math.floor(s); };
const paint = (g, hex) => {
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i += 1) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  g.deleteAttribute('uv');
  return g.index ? g.toNonIndexed() : g;
};
const blob = (r, x, y, z, detail) => { const g = new THREE.IcosahedronGeometry(r, detail); g.scale(1, 0.92, 1); g.translate(x, y, z); return paint(g, 0xffffff); };
const cone = (r, h, y, n) => { const g = new THREE.ConeGeometry(r, h, n); g.translate(0, y, 0); return paint(g, 0xe2ece4); };
const trunk = (r, h, n) => { const g = new THREE.CylinderGeometry(r * 0.7, r, h, n); g.translate(0, h / 2, 0); return paint(g, 0x8a7a68); };
// Unit trees, about one metre tall
const SHAPES = {
  leafy: [() => [trunk(0.035, 0.42, 5), blob(0.3, 0, 0.62, 0, 1), blob(0.21, 0.17, 0.5, 0.08, 1), blob(0.2, -0.15, 0.52, -0.1, 1)], () => [blob(0.36, 0, 0.6, 0, 0)]],
  fir: [() => [trunk(0.03, 0.2, 5), cone(0.23, 0.45, 0.36, 8), cone(0.17, 0.4, 0.58, 8), cone(0.11, 0.34, 0.83, 8)], () => [cone(0.2, 0.88, 0.55, 5)]],
};
const BARE = [0xb9aea2, 0xada297, 0xc2b8ac, 0xa59c93, 0xb4a89d], FROST = new THREE.Color(0xf4f7f8);
const GREENS = [0x86b093, 0x7ba889, 0x92b793, 0x6f9e84, 0x9abb95];

export function createTrees(port, relief, kindAt, { dark, limit, snow = 0, bare = false }) {
  const root = new THREE.Group(), own = [], cells = new Map(), spots = [];
  const [x0, z0, x1, z1] = port.box, step = 13;
  const chance = { 0: 0.1, 1: 0.85, 3: 0.006, 4: 0.06, 5: 0.26, 20: 0.035 };
  let n = 0;
  for (let z = z0; z < z1; z += step) for (let x = x0; x < x1; x += step) {
    n += 1;
    const px = x + rand(n) * step, pz = z + rand(n + 0.5) * step, kind = kindAt(px, pz), p = chance[kind];
    if (p && rand(n + 0.25) < p * (Math.hypot(px, pz) > 3800 ? 0.6 : 1)) spots.push([px, pz, kind, rand(n + 0.75)]);
  }
  const share = Math.min(1, limit / spots.length);
  const cold = Math.abs(port.lat) > 44 ? 0.55 : Math.abs(port.lat) > 36 ? 0.25 : 0.08;
  spots.forEach(([x, z, kind, r], i) => {
    if (rand(i + 0.33) > share) return;
    const shape = rand(i + 0.9) < (kind === 1 ? cold : cold * 0.35) ? 'fir' : 'leafy', id = `${shape},${Math.floor(x / 1100)},${Math.floor(z / 1100)}`;
    if (!cells.has(id)) cells.set(id, []);
    cells.get(id).push([x, z, (kind === 1 ? 11 : 8) + r * 7, i]);
  });
  const geo = {};
  Object.entries(SHAPES).forEach(([k, makers]) => { geo[k] = makers.map((f) => { const g = mergeGeometries(f()); own.push(g); return g; }); });
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  own.push(mat);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), scale = new THREE.Vector3(), color = new THREE.Color();
  const groups = [];
  cells.forEach((list, id) => {
    const [shape, cx, cz] = id.split(',');
    const lods = geo[shape].map((g) => new THREE.InstancedMesh(g, mat, list.length));
    list.forEach(([x, z, h, i], k) => {
      m.compose(pos.set(x, relief.height(x, z), z), q.setFromAxisAngle(up, i), scale.set(h, h * (shape === 'fir' ? 1.35 : 1), h));
      color.set((bare && shape !== 'fir' && port.lat > 30 ? BARE : GREENS)[i % 5]).lerp(FROST, snow * (shape === 'fir' ? 0.42 : 0.4)).multiplyScalar((dark ? 0.55 : 1) * (shape === 'fir' ? 0.86 : 1));
      lods.forEach((l) => { l.setMatrixAt(k, m); l.setColorAt(k, color); });
    });
    lods.forEach((l) => { l.castShadow = true; l.computeBoundingSphere(); root.add(l); });
    groups.push({ lods, x: (Number(cx) + 0.5) * 1100, z: (Number(cz) + 0.5) * 1100 });
  });
  return {
    root, count: Math.round(spots.length * share),
    update(camera) {
      groups.forEach((g) => {
        const near = Math.hypot(camera.position.x - g.x, camera.position.y, camera.position.z - g.z) < 1900;
        g.lods[0].visible = near;
        g.lods[1].visible = !near;
      });
    },
    dispose() { groups.forEach((g) => g.lods.forEach((l) => l.dispose())); own.forEach((o) => o.dispose()); },
  };
}
