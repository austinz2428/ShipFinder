import * as THREE from 'three';
import { courseOf, speedOf } from '../../../utils/ship';

// The lines between a tug and the ship she is handling. AIS never names a tug's tow, so a pair is judged from
// two hulls keeping close company at one speed and course, more freely when the tug reports that she is towing.

const STEPS = 22, SIDES = 6, ROPE = 0xd8c48e;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** What the tug's crew report: 'astern', 'alongside' or nothing. */
export function towStatus(v) {
  const nav = String(v?.nav_status || '').toLowerCase(), code = v?.nav_status_code == null ? NaN : Number(v.nav_status_code);
  if (code === 11 || /towing astern/.test(nav)) return 'astern';
  if (code === 12 || /pushing ahead|towing alongside/.test(nav)) return 'alongside';
  return '';
}

/** Metres of open water between a point and a ship's hull, taken as a box. Bow is -Z in the ship's own frame. */
function clearance(p, f) {
  const g = f.ship.group, dx = p.x - g.position.x, dz = p.z - g.position.z, c = Math.cos(g.rotation.y), s = Math.sin(g.rotation.y);
  return Math.hypot(Math.max(0, Math.abs(dx * c - dz * s) - f.ship.B / 2), Math.max(0, Math.abs(dx * s + dz * c) - f.ship.L / 2));
}

/** How far apart tug and ship lie if she could be in tow, or Infinity. A pair already `held` is let go less readily. */
export function towGap(tug, f, held = false) {
  const a = tug.slot, b = f.slot;
  if (a === b || a.still || b.still || a.locked || b.locked || f.ship.tow || b.L < 40 || b.L < a.L * 1.3) return Infinity;
  const said = towStatus(a.v), slack = held ? 1.5 : 1;
  if (Math.abs((speedOf(a.v) || 0) - (speedOf(b.v) || 0)) > (said ? 2 : 0.9) * slack) return Infinity;
  const ca = courseOf(a.v), cb = courseOf(b.v);
  if (ca !== null && cb !== null && Math.abs(((ca - cb + 540) % 360) - 180) > (said ? 45 : 25) * slack) return Infinity;
  const gap = Math.max(0, clearance(tug.ship.group.position, f) - tug.ship.L / 2);
  return gap <= (said === 'astern' ? 350 : said ? 90 : 60) * slack ? gap : Infinity;
}

/** The two places on the ship a tug lying at (x, z) in her frame would make fast to, or null when the hulls overlap. */
export function fairleads(hull, x, z) {
  const { L } = hull, on = (side, at) => { const y = hull.topY(at); return [side * Math.max(0.3, hull.half(at, y) - 0.1), y + 0.1, at]; };
  const bow = hull.zBow(hull.topY(-L / 2)), stern = hull.zStern(hull.topY(L / 2));
  if (z < bow) return [-1, 1].map((s) => on(s, bow + L * 0.012 + 0.8));
  if (z > stern) return [-1, 1].map((s) => on(s, stern - L * 0.006 - 0.4));
  const side = Math.sign(x) || 1, at = clamp(z, bow + L * 0.12, stern - L * 0.08), apart = Math.min(9, L * 0.05);
  if (Math.abs(x) < hull.half(clamp(z, bow, stern), hull.topY(z)) + 0.2) return null;
  return [-apart, apart].map((o) => on(side, at + o));
}

/** The step [x, z] that takes a tug drawn partly inside the ship's hull, by the error in their positions, out to her side. */
export function standOff(tug, f) {
  const p = tug.ship.group, g = f.ship.group, dx = p.position.x - g.position.x, dz = p.position.z - g.position.z, c = Math.cos(g.rotation.y), s = Math.sin(g.rotation.y);
  const x = dx * c - dz * s, z = dx * s + dz * c, r = p.rotation.y - g.rotation.y, u = Math.abs(Math.cos(r)), w = Math.abs(Math.sin(r));
  const ox = (f.ship.B + u * tug.ship.B + w * tug.ship.L) / 2 + 1.5 - Math.abs(x), oz = (f.ship.L + w * tug.ship.B + u * tug.ship.L) / 2 + 1.5 - Math.abs(z);
  if (ox <= 0 || oz <= 0) return null;
  const mx = ox < oz ? ox * (Math.sign(x) || 1) : 0, mz = ox < oz ? 0 : oz * (Math.sign(z) || 1);
  return [mx * c + mz * s, mz * c - mx * s];
}

