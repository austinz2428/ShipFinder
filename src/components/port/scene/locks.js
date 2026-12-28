import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { QUAY } from './ground';
import { DROP, LOCKS } from '../../../data/locks';
import { lockage } from '../../../utils/soo';

const box = (w, h, l, x, y, z, hex) => {
  const g = new THREE.BoxGeometry(w, h, l).translate(x, y, z).toNonIndexed(), n = g.attributes.position.count, c = new THREE.Color(hex), a = new Float32Array(n * 3);
  for (let i = 0; i < n; i += 1) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  g.deleteAttribute('uv');
  return g;
};
const TOP = QUAY + 1.1, FOOT = -5 - DROP; // measured from the upper water

/** One gate leaf, hinged at the origin and reaching along +z: ribbed steel with a walkway on top. */
function leafOf(len) {
  const parts = [box(1.3, TOP - FOOT, len, 0, (TOP + FOOT) / 2, len / 2, 0x5d7a72), box(2, 0.25, len, 0, TOP + 0.1, len / 2, 0xd9dcd6)];
  const n = Math.max(3, Math.round(len / 3));
  for (let i = 0; i <= n; i += 1) {
    parts.push(box(1.9, TOP - FOOT - 1, 0.35, 0, (TOP + FOOT + 1) / 2, (i / n) * len, 0x4c665f));
    for (const s of [-0.9, 0.9]) parts.push(box(0.12, 1.1, 0.12, s, TOP + 0.75, (i / n) * len, 0xe5b93c));
  }
  for (const s of [-0.9, 0.9]) parts.push(box(0.12, 0.12, len, s, TOP + 1.3, len / 2, 0xe5b93c));
  const g = mergeGeometries(parts);
  parts.forEach((p) => p.dispose());
  return g;
}

