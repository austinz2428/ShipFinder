import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { QUAY } from './ground';
import { shipModelKey } from '../../viewport/ships';

// Cranes stand where OpenStreetMap maps them. Local axes: boom towards +z (the water), legs along x (the quay).

const paint = [], steel = [];
const Y = new THREE.Vector3(0, 1, 0);

function box(list, w, h, d, x, y, z, rx = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx);
  g.translate(x, y, z);
  list.push(g);
}
function rod(list, a, b, r, sides = 5) {
  const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), len = d.length();
  const g = new THREE.CylinderGeometry(r, r, len, sides, 1);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y, d.normalize()));
  g.translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2);
  list.push(g);
}
function take() {
  const out = [paint, steel].map((l) => {
    const g = l.length ? mergeGeometries(l.map((x) => x.toNonIndexed())) : null;
    l.forEach((x) => x.dispose());
    l.length = 0;
    return g;
  });
  return out;
}

/** Ship-to-shore gantry: rail span 30 m, boom at 42 m reaching 58 m over the water. */
function shipToShore(raised) {
  const G = 15, W = 9, H = 42, apex = 72;
  for (const x of [-W, W]) {
    for (const z of [-G, G]) {
      box(paint, 1.7, H, 1.9, x, H / 2 + 1.5, z);
      box(steel, 1.4, 1.6, 5.2, x, 0.9, z);
      for (const k of [-1.7, -0.6, 0.6, 1.7]) box(steel, 0.8, 0.8, 0.7, x + k, 0.4, z);
    }
    box(paint, 1.3, 2, G * 2, x, 16, 0);
    box(paint, 1.4, 2.4, G * 2 + 4, x, H, 0);
    rod(paint, [x, 17, -G], [x, H - 1, G], 0.55);
    rod(paint, [x, H, G], [x * 0.35, apex, G - 4], 0.75);
    rod(paint, [x, H, -G], [x * 0.35, apex, G - 4], 0.5);
  }
  for (const z of [-G, G]) {
    box(paint, W * 2 + 1.7, 2.2, 1.6, 0, 7, z);
    box(paint, W * 2 + 1.7, 2.6, 1.7, 0, H, z);
  }
  box(paint, 7.5, 1.6, 1.6, 0, apex, G - 4);
  // Twin girders over the quay and back towards the yard
  for (const x of [-3, 3]) box(paint, 1.2, 2.6, G * 2 + 20, x, H + 1.6, -9);
  box(paint, 7, 1.2, 1, 0, H + 1.6, -G - 13);
  box(paint, 8.4, 5.2, 12, 0, H + 5.8, -G - 1);
  box(steel, 8.8, 0.4, 12.6, 0, H + 8.6, -G - 1);
  rod(steel, [0, apex, G - 4], [0, H + 3, -G - 14], 0.28);
  // Boom, hinged at the water-side legs
  const reach = 58, a = raised ? 1.38 : 0, hy = H + 1.6, hz = G + 1;
  const tip = (d, up = 0) => [hy + Math.sin(a) * d + Math.cos(a) * up, hz + Math.cos(a) * d - Math.sin(a) * up];
  for (const x of [-3, 3]) {
    const [y, z] = tip(reach / 2);
    box(paint, 1.1, 2.3, reach, x, y, z, -a);
  }
  for (let d = 6; d <= reach; d += 8.6) {
    const [y, z] = tip(d, 0.6);
    box(paint, 6.4, 0.6, 0.6, 0, y, z);
  }
  for (const d of [30, 54]) {
    const [y, z] = tip(d, 1);
    if (raised) rod(steel, [0, y, z], [0, apex, G - 4], 0.16);
    else for (const x of [-3, 3]) rod(steel, [x, y, z], [x * 0.8, apex, G - 4], 0.26);
  }
  // Trolley, cab, spreader and falls
  const tz = raised ? 2 : G + 24;
  box(steel, 6.4, 1.4, 5, 0, H - 0.4, tz);
  box(paint, 2.4, 2.6, 3, 3.6, H - 3, tz + 1);
  const drop = raised ? 20 : 25;
  for (const x of [-2.6, 2.6]) rod(steel, [x, H - 1, tz], [x, drop, tz], 0.07, 3);
  box(steel, 12.2, 0.7, 2.4, 0, drop, tz);
  // Stair tower
  for (let k = 0; k < 9; k += 1) box(steel, 2, 0.15, 3, -W - 2, 4 + k * 4.4, -G + (k % 2 ? 1.2 : -1.2));
  for (const z of [-G - 2.6, -G + 2.6]) box(steel, 0.2, H, 0.2, -W - 2.9, H / 2, z);
  return take();
}