export function createTowlines(scene, isWater = () => true) {
  const material = new THREE.MeshStandardMaterial({ color: ROPE, roughness: 0.9 }), lines = new Map();
  const at = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), h = new THREE.Vector3(), t = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3();
  const path = Array.from({ length: STEPS + 2 }, () => new THREE.Vector3());

  const make = () => {
    const geo = new THREE.BufferGeometry(), idx = [], n = path.length * SIDES;
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    for (let i = 0; i < path.length - 1; i += 1) for (let j = 0; j < SIDES; j += 1) {
      const p = i * SIDES + j, q = i * SIDES + ((j + 1) % SIDES);
      idx.push(p, q, p + SIDES, q, q + SIDES, p + SIDES);
    }
    geo.setIndex(idx);
    const mesh = new THREE.Mesh(geo, material);
    mesh.frustumCulled = false;
    mesh.castShadow = true;
    mesh.layers.enable(1); // seen in the water too
    scene.add(mesh);
    return mesh;
  };
  const drop = (id) => { lines.get(id)?.meshes.forEach((m) => { scene.remove(m); m.geometry.dispose(); }); lines.delete(id); };

  /** From the tug's towing bitt `h`, over her rail at `a`, then hanging in a curve to `b` on the ship. */
  const lay = (mesh, sea, camera) => {
    const span = a.distanceTo(b), sag = Math.min(span * 0.045, Math.max(0, (Math.min(a.y, b.y) - sea) * 0.7));
    path[0].copy(h);
    for (let i = 0; i <= STEPS; i += 1) {
      const k = i / STEPS;
      path[i + 1].lerpVectors(a, b, k).y -= sag * 4 * k * (1 - k);
    }
    // Never thinner than a hair on screen, however far off
    const r = clamp(camera.position.distanceTo(at.lerpVectors(a, b, 0.5)) * 0.0006, 0.09, 0.8);
    const pos = mesh.geometry.attributes.position, nor = mesh.geometry.attributes.normal;
    path.forEach((p, i) => {
      t.subVectors(path[Math.min(i + 1, path.length - 1)], path[Math.max(i - 1, 0)]).normalize();
      u.set(t.z, 0, -t.x);
      if (u.lengthSq() < 1e-6) u.set(1, 0, 0);
      u.normalize();
      w.crossVectors(t, u);
      for (let j = 0; j < SIDES; j += 1) {
        const q = (j / SIDES) * Math.PI * 2, c = Math.cos(q), s = Math.sin(q), o = i * SIDES + j;
        const nx = u.x * c + w.x * s, ny = u.y * c + w.y * s, nz = u.z * c + w.z * s;
        nor.setXYZ(o, nx, ny, nz);
        pos.setXYZ(o, p.x + nx * r, p.y + ny * r, p.z + nz * r);
      }
    });
    pos.needsUpdate = true;
    nor.needsUpdate = true;
  };

  return {
    lines,
    /** Decides who has whom in tow. Cheap, but only worth doing when reports may have changed. */
    pair(fleet) {
      fleet.forEach((tug, id) => {
        if (!tug.ship.tow) return;
        const held = lines.get(id)?.to;
        let best = null, min = Infinity;
        fleet.forEach((f, other) => {
          const gap = towGap(tug, f, other === held) - (other === held ? 25 : 0);
          if (gap < min) { min = gap; best = other; }
        });
        if (best === null) drop(id);
        else if (held) lines.get(id).to = best;
        else lines.set(id, { to: best, meshes: [make(), make()], eased: 0 });
      });
    },
    /** Follows both hulls as they move and ride the water. */
    update(fleet, camera, dt = 1) {
      lines.forEach((line, id) => {
        const { to, meshes } = line, tug = fleet.get(id), f = fleet.get(to);
        if (!tug?.ship.tow || !f) { drop(id); return; }
        const off = standOff(tug, f), at0 = tug.ship.group.position;
        line.eased = Math.min(1, line.eased + dt / 2);
        if (off && isWater(at0.x + off[0], at0.z + off[1]) !== false) { at0.x += off[0] * line.eased; at0.z += off[1] * line.eased; }
        tug.ship.deck.updateWorldMatrix(true, false);
        f.ship.deck.updateWorldMatrix(true, false);
        // She works over whichever end lies nearer the ship
        const end = ['bow', 'stern'].map((e) => { const { bitt, rail } = tug.ship.tow[e]; return { bitt, rail, d: clearance(at.set(...rail).applyMatrix4(tug.ship.deck.matrixWorld), f) }; }).sort((p, q) => p.d - q.d)[0];
        h.set(...end.bitt).applyMatrix4(tug.ship.deck.matrixWorld);
        a.set(...end.rail).applyMatrix4(tug.ship.deck.matrixWorld);
        at.copy(a);
        f.ship.deck.worldToLocal(at);
        const fast = fairleads(f.ship.hull, at.x, at.z);
        meshes.forEach((m, i) => {
          m.visible = Boolean(fast);
          if (!fast) return;
          b.set(...fast[i]).applyMatrix4(f.ship.deck.matrixWorld);
          lay(m, f.ship.group.position.y + 0.4, camera);
        });
      });
    },
    dispose() {
      [...lines.keys()].forEach(drop);
      material.dispose();
    },
  };
}