export function buildLocks(port, { dark, water }) {
  const root = new THREE.Group(), own = [], gates = [], list = LOCKS[port.id] || [];
  if (!list.length) return { root, chambers: [], level: () => null, guide() {}, set() {}, update() {}, dispose() {} };
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, color: dark ? 0x8794a3 : 0xffffff });
  own.push(mat);
  const add = (g, parent = root) => { own.push(g); const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  // Everything about a lock stands at the upper level; only the water in the chamber moves
  root.position.y = DROP;
  const pools = new THREE.Group();
  pools.position.y = -DROP;
  root.add(pools);
  const chambers = list.map(({ name, small, gates: ends }, n) => {
    const at = ends.map(([a, b, c, d, e, f]) => [port.toXZ(a, b), port.toXZ(c, d), port.toXZ(e, f)]);
    // The way down the chamber, from the upper gate to the lower
    const ax = at[1][1][0] - at[0][1][0], az = at[1][1][1] - at[0][1][1], len = Math.hypot(ax, az), ux = ax / len, uz = az / len;
    at.forEach(([p, m, q], g) => {
      const leaves = [p, q].map((h) => {
        const dx = m[0] - h[0], dz = m[1] - h[1], l = Math.hypot(dx, dz), hinge = new THREE.Group();
        hinge.position.set(h[0], 0, h[1]);
        add(leafOf(l), hinge);
        root.add(hinge);
        // Shut, the leaf points at the mitre; open, it lies back along the wall towards the higher water
        const shut = Math.atan2(dx, dz), turn = ((Math.atan2(-ux, -uz) - shut + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        hinge.rotation.y = shut;
        return { hinge, shut, turn: turn * 0.97 };
      });
      gates.push({ leaves, x: m[0], z: m[1], ux, uz, wide: Math.hypot(q[0] - p[0], q[1] - p[1]), open: 0, want: 0, near: false, upper: g === 0, n });
    });
    // Walls either side: a pale kerb with a yellow edge, posts along it, lamp standards behind
    for (const w of [0, 2]) {
      const a = at[0][w], b = at[1][w];
      const g = new THREE.Group(), side = (a[0] - at[0][1][0]) * -uz + (a[1] - at[0][1][1]) * ux > 0 ? 1 : -1, dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) + (small ? 20 : 90);
      const parts = [box(small ? 1.4 : 3.2, 0.5, l, side * (small ? 1 : 2.2), QUAY + 0.2, 0, 0xe6e4da), box(0.4, 0.55, l, side * 0.5, QUAY + 0.22, 0, 0xe5b93c)];
      const step = small ? 14 : 24;
      for (let z = -l / 2 + 6; z < l / 2; z += step) {
        parts.push(box(0.7, 1, 0.7, side * 2.6, QUAY + 0.9, z, 0x3c4a4e));
        if (!small && Math.round((z + l / 2 - 6) / step) % 3 === 1) parts.push(box(0.35, 13, 0.35, side * 7, QUAY + 6.5, z, 0xaab3b3), box(2.4, 0.3, 0.7, side * 6, QUAY + 13, z, 0xaab3b3));
      }
      const m = mergeGeometries(parts);
      parts.forEach((p) => p.dispose());
      add(m, g);
      g.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2);
      g.rotation.y = Math.atan2(ux, uz);
      root.add(g);
    }
    // The chamber's own water, ending in the V of each pair of gates, and the corners the upper pool leaves behind its gates
    const sheet = (pts, y) => {
      const g = new THREE.BufferGeometry(), v = [];
      for (let i = 1; i < pts.length - 1; i += 1) {
        const [a, b, c] = [pts[0], pts[i], pts[i + 1]], up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0;
        (up ? [a, b, c] : [a, c, b]).forEach((p) => v.push(p[0], 0, p[1]));
      }
      g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      own.push(g);
      const m = new THREE.Mesh(g, water);
      m.position.y = y;
      m.frustumCulled = false;
      pools.add(m);
      return m;
    };
    const [[p, m, q], [r, t, s]] = at, mid = [(m[0] + t[0]) / 2 + 12, (m[1] + t[1]) / 2];
    const pool = sheet([mid, p, m, q, s, t, r, p], DROP);
    for (const h of [p, q]) sheet([m, h, [m[0], h[1]]], DROP);
    return { name, x: (at[0][1][0] + at[1][1][0]) / 2, z: (at[0][1][1] + at[1][1][1]) / 2, len, wide: Math.hypot(q[0] - p[0], q[1] - p[1]), ux, uz, from: at[0][1], pool, level: DROP, want: DROP, done: 0, led: false };
  });
  const within = (x, z) => {
    for (const c of chambers) {
      const dx = x - c.from[0], dz = z - c.from[1], a = dx * c.ux + dz * c.uz, b = dx * -c.uz + dz * c.ux;
      if (a >= 0 && a <= c.len && Math.abs(b) < c.wide / 2 + 14) return { c, a, b };
    }
    return null;
  };
  return {
    root, chambers, gates,
    /** The water a ship floats on if it is in a chamber, else null. */
    level(x, z) { return within(x, z)?.c.level ?? null; },
    /** Reported positions are a few metres out, and a big ship has less than that to spare: keep hulls off the walls and gates. */
    guide(s) {
      const at = within(s.x, s.z);
      s.locked = Boolean(at);
      if (!at) return;
      const { c } = at, slack = Math.max(0, c.wide / 2 - s.B / 2 - 1), b = Math.max(-slack, Math.min(slack, at.b));
      const room = s.L / 2 + 8, a = s.still && room * 2 < c.len ? Math.max(room, Math.min(c.len - room, at.a)) : at.a;
      s.x = c.from[0] + c.ux * a - c.uz * b;
      s.z = c.from[1] + c.uz * a + c.ux * b;
      // The bow points along local -z
      const down = Math.atan2(-c.ux, -c.uz);
      if (s.L > c.wide) s.rot = Math.cos(s.rot - down) >= 0 ? down : down + Math.PI;
    },
    /** Works out what each chamber's water should be doing, and which gates ships need open. */
    set(slots) {
      chambers.forEach((c) => { c.done = 0; c.led = false; });
      slots.forEach((s) => {
        const l = lockage(s.v), c = l && chambers[l.lock];
        if (!c || c.led) return;
        c.led = true;
        c.want = l.level * DROP;
        // Once the water is level the way out opens
        if (l.phase === 'level' || l.phase === 'leaving') c.done = l.dir;
      });
      gates.forEach((g) => {
        const c = chambers[g.n], out = g.upper ? -1 : 1;
        g.near = false;
        slots.forEach((s) => {
          const dx = s.x - g.x, dz = s.z - g.z, along = (dx * g.ux + dz * g.uz) * out, off = Math.abs(dx * -g.uz + dz * g.ux);
          if (off > g.wide * 0.6) return;
          const gap = Math.abs(along) - s.L / 2;
          if (gap < g.wide * 0.6) g.near = true;
          // An empty lock is brought to the level of a ship about to enter it
          if (!c.led && along > 0 && gap < 150) { c.led = true; c.want = g.upper ? DROP : 0; }
        });
      });
    },
    update(dt, instant) {
      gates.forEach((g) => {
        const c = chambers[g.n], side = g.upper ? DROP : 0, even = (y) => Math.abs(y - side) < 0.05;
        g.want = even(c.want) && (instant || even(c.level)) && (g.near || c.done === (g.upper ? -1 : 1)) ? 1 : 0;
      });
      chambers.forEach((c, n) => {
        // No water moves until both pairs of gates are shut
        const by = instant ? DROP : gates.some((g) => g.n === n && g.open > 0.01) ? 0 : dt * 0.12;
        c.level += Math.max(-by, Math.min(by, c.want - c.level));
        c.pool.position.y = Math.max(0.04, c.level);
      });
      gates.forEach((g) => {
        if (g.open === g.want) return;
        g.open = instant ? g.want : g.want > g.open ? Math.min(g.want, g.open + dt * 0.12) : Math.max(g.want, g.open - dt * 0.12);
        const e = g.open * g.open * (3 - 2 * g.open);
        g.leaves.forEach((l) => { l.hinge.rotation.y = l.shut + l.turn * e; });
      });
    },
    dispose() { own.forEach((o) => o.dispose()); },
  };
}