/** Rubber-tyred yard gantry: spans six container rows and a truck lane. */
function yardGantry() {
  for (const x of [-11.8, 11.8]) for (const z of [-5, 5]) {
    box(paint, 1, 20, 1, x, 11, z);
    box(steel, 1.2, 1.6, 2.2, x, 0.8, z);
  }
  for (const x of [-11.8, 11.8]) box(paint, 1.1, 1.3, 11, x, 2.2, 0);
  for (const z of [-3.4, 3.4]) box(paint, 25, 1.7, 1, 0, 21, z);
  for (const x of [-11.8, 11.8]) box(paint, 1.1, 1.3, 11, x, 20.4, 0);
  box(steel, 4, 2, 7.6, -3, 22.6, 0);
  box(paint, 2, 2.4, 2, -1, 18.6, 2.6);
  for (const z of [-1.4, 1.4]) rod(steel, [-3, 21, z], [-3, 11, z], 0.06, 3);
  box(steel, 2.4, 0.6, 12.2, -3, 11, 0);
  return take();
}

/** Slewing luffing crane, the workhorse of general cargo quays. */
function portal() {
  for (const x of [-5, 5]) for (const z of [-5, 5]) {
    rod(paint, [x, 1, z], [x * 0.5, 13, z * 0.5], 0.65, 6);
    box(steel, 1, 1.2, 3.4, x, 0.6, z);
  }
  box(paint, 7, 1.4, 7, 0, 13.4, 0);
  const g = new THREE.CylinderGeometry(1.7, 2.1, 9, 12);
  g.translate(0, 18.5, 0);
  paint.push(g);
  box(paint, 5.4, 4.6, 9.5, 0, 25, -2.6);
  box(steel, 5, 2.6, 2.6, 0, 24.2, -8.4);
  box(steel, 2, 2.4, 2.4, 3.4, 25.4, 2.4);
  for (const x of [-1.5, 1.5]) {
    rod(paint, [x, 25, 1.6], [0, 47, 28], 0.42);
    rod(paint, [x, 27, -4], [0, 39, -1], 0.36);
  }
  for (let k = 1; k < 7; k += 1) { const t = k / 7, w = 1.5 * (1 - t); rod(paint, [-w, 25 + 22 * t, 1.6 + 26.4 * t], [w, 25 + 22 * t, 1.6 + 26.4 * t], 0.2, 4); }
  rod(steel, [0, 39, -1], [0, 47, 28], 0.13, 4);
  rod(steel, [0, 47, 28], [0, 13, 28], 0.07, 3);
  box(steel, 1.2, 1.6, 1.2, 0, 12.6, 28);
  return take();
}

/** Boatyard travel lift. */
function travelLift() {
  for (const x of [-4, 4]) for (const z of [-5, 5]) { box(paint, 0.6, 9, 0.6, x, 5, z); box(steel, 0.8, 1.4, 1.6, x, 0.7, z); }
  for (const x of [-4, 4]) box(paint, 0.7, 0.8, 11, x, 9.4, 0);
  box(paint, 8.6, 0.8, 0.7, 0, 9.4, -5);
  return take();
}

const PAINT = [0x2f6da8, 0xc8cdd0, 0xb8402f, 0x3d7f8c, 0xd9a02b, 0x2c4f7c];
const OAKLAND = 0xf1f2ee;
// Mappers tag quay cranes "portal" and shipyard cranes "gantry" alike, so naval and repair yards are told apart by name
const SHIPYARDS = new Set(['san-diego', 'sault']); // and the lock works at the Soo

const BOXES = [0xb4614f, 0x4f7f9f, 0x5f9079, 0xd9d6cb, 0xc99a55, 0x8d9aa3, 0x9a5a63, 0x3f6485];

