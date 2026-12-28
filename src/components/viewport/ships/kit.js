import * as THREE from 'three';

// Geometry kit for the ship models. Everything is in metres with the waterline at y = 0,
// the bow towards -Z and starboard towards +X. Shapes are written straight into one buffer
// per material, so a finished ship is about a dozen draw calls however detailed it is.

const colorCache = new Map();
function linear(hex) {
  let c = colorCache.get(hex);
  if (!c) {
    const t = new THREE.Color(hex);
    c = [t.r, t.g, t.b];
    colorCache.set(hex, c);
  }
  return c;
}

export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export class Kit {
  constructor({ seed = 1, lite = false } = {}) {
    this.parts = {};
    this.lite = lite;
    this.stacks = [];
    this.radars = [];
    this.eye = null;
    this.names = [];
    this.flag = null;
    this.seed = seed >>> 0 || 1;
  }

  /** Repeatable random numbers, so a given ship always looks the same. */
  rand() {
    this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }

  part(mat) {
    return (this.parts[mat] ||= { pos: [], nor: [], uv: [], col: [], idx: [] });
  }

  /** Flat quad, corners counter-clockwise seen from outside. UVs are metric. `shade` darkens a and b. */
  quad(mat, hex, a, b, c, d, { shade = 1, uv } = {}) {
    const p = this.part(mat);
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    const wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
    // Use the diagonal too, so a quad collapsed to a triangle still gets a normal
    let nx = uy * wz - uz * wy + (wy * vz - wz * vy);
    let ny = uz * wx - ux * wz + (wz * vx - wx * vz);
    let nz = ux * wy - uy * wx + (wx * vy - wy * vx);
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    const i = p.pos.length / 3;
    p.pos.push(...a, ...b, ...c, ...d);
    const lu = Math.hypot(ux, uy, uz), lv = Math.hypot(vx, vy, vz);
    if (uv) p.uv.push(...uv);
    else p.uv.push(0, 0, lu, 0, lu, lv, 0, lv);
    const [r, g, bl] = linear(hex);
    for (let k = 0; k < 4; k += 1) {
      p.nor.push(nx, ny, nz);
      const s = k < 2 ? shade : 1;
      p.col.push(r * s, g * s, bl * s);
    }
    p.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }

  /**
   * Box standing on (x, y, z). `tw`/`td` scale the top, `sx`/`sz` shift it (for raked faces).
   * The foot is darkened slightly, which reads as contact shadow.
   */
  box(mat, hex, w, h, d, x, y, z, { tw = 1, td = 1, sx = 0, sz = 0, rx = 0, ry = 0, rz = 0, shade = 0.84, bottom = false } = {}) {
    const a = w / 2, c = d / 2;
    let pts = [
      [-a, 0, c], [a, 0, c], [a, 0, -c], [-a, 0, -c],
      [-a * tw + sx, h, c * td + sz], [a * tw + sx, h, c * td + sz], [a * tw + sx, h, -c * td + sz], [-a * tw + sx, h, -c * td + sz],
    ];
    if (rx || ry || rz) {
      const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'));
      pts = pts.map((p) => new THREE.Vector3(...p).applyMatrix4(m).toArray());
    }
    pts = pts.map((p) => [p[0] + x, p[1] + y, p[2] + z]);
    const o = { shade: h > 0.8 ? shade : 1 };
    this.quad(mat, hex, pts[0], pts[1], pts[5], pts[4], o);
    this.quad(mat, hex, pts[1], pts[2], pts[6], pts[5], o);
    this.quad(mat, hex, pts[2], pts[3], pts[7], pts[6], o);
    this.quad(mat, hex, pts[3], pts[0], pts[4], pts[7], o);
    this.quad(mat, hex, pts[4], pts[5], pts[6], pts[7]);
    if (bottom || rx || rz) this.quad(mat, hex, pts[3], pts[2], pts[1], pts[0]);
  }

  /** Extruded plan outline [[x, z], ...], clockwise seen from above. `top` maps a point for the upper edge. */
  prism(mat, hex, outline, y0, y1, { top = (p) => p, cap = mat, capHex = hex, shade = 0.84, open = false } = {}) {
    const n = outline.length;
    const up = outline.map((p) => top(p));
    for (let i = 0; i < n; i += 1) {
      const j = (i + 1) % n;
      const [ax, az] = outline[i], [bx, bz] = outline[j];
      this.quad(mat, hex, [bx, y0, bz], [ax, y0, az], [up[i][0], y1, up[i][1]], [up[j][0], y1, up[j][1]], { shade });
    }
    if (open) return;
    const cx = up.reduce((s, p) => s + p[0], 0) / n, cz = up.reduce((s, p) => s + p[1], 0) / n;
    for (let i = 0; i < n; i += 1) {
      const p = up[i], q = up[(i + 1) % n];
      const uv = [cx, cz, q[0], q[1], p[0], p[1], cx, cz];
      this.quad(cap, capHex, [cx, y1, cz], [q[0], y1, q[1]], [p[0], y1, p[1]], [cx, y1, cz], { uv });
    }
  }

  /** Smooth surface from fn(u, v) -> [x, y, z]; u and v run 0..1 (or over the given stops). */
  sheet(mat, hex, fn, us, vs, { flip = false, uv = null, shade = null } = {}) {
    const U = typeof us === 'number' ? Array.from({ length: us + 1 }, (_, i) => i / us) : us;
    const V = typeof vs === 'number' ? Array.from({ length: vs + 1 }, (_, i) => i / vs) : vs;
    const p = this.part(mat);
    const base = p.pos.length / 3;
    const [r, g, b] = linear(hex);
    const pos = [];
    for (const v of V) for (const u of U) pos.push(fn(u, v));
    const nor = pos.map(() => [0, 0, 0]);
    const w = U.length;
    const tri = (i, j, k) => {
      const A = pos[i], B = pos[j], C = pos[k];
      const x1 = B[0] - A[0], y1 = B[1] - A[1], z1 = B[2] - A[2];
      const x2 = C[0] - A[0], y2 = C[1] - A[1], z2 = C[2] - A[2];
      const n = [y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2];
      for (const q of [i, j, k]) { nor[q][0] += n[0]; nor[q][1] += n[1]; nor[q][2] += n[2]; }
      p.idx.push(base + i, base + j, base + k);
    };
    for (let j = 0; j < V.length - 1; j += 1) {
      for (let i = 0; i < w - 1; i += 1) {
        const a = j * w + i, bb = a + 1, c = a + w + 1, d = a + w;
        if (flip) { tri(a, c, bb); tri(a, d, c); } else { tri(a, bb, c); tri(a, c, d); }
      }
    }
    pos.forEach((q, i) => {
      const n = nor[i];
      const l = Math.hypot(...n) || 1;
      p.pos.push(...q);
      p.nor.push(n[0] / l, n[1] / l, n[2] / l);
      const u = U[i % w], v = V[Math.floor(i / w)];
      const t = uv ? uv(q, u, v) : [Math.abs(q[2]) + Math.abs(q[0]), q[1]];
      p.uv.push(t[0], t[1]);
      const s = shade ? shade(q, u, v) : 1;
      p.col.push(r * s, g * s, b * s);
    });
  }

  /** Vertical cylinder standing on (x, y, z), optionally oval (`sz`) or tipped over (`rx`, `rz`). */
  cyl(mat, hex, r0, r1, h, x, y, z, { seg = 12, sz = 1, rx = 0, rz = 0, cap = true } = {}) {
    const n = this.lite ? Math.max(5, Math.round(seg / 2)) : seg;
    const m = rx || rz ? new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, 0, rz)) : null;
    const place = (px, py, pz) => {
      if (m) {
        const q = new THREE.Vector3(px, py, pz).applyMatrix4(m);
        return [q.x + x, q.y + y, q.z + z];
      }
      return [px + x, py + y, pz + z];
    };
    this.sheet(mat, hex, (u, v) => {
      const a = -u * Math.PI * 2, r = lerp(r0, r1, v);
      return place(Math.cos(a) * r, v * h, Math.sin(a) * r * sz);
    }, n, 1, { uv: (q, u, v) => [u * r0 * 6.28, v * h] });
    if (!cap || r1 < 0.02) return;
    const c = place(0, h, 0);
    for (let i = 0; i < n; i += 1) {
      const a = (-i / n) * Math.PI * 2, b = (-(i + 1) / n) * Math.PI * 2;
      this.quad(mat, hex, c, place(Math.cos(a) * r1, h, Math.sin(a) * r1 * sz), place(Math.cos(b) * r1, h, Math.sin(b) * r1 * sz), c);
    }
  }

  /** Thin round bar between two points: masts, stays, davits, lattice. */
  bar(mat, hex, a, b, r = 0.06, seg = 5) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const d = B.clone().sub(A).normalize();
    const u = new THREE.Vector3(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0).cross(d).normalize();
    const w = d.clone().cross(u);
    this.sheet(mat, hex, (s, t) => {
      const an = s * Math.PI * 2;
      const c = Math.cos(an) * r, q = Math.sin(an) * r;
      return [lerp(A.x, B.x, t) + u.x * c + w.x * q, lerp(A.y, B.y, t) + u.y * c + w.y * q, lerp(A.z, B.z, t) + u.z * c + w.z * q];
    }, this.lite ? 3 : seg, 1);
  }

  /** Rope or wire through a run of points, hanging by `sag` metres between the last two. */
  rope(points, { hex = 0xd8c48e, r = 0.07, sag = 0 } = {}) {
    const run = points.slice(0, -1), a = run[run.length - 1], b = points[points.length - 1], n = sag ? (this.lite ? 4 : 10) : 1;
    for (let i = 1; i <= n; i += 1) { const t = i / n; run.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * 4 * t * (1 - t), lerp(a[2], b[2], t)]); }
    for (let i = 0; i < run.length - 1; i += 1) this.bar('paint', hex, run[i], run[i + 1], r, 6);
  }

  ball(mat, hex, r, x, y, z, { sx = 1, sy = 1, sz = 1, seg = 14, half = false } = {}) {
    const n = this.lite ? 8 : seg;
    this.sheet(mat, hex, (u, v) => {
      const a = -u * Math.PI * 2, e = half ? v * Math.PI / 2 : (v - 0.5) * Math.PI;
      return [x + Math.cos(a) * Math.cos(e) * r * sx, y + Math.sin(e) * r * sy, z + Math.sin(a) * Math.cos(e) * r * sz];
    }, n, Math.ceil(n / 2));
  }

  /** Guard rail along a path. One textured strip, so it fades out cleanly with distance. */
  rail(points, h = 1.1, mat = 'rail', hex = 0xe9edf0) {
    if (this.lite) return;
    for (let i = 0; i < points.length - 1; i += 1) {
      const a = points[i], b = points[i + 1];
      const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 1.6));
      this.quad(mat, hex, a, b, [b[0], b[1] + h, b[2]], [a[0], a[1] + h, a[2]], { uv: [0, 0, n, 0, n, 1, 0, 1] });
    }
  }

  railBox(w, d, x, y, z, h) {
    const a = w / 2, c = d / 2;
    this.rail([[x - a, y, z - c], [x + a, y, z - c], [x + a, y, z + c], [x - a, y, z + c], [x - a, y, z - c]], h);
  }

  /** Window (or door) quad standing just off a wall. `dir` is the way it faces: x, -x, z or -z. */
  pane(x, y, z, w, h, dir, { mat, hex } = {}) {
    const m = mat || (this.rand() < 0.4 ? 'glow' : 'glass');
    const o = 0.04, a = w / 2;
    const q = {
      x: [[x + o, y, z + a], [x + o, y, z - a], [x + o, y + h, z - a], [x + o, y + h, z + a]],
      '-x': [[x - o, y, z - a], [x - o, y, z + a], [x - o, y + h, z + a], [x - o, y + h, z - a]],
      z: [[x - a, y, z + o], [x + a, y, z + o], [x + a, y + h, z + o], [x - a, y + h, z + o]],
      '-z': [[x + a, y, z - o], [x - a, y, z - o], [x - a, y + h, z - o], [x + a, y + h, z - o]],
    }[dir];
    this.quad(m, hex ?? 0xffffff, ...q);
  }

  /** Even row of windows centred on a wall. `span` is the wall length available. */
  panes(cx, y, cz, span, w, h, pitch, dir, opts) {
    const n = Math.floor((span - w * 0.6) / pitch);
    for (let i = 0; i < n; i += 1) {
      const o = (i - (n - 1) / 2) * pitch;
      if (dir === 'x' || dir === '-x') this.pane(cx, y, cz + o, w, h, dir, opts);
      else this.pane(cx + o, y, cz, w, h, dir, opts);
    }
  }

  /** Runs `fn` with everything it draws moved by (dx, dy, dz) and turned `ry` about its own origin first. */
  at(dx, dy, dz, fn, ry = 0) {
    const from = Object.fromEntries(Object.entries(this.parts).map(([m, p]) => [m, p.pos.length]));
    const n = [this.stacks.length, this.radars.length, this.names.length], c = Math.cos(ry), s = Math.sin(ry);
    const out = fn();
    Object.entries(this.parts).forEach(([m, p]) => {
      for (let i = from[m] || 0; i < p.pos.length; i += 3) {
        const x = p.pos[i], z = p.pos[i + 2], a = p.nor[i], b = p.nor[i + 2];
        p.pos[i] = x * c + z * s + dx;
        p.pos[i + 1] += dy;
        p.pos[i + 2] = z * c - x * s + dz;
        p.nor[i] = a * c + b * s;
        p.nor[i + 2] = b * c - a * s;
      }
    });
    [this.stacks, this.radars, this.names].forEach((list, i) => list.slice(n[i]).forEach((o) => {
      const { x, z } = o;
      o.x = x * c + z * s + dx;
      o.y += dy;
      o.z = z * c - x * s + dz;
    }));
    return out;
  }

  lamp(hex, x, y, z, r = 0.16) {
    this.ball('lamp', hex, r, x, y, z, { seg: 6 });
  }

  /** Records where exhaust leaves the ship. The scene draws the smoke. */
  stack(x, y, z, r = 0.5) {
    this.stacks.push({ x, y, z, r });
  }

  radar(x, y, z, w = 3, speed = 2.4) {
    this.cyl('paint', 0xd9dee2, 0.16, 0.2, 0.5, x, y, z, { seg: 8 });
    this.radars.push({ x, y: y + 0.62, z, w, speed });
  }

  build(materials) {
    const group = new THREE.Group();
    for (const [key, p] of Object.entries(this.parts)) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(p.pos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(p.nor, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(p.uv, 2));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(p.col, 3));
      geo.setIndex(p.idx);
      const mesh = new THREE.Mesh(geo, materials[key]);
      mesh.castShadow = key !== 'rail' && key !== 'lamp';
      mesh.receiveShadow = key !== 'lamp' && key !== 'cloth';
      mesh.name = key;
      group.add(mesh);
    }
    this.radars.forEach(({ x, y, z, w, speed }) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(w, w * 0.07, w * 0.09), materials.radar);
      s.position.set(x, y, z);
      s.userData.spinSpeed = speed;
      s.castShadow = true;
      group.add(s);
    });
    return group;
  }
}
