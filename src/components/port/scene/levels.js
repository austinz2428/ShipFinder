import * as THREE from 'three';
import { DROP } from '../../../data/locks';

// Lake Superior stands 21 feet above the river below the Soo. Everywhere else a port has one water level, at zero.

const FLAT = { drop: 0, land: () => 0, water: () => 0, geometry: () => null };

// Strips of water from south to north, by latitude: how far east each stays at the upper level, and where it falls away.
// The ends are the real ones: lock gates, the blind ends of the old locks, power dams and the St. Mary's Rapids.
const FALL = [-84.3484, -84.3450], WEST = -84.3605;
const STRIPS = [
  [-90, 46.5015, FALL[0], FALL[1]],
  [46.5015, 46.50255, -84.35265], // MacArthur Lock, upper gate
  [46.50255, 46.5033, -84.35471], // Poe Lock, upper gate
  [46.5033, 46.5044, -84.3535],
  [46.5044, 46.5053, -84.3549],
  [46.5053, 46.5056, -84.3520],
  [46.5056, 46.50575, -84.3507],
  [46.50575, 46.5067, -84.3493],
  [46.5067, 46.5120, WEST, -84.3460], // the rapids
  [46.5120, 46.5136, -84.35096], // Canadian canal, upper gate
  [46.5136, 90, -84.3476],
];

export function levelsOf(port) {
  if (port.id !== 'sault') return FLAT;
  const X = (lon) => port.toXZ(port.lat, lon)[0], Z = (lat) => (Math.abs(lat) === 90 ? -Math.sign(lat) * 60000 : port.toXZ(lat, port.lon)[1]);
  const fall = (x, a, b) => DROP * (1 - Math.max(0, Math.min(1, (x - a) / (b - a))));
  const [f0, f1] = FALL.map(X), west = X(WEST);
  const strips = STRIPS.map(([s, n, end, foot]) => ({ z0: Z(n), z1: Z(s), end: X(end), foot: foot ? X(foot) : null }));
  return {
    drop: DROP,
    /** How far the ground is raised: the whole upper side, down to the river just below the locks. */
    land: (x) => fall(x, f0, f1),
    water(x, z) {
      const s = strips.find((q) => z >= q.z0 && z < q.z1);
      if (!s || x <= s.end) return DROP;
      return s.foot ? fall(x, s.end, s.foot) : 0;
    },
    /** The raised water, in pieces that grow with distance so positions stay exact close by. */
    geometry() {
      const pos = [], idx = [];
      const out = (from, to, first) => { const l = [from]; let step = first; while (Math.abs(to - l[l.length - 1]) > step * 1.5) { l.push(l[l.length - 1] + Math.sign(to - from) * step); step *= 1.5; } l.push(to); return l; };
      const westward = out(west, -60000, 400).reverse();
      strips.forEach((s) => {
        const xs = [...westward];
        if (s.end > west) xs.push(...out(west, s.end, 300).slice(1));
        if (s.foot) xs.push(...out(s.end, s.foot, 300).slice(1));
        const zs = s.z0 < -50000 ? out(s.z1, s.z0, 400).reverse() : s.z1 > 50000 ? out(s.z0, s.z1, 400) : [s.z0, s.z1];
        const k = pos.length / 3, w = xs.length;
        zs.forEach((z) => xs.forEach((x) => pos.push(x, x <= s.end ? DROP : fall(x, s.end, s.foot), z)));
        for (let j = 1; j < zs.length; j += 1) for (let i = 1; i < w; i += 1) {
          const a = k + (j - 1) * w + i - 1, b = a + w;
          idx.push(a, b, a + 1, a + 1, b, b + 1);
        }
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      return g;
    },
  };
}