/** Rows of stacked containers in the yard behind each ship-to-shore crane, where the map shows open ground. */
function stacks(cranes, relief, kindAt, dark) {
  const spots = [], taken = new Set();
  cranes.forEach((c) => {
    const nx = Math.sin(c.rot), nz = Math.cos(c.rot);
    for (let back = 62; back < 330; back += 27) for (let along = -34; along <= 34; along += 13.4) {
      const x = c.x - nx * back + nz * along, z = c.z - nz * back - nx * along, key = `${Math.round(x / 15)},${Math.round(z / 20)}`;
      if (taken.has(key)) continue;
      const clear = [[0, 0], [7, 9], [-7, 9], [7, -9], [-7, -9]].every(([a, b]) => { const k = kindAt(x + nz * a - nx * b, z - nx * a - nz * b); return k === 6 || k === 20; });
      if (!clear) continue;
      taken.add(key);
      for (let row = 0; row < 6; row += 1) {
        const n = 1 + Math.floor(Math.abs(Math.sin(x * 12.9 + z * 7.3 + row * 3.1)) * 4);
        for (let t = 0; t < n; t += 1) spots.push([x - nx * (row - 2.5) * 2.7, t * 2.6 + 1.3, z - nz * (row - 2.5) * 2.7, c.rot, Math.floor(Math.abs(Math.sin(x * 3.7 + row * 5.3 + t * 9.1)) * 8)]);
      }
    }
  });
  if (!spots.length) return null;
  const list = spots.slice(0, 40000), mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(12.2, 2.55, 2.44), new THREE.MeshLambertMaterial(), list.length), m = new THREE.Matrix4(), color = new THREE.Color();
  list.forEach(([x, y, z, rot, k], i) => {
    mesh.setMatrixAt(i, m.makeRotationY(rot).setPosition(x, relief.height(x, z) + y, z));
    mesh.setColorAt(i, color.set(BOXES[k]).multiplyScalar(dark ? 0.55 : 1));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  return mesh;
}

/**
 * Paved ground behind working quays. The map often leaves a container terminal's surface blank, which would otherwise
 * show as lawn; anything it does map there is drawn on top.
 */
export function quayYards(port, shoreAt, ships) {
  const at = port.cranes.map((c) => [c.x, c.z]);
  ships.filter((s) => s.L >= 150 && shipModelKey(s.v) === 'container').forEach((s) => [-0.35, 0, 0.35].forEach((t) => at.push([s.x + Math.sin(s.rot) * s.L * t, s.z + Math.cos(s.rot) * s.L * t])));
  return at.map(([x, z]) => shoreAt(x, z)).filter((s) => s && s.d < 80).map((s) => {
    const p = [];
    // Inland until the far side meets water again
    let deep = 40;
    while (deep < 480 && port.isWater(s.x - s.nx * deep, s.z - s.nz * deep) === false) deep += 20;
    [[-260, 0], [260, 0], [260, deep], [-260, deep]].forEach(([a, b]) => p.push([s.x + s.nz * a - s.nx * b, s.z - s.nx * a - s.nz * b]));
    const path = new Path2D(), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
    p.forEach(([a, b], i) => (i ? path.lineTo(a, b) : path.moveTo(a, b)));
    path.closePath();
    return { kind: 6, path, box: [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)] };
  });
}

export function buildCranes(port, relief, shoreAt, ships, { kindAt, dark }) {
  const sorted = { up: [], down: [], yard: [], portal: [], lift: [] };
  const alongside = (x, z) => ships.some((s) => Math.hypot(s.x - x, s.z - z) < Math.max(90, s.L * 0.55));
  // Open water in front, not a dry dock or a narrow slip
  const openBerth = (s) => [30, 60, 90].every((d) => port.isWater(s.x + s.nx * d, s.z + s.nz * d) !== false);
  const company = (c) => port.cranes.filter((o) => Math.hypot(o.x - c.x, o.z - c.z) < 330).length;
  port.cranes.forEach((c) => {
    const s = shoreAt(c.x, c.z), near = s && (s.d < 62 || s.onWater);
    const type = c.type;
    let kind = near ? 'sts' : 'yard';
    if (/travel|mobile/.test(type)) kind = 'lift';
    else if (SHIPYARDS.has(port.id) || /tower|pedestal|slew|jib/.test(type)) kind = 'portal';
    else if (c.height && c.height < 14) kind = 'lift';
    else if (near && !/^(gantry|rail|container|sts)/.test(type) && (!openBerth(s) || company(c) < 3)) kind = 'portal';
    let { x, z } = c, rot;
    if (kind === 'sts') {
      // The mapped point says which berth; the rails run a few metres back from its edge
      x = s.x - s.nx * 19;
      z = s.z - s.nz * 19;
      rot = Math.atan2(s.nx, s.nz);
      kind = alongside(s.x + s.nx * 25, s.z + s.nz * 25) ? 'down' : 'up';
    } else if (kind === 'portal' && s) rot = Math.atan2(s.nx, s.nz) + ((x * 7 + z * 3) % 1.4) - 0.7;
    else rot = c.ang !== null && c.ang !== undefined ? -c.ang : s ? Math.atan2(s.nx, s.nz) : 0;
    sorted[kind].push({ x, z, rot });
  });

  // Many real quay cranes are missing from OpenStreetMap. Where a container ship lies at a quay with none mapped,
  // stand a typical set beside it rather than leave it with nothing to work it.
  let estimated = 0;
  ships.filter((s) => s.L >= 150 && shipModelKey(s.v) === 'container').forEach((ship) => {
    const mapped = [...sorted.up, ...sorted.down].filter((c) => Math.hypot(c.x - ship.x, c.z - ship.z) < ship.L * 0.75);
    if (mapped.length > 1) return;
    const n = Math.max(2, Math.min(5, Math.round(ship.L / 75))), ax = Math.sin(ship.rot), az = Math.cos(ship.rot);
    for (let i = 0; i < n; i += 1) {
      const t = ((i + 0.5) / n - 0.5) * ship.L * 0.72, s = shoreAt(ship.x + ax * t, ship.z + az * t);
      if (!s || s.d > ship.B / 2 + 32 || port.isWater(s.x - s.nx * 34, s.z - s.nz * 34) !== false) continue;
      if (mapped.some((c) => Math.hypot(c.x - s.x, c.z - s.z) < 42)) continue;
      sorted.down.push({ x: s.x - s.nx * 19, z: s.z - s.nz * 19, rot: Math.atan2(s.nx, s.nz) });
      estimated += 1;
    }
  });

  const root = new THREE.Group(), own = [], lamps = [];
  const paintMat = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.15 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x4c5358, roughness: 0.6, metalness: 0.35 });
  own.push(paintMat, steelMat);
  // Cranes on the same quay are painted alike
  const groups = [];
  const colorOf = (p) => {
    if (port.id === 'oakland') return OAKLAND;
    let g = groups.find((q) => q.list.some((r) => Math.hypot(r.x - p.x, r.z - p.z) < 260));
    if (!g) { g = { list: [], color: PAINT[groups.length % PAINT.length] }; groups.push(g); }
    g.list.push(p);
    return g.color;
  };
  const make = { up: () => shipToShore(true), down: () => shipToShore(false), yard: yardGantry, portal, lift: travelLift };
  const m = new THREE.Matrix4(), color = new THREE.Color();
  Object.entries(sorted).forEach(([kind, list]) => {
    if (!list.length) return;
    make[kind]().forEach((geo, i) => {
      if (!geo) return;
      own.push(geo);
      const mesh = new THREE.InstancedMesh(geo, i ? steelMat : paintMat, list.length);
      list.forEach((p, k) => {
        m.makeRotationY(p.rot).setPosition(p.x, relief.height(p.x, p.z), p.z);
        mesh.setMatrixAt(k, m);
        if (!i) mesh.setColorAt(k, color.set(colorOf(p)));
      });
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      root.add(mesh);
    });
    list.forEach((p) => lamps.push([p.x, QUAY + (kind === 'up' || kind === 'down' ? 40 : 18), p.z]));
  });
  const yard = stacks([...sorted.up, ...sorted.down], relief, kindAt, dark);
  if (yard) { root.add(yard); own.push(yard.geometry, yard.material); }
  return {
    root, lamps, estimated,
    berths: [...sorted.up, ...sorted.down],
    counts: { quay: sorted.up.length + sorted.down.length, yard: sorted.yard.length, other: sorted.portal.length + sorted.lift.length },
    dispose() { own.forEach((o) => o.dispose()); },
  };
}
