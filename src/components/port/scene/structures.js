import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { QUAY } from './ground';
import { buildLocks } from './locks';

// Everything built that is not a crane: building walls, quay faces, small piers, tanks, bridges and landmarks.

const rand = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const SHED = [0xdcdcd6, 0xcfd3d3, 0xc8cfd1, 0xddd7ca, 0xc2ccd0, 0xd6d8d5];
const BLOCK = [0xe6dfd2, 0xdcd3c4, 0xeae6dc, 0xd6cbbd, 0xdadcda, 0xcdd4d8];
const TILE = [0xb8705c, 0xa9604f, 0xc07e68, 0x8796a1, 0x74848f, 0x96a3ab, 0xb37a66, 0x9f8f82];
const DECK = [0xdfe0db, 0xd3d6d4, 0xe6e4dc, 0xcdd2d2];

/** The tightest rectangle round a footprint: centre, long direction, half sizes and how fully the building fills it. */
function boxOf(ring, area) {
  let best = null;
  for (let i = 0; i < ring.length; i += 1) {
    const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length], len = Math.hypot(bx - ax, bz - az);
    if (len < 1.5) continue;
    const ux = (bx - ax) / len, uz = (bz - az) / len;
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    ring.forEach(([x, z]) => { const u = x * ux + z * uz, v = -x * uz + z * ux; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); });
    const size = (u1 - u0) * (v1 - v0);
    if (best && size >= best.size) continue;
    const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, w = (u1 - u0) / 2, d = (v1 - v0) / 2;
    best = { size, x: cu * ux - cv * uz, z: cu * uz + cv * ux, ...(w >= d ? { ux, uz, w, d } : { ux: -uz, uz: ux, w: d, d: w }) };
  }
  if (best) best.fit = area / best.size;
  return best;
}

/** Pitched, hipped roofs on houses; flat decks with rooflights on everything larger. */
function roofsGeometry(port, relief, dim, snow) {
  const lying = new THREE.Color(0xf6f9fa);
  const pos = [], col = [], c = new THREE.Color();
  const tri = (...pts) => pts.forEach((q) => { pos.push(...q); col.push(c.r, c.g, c.b); });
  port.buildings.forEach((b, i) => {
    const y = relief.height((b.box[0] + b.box[2]) / 2, (b.box[1] + b.box[3]) / 2) + b.h, r = rand(i + 5), o = boxOf(b.rings[0], b.area);
    const at = (u, v, h) => [o.x + u * o.ux - v * o.uz, y + h, o.z + u * o.uz + v * o.ux];
    if (o && b.area < 480 && b.h < 15 && o.fit > 0.6 && b.rings[0].length < 14) {
      // One district leans to clay tile, the next to slate
      const clay = rand(Math.floor(o.x / 260) * 31 + Math.floor(o.z / 260) * 17) * 0.55 + r * 0.45;
      c.set(clay > 0.42 ? TILE[[0, 1, 2, 6, 7][Math.floor(rand(i) * 5)]] : TILE[3 + Math.floor(rand(i) * 3)]).lerp(lying, snow * (0.62 + r * 0.25)).multiplyScalar(dim);
      const w = o.w + 0.6, d = o.d + 0.6, h = Math.min(4.2, d * 0.62), g = w - d * 0.85;
      const A = at(-w, -d, 0), B = at(w, -d, 0), C = at(w, d, 0), D = at(-w, d, 0), P = at(-g, 0, h), Q = at(g, 0, h);
      tri(A, Q, B, A, P, Q, C, P, D, C, Q, P, B, Q, C, D, P, A);
      return;
    }
    c.set(DECK[Math.floor(r * 4)]).lerp(lying, snow * 0.8).multiplyScalar(dim);
    const v = b.rings.map((ring) => ring.map(([x, z]) => new THREE.Vector2(x, z))), F = b.rings.flat();
    THREE.ShapeUtils.triangulateShape(v[0], v.slice(1)).forEach(([p, q, k]) => {
      const up = (F[q][0] - F[p][0]) * (F[k][1] - F[p][1]) - (F[q][1] - F[p][1]) * (F[k][0] - F[p][0]) < 0;
      tri(...(up ? [p, q, k] : [p, k, q]).map((n) => [F[n][0], y, F[n][1]]));
    });
    if (!o || o.fit < 0.86 || b.area < 1500 || b.h > 28) return;
    c.set(0xf2f4f1).multiplyScalar(dim);
    const n = Math.min(7, Math.max(2, Math.round(o.w / 16)));
    for (let k = 0; k < n; k += 1) {
      const u = ((k + 0.5) / n - 0.5) * 2 * o.w, h = 0.9, q = (a, e, f) => at(u + a * 1.1, e * o.d * 0.62, f);
      const T = [q(-1, -1, h), q(1, -1, h), q(1, 1, h), q(-1, 1, h)], L = [q(-1, -1, 0), q(1, -1, 0), q(1, 1, 0), q(-1, 1, 0)];
      tri(T[0], T[2], T[1], T[0], T[3], T[2]);
      for (let e = 0; e < 4; e += 1) { const f = (e + 1) % 4; tri(L[e], T[e], T[f], L[e], T[f], L[f]); }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function wallsGeometry(faces) {
  const pos = [], nor = [], uv = [], col = [], kind = [], idx = [];
  faces.forEach(({ pts, y0, y1, color, style, seed, closed, lift = () => 0 }) => {
    const n = closed ? pts.length : pts.length - 1;
    let run = 0;
    for (let i = 0; i < n; i += 1) {
      const [ax, az] = pts[i], [bx, bz] = pts[(i + 1) % pts.length], len = Math.hypot(bx - ax, bz - az);
      if (len < 0.05) continue;
      const nx = -(bz - az) / len, nz = (bx - ax) / len, k = pos.length / 3;
      const t0 = typeof y1 === 'function' ? y1(ax, az) : y1, t1 = typeof y1 === 'function' ? y1(bx, bz) : y1;
      pos.push(ax, y0, az, bx, y0, bz, bx, t1, bz, ax, t0, az);
      // Measured down from the quay's own level, so copings and tide marks keep their place on taller walls
      const l0 = lift(ax, az), l1 = lift(bx, bz);
      uv.push(run, -l0, run + len, -l1, run + len, t1 - y0 - l1, run, t0 - y0 - l0);
      for (let q = 0; q < 4; q += 1) { nor.push(nx, 0, nz); col.push(color.r, color.g, color.b); kind.push(style, seed); }
      idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
      run += len;
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('kind', new THREE.Float32BufferAttribute(kind, 2));
  g.setIndex(idx);
  return g;
}

/** style 0 plain, 1 ribbed shed with doors, 2 windowed block, 3 quay face with fenders */
function wallMaterial(dark) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 kind;\nvarying vec2 vWall;\nvarying vec2 vKind;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWall = uv;\nvKind = kind;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vWall;
      varying vec2 vKind;
      float h2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float far = clamp(length(fwidth(vWall)) * 1.2, 0.0, 1.0);
      vec3 lit = vec3(0.0);
      if (vKind.x > 2.5) {
        float fender = step(fract(vWall.x / 14.0), 0.09) * smoothstep(1.4, 1.7, vWall.y);
        float wet = 1.0 - smoothstep(3.6, 4.5, vWall.y);
        float cope = smoothstep(6.1, 6.25, vWall.y);
        diffuseColor.rgb *= mix(1.0, 0.42, wet) * mix(1.0, 0.25, fender * (1.0 - far)) * mix(1.0, 1.35, cope);
      } else if (vKind.x > 1.5) {
        vec2 cell = vec2(3.4, 3.3), g = vWall / cell, f = fract(g);
        float glass = step(0.22, f.x) * step(f.x, 0.8) * step(0.3, f.y) * step(f.y, 0.82);
        float r = h2(floor(g) + vKind.y * 91.0);
        vec3 pane = mix(vec3(0.24, 0.31, 0.37), vec3(0.5, 0.59, 0.66), r * 0.6);
        diffuseColor.rgb = mix(diffuseColor.rgb, pane, mix(glass, 0.2, far) * 0.85);
        lit = vec3(1.0, 0.78, 0.45) * step(0.66, r) * mix(glass, 0.3, far);
      } else if (vKind.x > 0.5) {
        diffuseColor.rgb *= 1.0 - 0.1 * (1.0 - far) * step(0.5, fract(vWall.x / 1.1));
        float bay = step(fract(vWall.x / 9.0 + vKind.y), 0.45) * step(vWall.y, 4.6);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5, bay * 0.8);
        lit = vec3(1.0, 0.8, 0.5) * step(fract(vWall.x / 18.0 + vKind.y), 0.05) * step(vWall.y, 5.2);
      }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += lit * ${dark ? '0.85' : '0.0'};`);
  };
  return m;
}

function instances(geo, mat, list, place) {
  const mesh = new THREE.InstancedMesh(geo, mat, list.length), m = new THREE.Matrix4();
  list.forEach((it, i) => { place(m, it, i); mesh.setMatrixAt(i, m); });
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  return mesh;
}

/** Flat ribbon along a line, for decks and narrow piers. */
function ribbon(pts, half, yAt, thick) {
  const pos = [], idx = [];
  pts.forEach(([x, z], i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / len, nz = (b[0] - a[0]) / len, y = yAt(i);
    pos.push(x + nx * half, y, z + nz * half, x - nx * half, y, z - nz * half, x + nx * half, y - thick, z + nz * half, x - nx * half, y - thick, z - nz * half);
    if (!i) return;
    const k = (i - 1) * 4, n = i * 4;
    idx.push(k, n, k + 1, k + 1, n, n + 1, k, k + 2, n, n, k + 2, n + 2, k + 1, n + 1, k + 3, k + 3, n + 1, n + 3, k + 2, k + 3, n + 2, n + 2, k + 3, n + 3);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  g.dispose();
  return flat;
}

// Clearance and tower heights in metres, as published for these crossings
export const LANDMARKS = [
  [46.7790, -92.0929, 'Aerial Lift Bridge'], [46.7500, -92.1015, 'Blatnik Bridge'], [46.7300, -92.1430, 'Bong Bridge'],
  [42.3118, -83.0742, 'Ambassador Bridge'], [42.2890, -83.0985, 'Gordie Howe International Bridge'], [42.9986, -82.4236, 'Blue Water Bridge'],
  [46.5085, -84.3600, 'Sault International Bridge'], [43.3000, -79.7955, 'Burlington Skyway'], [41.7180, -87.5420, 'Chicago Skyway'],
  [53.5200, 9.9390, 'Köhlbrandbrücke'], [49.3153, -123.1387, 'Lions Gate Bridge'], [22.3262, 114.1178, 'Stonecutters Bridge'], [35.6366, 139.7637, 'Rainbow Bridge'],
];
const KNOWN = [
  [/Blue Water/i, { clear: 46 }], [/Sault International/i, { clear: 38 }], [/Burlington|Chicago Skyway/i, { clear: 37 }],
  [/Aerial Lift/i, { clear: 5, tower: 69, span: 118, lift: true }],
  [/Long Beach International Gateway|Gerald Desmond/i, { clear: 62, tower: 157, span: 305, stay: true }],
  [/Vincent Thomas/i, { clear: 56, tower: 111, span: 457 }],
  [/Ambassador Bridge/i, { clear: 46, tower: 118, span: 564 }],
  [/Gordie Howe/i, { clear: 46, tower: 220, span: 853, stay: true }],
  [/Lions Gate/i, { clear: 61, tower: 111, span: 473 }],
  [/K(ö|oe)hlbrand/i, { clear: 53, tower: 135, span: 325, stay: true }],
  [/Ravenel/i, { clear: 57, tower: 175, span: 471, stay: true }],
  [/Talmadge/i, { clear: 56, tower: 128, span: 335, stay: true }],
  [/Stonecutters|昂船洲/i, { clear: 73, tower: 298, span: 1018, stay: true }],
  [/Rainbow Bridge|レインボーブリッジ/i, { clear: 52, tower: 126, span: 570 }],
  [/Macdonald Bridge/i, { clear: 47, tower: 103, span: 441 }],
  [/MacKay/i, { clear: 47, tower: 96, span: 426 }],
  [/Bayonne Bridge/i, { clear: 65 }], [/Goethals/i, { clear: 43 }], [/Coronado/i, { clear: 61 }],
  [/Bridge of the Americas|Puente de las Am/i, { clear: 61 }], [/Crescent City Connection/i, { clear: 52 }],
  [/Blatnik|Bong/i, { clear: 37 }], [/West Seattle/i, { clear: 43 }], [/Schuyler|Heim/i, { clear: 14 }],
];

/** Gravity ore docks: footprints measured from the map (shore end first), built to the usual 24 m deck. */
const ORE_DECK = 24;
const ORE_DOCKS = {
  duluth: [[46.75090, -92.13769, 46.74611, -92.13117, 20], [46.75210, -92.13515, 46.74758, -92.12887, 20]],
  'two-harbors': [[47.01667, -91.67674, 47.01476, -91.67144, 17], [47.01719, -91.67608, 47.01539, -91.67096, 18]],
  marquette: [[46.58026, -87.38900, 46.57753, -87.38575, 19], [46.54117, -87.39064, 46.53989, -87.38738, 18]],
};
const oreDocks = (port) => (ORE_DOCKS[port.id] || []).map(([a, b, c, d, w]) => {
  const p = port.toXZ(a, b), q = port.toXZ(c, d), len = Math.hypot(q[0] - p[0], q[1] - p[1]);
  return { p, q, w, len, ux: (q[0] - p[0]) / len, uz: (q[1] - p[1]) / len };
});

function buildOreDocks(port, mats) {
  const boxes = { body: [], frame: [], spout: [] }, chutes = [], docks = oreDocks(port);
  docks.forEach((d, n) => {
    const rot = Math.atan2(d.ux, d.uz), base = new THREE.Matrix4().makeRotationY(rot).setPosition(d.p[0], 0, d.p[1]);
    const add = (list, w, h, l, x, y, z, tilt = 0) => list.push(base.clone().multiply(new THREE.Matrix4().makeRotationZ(tilt).setPosition(x, y, z)).multiply(new THREE.Matrix4().makeScale(w, h, l)));
    // Ore pockets along the top, on a row of frames, with loading spouts folded up both sides
    add(boxes.body, d.w * 0.78, 10, d.len, 0, 18, d.len / 2);
    add(boxes.frame, d.w * 0.92, 0.9, d.len, 0, ORE_DECK - 0.4, d.len / 2);
    for (const s of [-1, 1]) add(boxes.frame, 0.3, 1.1, d.len, s * d.w * 0.45, ORE_DECK + 0.6, d.len / 2);
    for (let z = 2; z < d.len; z += 7.3) {
      for (const s of [-1, 0, 1]) add(boxes.frame, 1.1, 11, 1.1, s * d.w * 0.36, QUAY + 5.4, z);
      add(boxes.frame, d.w * 0.8, 1.2, 1.1, 0, QUAY + 9.8, z);
      for (const s of [-1, 1]) chutes.push({ dock: n, base, s, z: z + 3.6, x: s * d.w * 0.4, down: 0, want: 0, reach: 10.5 });
    }
  });
  const g = new THREE.BoxGeometry(1, 1, 1), root = new THREE.Group(), m4 = new THREE.Matrix4(), turn = new THREE.Matrix4(), size = new THREE.Matrix4();
  // Loading chutes hinge at the foot of each pocket: folded up against the dock, or let down to a ship's hatches
  const HINGE = 14, spouts = chutes.length ? new THREE.InstancedMesh(g, mats.spout, chutes.length) : null;
  const pose = (c, i) => {
    const e = c.down * c.down * (3 - 2 * c.down), a = c.s * (0.12 + e * 2.05);
    size.makeScale(0.5 + e * 0.9, c.reach, 2).setPosition(0, c.reach / 2, 0);
    m4.copy(c.base).multiply(turn.makeRotationZ(-a).setPosition(c.x, HINGE, c.z)).multiply(size);
    spouts.setMatrixAt(i, m4);
  };
  if (spouts) {
    chutes.forEach(pose);
    spouts.frustumCulled = false;
    spouts.castShadow = true;
    root.add(spouts);
  }
  Object.entries(boxes).forEach(([k, list]) => { if (list.length) root.add(instances(g, mats[k], list, (m, b) => m.copy(b))); });
  /** The dock a ship lies against, and how she lies: { dock, side, z } in the dock's own frame. */
  const dockOf = (s) => {
    for (let n = 0; n < docks.length; n += 1) {
      const d = docks[n], dx = s.x - d.p[0], dz = s.z - d.p[1], z = dx * d.ux + dz * d.uz, x = dx * d.uz - dz * d.ux;
      const slant = Math.abs(Math.sin(s.rot - Math.atan2(d.ux, d.uz)));
      if (slant < 0.2 && z > -s.L * 0.3 && z < d.len + s.L * 0.3 && Math.abs(x) < d.w / 2 + s.B / 2 + 28) return { dock: n, side: Math.sign(x), z };
    }
    return null;
  };
  return {
    root, g, dockOf,
    set(slots) {
      chutes.forEach((c) => { c.want = 0; });
      slots.forEach((s) => {
        const at = s.loading && dockOf(s);
        if (at) chutes.forEach((c) => { if (c.dock === at.dock && c.s === at.side && Math.abs(c.z - at.z) < s.L * 0.33) c.want = 1; });
      });
    },
    update(dt, instant) {
      let moved = false;
      chutes.forEach((c, i) => {
        if (c.down === c.want) return;
        c.down = instant ? c.want : c.want > c.down ? Math.min(1, c.down + dt * 0.4) : Math.max(0, c.down - dt * 0.4);
        pose(c, i);
        moved = true;
      });
      if (moved) spouts.instanceMatrix.needsUpdate = true;
    },
    dispose() { spouts?.dispose(); },
  };
}

function bridges(port, relief, mats) {
  const docks = oreDocks(port), parts = [], posts = [], cables = [], towers = [], key = ([x, z]) => `${Math.round(x / 3)},${Math.round(z / 3)}`;
  // Name famous crossings by where they stand, for map data that leaves the name off
  const here = LANDMARKS.map(([lat, lon, name]) => [...port.toXZ(lat, lon), name]).filter(([x, z]) => Math.hypot(x, z) < 6500);
  const nameOf = (b) => b.name || (b.kind !== 'rail' && here.find(([x, z, n]) => { const k = KNOWN.find(([re]) => re.test(n))[1]; return b.pts.some((p, i) => { const q = b.pts[Math.min(i + 1, b.pts.length - 1)]; return Math.hypot((p[0] + q[0]) / 2 - x, (p[1] + q[1]) / 2 - z) < (k.span || 300) * 0.6 + 40; }); })?.[2]) || '';
  const ways = port.bridges.map((b) => {
    // Break long straight runs up so the deck can climb
    const pts = [b.pts[0]];
    for (let i = 1; i < b.pts.length; i += 1) {
      const [ax, az] = b.pts[i - 1], [bx, bz] = b.pts[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 25));
      for (let k = 1; k <= n; k += 1) pts.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
    }
    let wet = 0;
    pts.forEach(([x, z]) => { if (port.isWater(x, z)) wet += 25; });
    return { ...b, pts, wet, known: KNOWN.find(([re]) => re.test(nameOf(b)))?.[1] };
  });
  const ends = new Map();
  ways.forEach((w) => [w.pts[0], w.pts[w.pts.length - 1]].forEach((p) => { const k = key(p), e = ends.get(k) || { ways: [], d: Infinity }; e.ways.push(w); ends.set(k, e); }));
  // A bridge meets the ground where its chain of spans ends; elsewhere it has climbed at a road or rail grade
  const open = [];
  ends.forEach((e) => { if (e.ways.length === 1) { e.d = 0; open.push(e); } });
  const len = (w) => w.pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - w.pts[i - 1][0], p[1] - w.pts[i - 1][1]) : 0), 0);
  ways.forEach((w) => { w.len = len(w); });
  while (open.length) {
    open.sort((a, b) => b.d - a.d);
    const e = open.pop();
    e.ways.forEach((w) => [w.pts[0], w.pts[w.pts.length - 1]].forEach((p) => {
      const o = ends.get(key(p));
      if (o !== e && e.d + w.len < o.d) { o.d = e.d + w.len; open.push(o); }
    }));
  }
  const crossing = new Map();
  ways.forEach((w) => ends.get(key(w.pts[0])).ways.concat(ends.get(key(w.pts[w.pts.length - 1])).ways).forEach((o) => { crossing.set(w, Math.max(crossing.get(w) || 0, w.wet, o.wet)); }));
  ways.forEach((w) => {
    const rail = w.kind === 'rail', wet = crossing.get(w) || 0;
    // Ore trains run out onto the docks at deck height
    const ore = rail && docks.some((o) => w.pts.some(([x, z]) => { const t = (x - o.p[0]) * o.ux + (z - o.p[1]) * o.uz; return t > -60 && t < o.len + 30 && Math.abs((x - o.p[0]) * -o.uz + (z - o.p[1]) * o.ux) < o.w; }));
    const cap = ore ? ORE_DECK - QUAY - 0.4 : w.known?.clear ?? (wet > 260 && !rail ? 18 : wet > 60 ? 6 : 5.6 * Math.max(1, w.layer));
    const grade = ore ? 0.09 : rail ? 0.018 : 0.045, d0 = Math.min(1e5, ends.get(key(w.pts[0])).d), d1 = Math.min(1e5, ends.get(key(w.pts[w.pts.length - 1])).d);
    let run = 0;
    const y = w.pts.map((p, i) => {
      if (i) run += Math.hypot(p[0] - w.pts[i - 1][0], p[1] - w.pts[i - 1][1]);
      const up = Math.min(cap, Math.min(d0 + run, d1 + w.len - run) * grade);
      return Math.max(relief.height(...p) + 0.35, port.levels.land(...p) + QUAY + 0.5 + up);
    });
    const half = rail ? 2.7 : Math.max(2, w.lanes || 2) * 1.85 + 1.2, thick = cap > 20 ? 3 : 1.4;
    w.y = y;
    parts.push(ribbon(w.pts, half, (i) => y[i], thick));
    if (!rail) for (const s of [-1, 1]) {
      const side = w.pts.map(([x, z], i) => {
        const a = w.pts[Math.max(0, i - 1)], b = w.pts[Math.min(w.pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        return [x - ((b[1] - a[1]) / l) * (half - 0.2) * s, z + ((b[0] - a[0]) / l) * (half - 0.2) * s];
      });
      parts.push(ribbon(side, 0.2, (i) => y[i] + 0.95, 0.95));
    }
    w.pts.forEach((p, i) => { if (i % 2 === 1 && y[i] - relief.height(...p) > 4) posts.push({ x: p[0], z: p[1], y: y[i] - thick, w: half, known: w.known }); });
  });

  // Main spans of the well-known crossings: towers either side of the widest stretch of water
  new Set(ways.filter((w) => w.known?.tower).map((w) => w.known)).forEach((k) => {
    const pts = ways.filter((w) => w.known === k).flatMap((w) => w.pts.map((p, i) => [p[0], p[1], w.y[i]]));
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cz = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    let far = 0, ux = 1, uz = 0;
    pts.forEach(([x, z]) => { const d = Math.hypot(x - cx, z - cz); if (d > far) { far = d; ux = (x - cx) / d; uz = (z - cz) / d; } });
    const along = pts.map(([x, z, y]) => [(x - cx) * ux + (z - cz) * uz, x, z, y]).sort((a, b) => a[0] - b[0]);
    let best = [0, 0], from = null, last = null;
    along.forEach(([t, x, z]) => {
      if (!port.isWater(x, z)) return;
      if (from === null || t - last > 45) from = t;
      last = t;
      if (last - from > best[1] - best[0]) best = [from, last];
    });
    if (best[1] - best[0] < 60) return;
    const mid = (best[0] + best[1]) / 2, at = (t) => along.reduce((a, b) => (Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a));
    const spread = (t) => { const c = along.filter((p) => Math.abs(p[0] - t) < 30), v = c.map((p) => -(p[1] - cx) * uz + (p[2] - cz) * ux); return c.length ? [Math.min(...v), Math.max(...v)] : [0, 0]; };
    const spot = (t, v) => [cx + ux * t - uz * v, cz + uz * t + ux * v];
    const [v0, v1] = spread(mid), W = [v0 - 10, v1 + 10];
    const lo = mid - k.span / 2, hi = mid + k.span / 2;
    for (const t of [lo, hi]) {
      for (const v of W) towers.push({ p: spot(t, v), h: k.tower });
      for (const h of [k.tower * 0.97, k.tower * 0.72]) cables.push([[...spot(t, W[0])], h, [...spot(t, W[1])], h, 1.4]);
    }
    const deck = (t) => at(t)[3];
    for (const v of W) {
      if (k.stay) {
        for (const t of [lo, hi]) for (let i = 1; i <= 9; i += 1) for (const s of [-1, 1]) {
          const q = t + (s * i * k.span) / 20;
          if (q > along[0][0] && q < along[along.length - 1][0]) cables.push([spot(t, v), k.tower - 4 - (9 - i) * 4, spot(q, v), deck(q), 0.22]);
        }
      } else if (k.lift) {
        // Lift span: a level truss joins the tower tops and another frames the deck
        cables.push([spot(lo, v), k.tower - 2, spot(hi, v), k.tower - 2, 1.1], [spot(lo, v), k.tower - 10, spot(hi, v), k.tower - 10, 1.1], [spot(lo, v), k.clear + 13, spot(hi, v), k.clear + 13, 0.9]);
        for (let i = 0; i < 8; i += 1) {
          const a = lo + (k.span * i) / 8, b = a + k.span / 8;
          cables.push([spot(a, v), i % 2 ? k.tower - 2 : k.tower - 10, spot(b, v), i % 2 ? k.tower - 10 : k.tower - 2, 0.5], [spot(a, v), i % 2 ? k.clear : k.clear + 13, spot(b, v), i % 2 ? k.clear + 13 : k.clear, 0.6]);
        }
      } else {
        const hang = (t) => (t < lo ? deck(t) + (k.tower - deck(t)) * Math.max(0, 1 - (lo - t) / (k.span * 0.42)) ** 1.4 : t > hi ? deck(t) + (k.tower - deck(t)) * Math.max(0, 1 - (t - hi) / (k.span * 0.42)) ** 1.4
          : k.clear + 9 + (k.tower - k.clear - 9) * ((t - mid) / (k.span / 2)) ** 2);
        for (let t = lo - k.span * 0.42; t < hi + k.span * 0.42; t += 18) {
          if (t < along[0][0] || t > along[along.length - 1][0]) continue;
          cables.push([spot(t, v), hang(t), spot(t + 18, v), hang(t + 18), 0.6], [spot(t, v), hang(t), spot(t, v), deck(t), 0.14]);
        }
      }
    }
    for (let i = posts.length - 1; i >= 0; i -= 1) {
      const p = posts[i], t = (p.x - cx) * ux + (p.z - cz) * uz;
      if (p.known === k && t > lo - 5 && t < hi + 5) posts.splice(i, 1);
    }
  });

  const root = new THREE.Group(), own = [];
  if (parts.length) {
    const g = mergeGeometries(parts);
    parts.forEach((p) => p.dispose());
    own.push(g);
    const mesh = new THREE.Mesh(g, mats.deck);
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  if (posts.length) {
    const g = new THREE.CylinderGeometry(1, 1, 1, 8);
    own.push(g);
    root.add(instances(g, mats.concrete, posts, (m, p) => { const h = p.y + 5; m.makeScale(Math.min(2.6, p.w * 0.35), h, Math.min(2.6, p.w * 0.35)).setPosition(p.x, h / 2 - 5, p.z); }));
  }
  if (towers.length) {
    const g = new THREE.BoxGeometry(5.5, 1, 6.5);
    own.push(g);
    root.add(instances(g, mats.tower, towers, (m, t) => m.makeScale(1, t.h + 5, 1).setPosition(t.p[0], t.h / 2 - 2.5, t.p[1])));
  }
  if (cables.length) {
    const g = new THREE.CylinderGeometry(1, 1, 1, 5), up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), a = new THREE.Vector3(), b = new THREE.Vector3(), s = new THREE.Vector3();
    own.push(g);
    root.add(instances(g, mats.tower, cables, (m, [p, ya, r, yb, w]) => {
      a.set(p[0], ya, p[1]);
      b.set(r[0], yb, r[1]);
      s.subVectors(b, a);
      const l = Math.max(0.1, s.length());
      q.setFromUnitVectors(up, s.normalize());
      m.compose(a.add(b).multiplyScalar(0.5), q, new THREE.Vector3(w, l, w));
    }));
  }
  return { root, own };
}

export function buildStructures(port, relief, { dark = false, snow = 0, water } = {}) {
  const root = new THREE.Group(), own = [], lamps = [], dim = dark ? 0.42 : 1;
  const keep = (o) => { own.push(o); return o; };
  const std = (color) => keep(new THREE.MeshLambertMaterial({ color: new THREE.Color(color).multiplyScalar(dark ? 0.6 : 1), side: THREE.DoubleSide }));
  const mats = {
    deck: keep(new THREE.MeshLambertMaterial({ color: dark ? 0x4d555d : 0xd2d5d2, side: THREE.DoubleSide })),
    concrete: keep(new THREE.MeshLambertMaterial({ color: dark ? 0x5c636a : 0xcbcabf })),
    tower: keep(new THREE.MeshLambertMaterial({ color: dark ? 0x7f8a8c : 0xb9c0bd })),
    timber: keep(new THREE.MeshLambertMaterial({ color: dark ? 0x4f4b45 : 0xcfc6b6, side: THREE.DoubleSide })),
  };

  const faces = [], color = new THREE.Color();
  port.buildings.forEach((b, i) => {
    const r = rand(i + 1), ground = relief.height((b.box[0] + b.box[2]) / 2, (b.box[1] + b.box[3]) / 2);
    const shed = b.area > 3500 || (b.area > 900 && b.h < 22), c = color.set((shed ? SHED : BLOCK)[Math.floor(r * 6)]).multiplyScalar(dim * (0.88 + rand(i + 9) * 0.16)).clone();
    b.rings.forEach((pts) => faces.push({ pts, closed: true, y0: b.base > 0 ? ground + b.base : ground - 3, y1: ground + b.h, color: c, style: shed ? 1 : b.area > 60 && b.h > 5 ? 2 : 0, seed: r }));
  });
  const stone = new THREE.Color(0xc4c3b9).multiplyScalar(dim);
  const lift = port.levels.land;
  port.shore.forEach((pts) => faces.push({ pts, y0: -4, y1: (x, z) => Math.min(relief.height(x, z), lift(x, z) + QUAY + 2), lift, color: stone, style: 3, seed: 0 }));
  port.piers.forEach((p) => { if (p.big) faces.push({ pts: p.pts, closed: true, y0: -4, y1: (x, z) => lift(x, z) + QUAY, lift, color: stone, style: 3, seed: 0 }); });
  const walls = new THREE.Mesh(keep(wallsGeometry(faces)), keep(wallMaterial(dark)));
  walls.castShadow = walls.receiveShadow = true;
  const roofs = new THREE.Mesh(keep(roofsGeometry(port, relief, dim, snow)), keep(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })));
  roofs.castShadow = roofs.receiveShadow = true;
  root.add(walls, roofs);

  // Finger piers, pontoons and small breakwaters
  const strips = { timber: [], stone: [] };
  port.piers.forEach((p) => {
    if (p.big || p.pts.length < 2) return;
    const y = port.levels.water(...p.pts[0]) + (p.kind === 1 ? 2.2 : p.kind === 2 || p.width < 5 ? 0.75 : QUAY);
    if (p.closed) {
      const s = new THREE.Shape(p.pts.map(([x, z]) => new THREE.Vector2(x, -z)));
      const g = new THREE.ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: false });
      g.rotateX(-Math.PI / 2);
      g.translate(0, y - 0.9, 0);
      g.deleteAttribute('uv');
      strips.timber.push(g.index ? g.toNonIndexed() : g);
    } else strips[p.kind === 1 ? 'stone' : 'timber'].push(ribbon(p.pts, p.width / 2, () => y, p.kind === 1 ? 5 : 0.8));
  });
  Object.entries(strips).forEach(([k, list]) => {
    if (!list.length) return;
    const mesh = new THREE.Mesh(keep(mergeGeometries(list)), k === 'stone' ? mats.concrete : mats.timber);
    list.forEach((g) => g.dispose());
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  });

  if (port.tanks.length) {
    const drum = keep(new THREE.CylinderGeometry(1, 1, 1, 36, 1)), lid = keep(new THREE.ConeGeometry(1, 1, 36, 1, true)), m = std(0xeceae2), top = std(0xdcdbd4);
    const tall = (t) => t.h || (t.silo ? 28 : t.r > 14 ? 14.5 : t.r > 6 ? 11 : 8);
    root.add(instances(drum, m, port.tanks, (x, t) => { const h = tall(t), y = relief.height(t.x, t.z); x.makeScale(t.r, h, t.r).setPosition(t.x, y + h / 2, t.z); }));
    root.add(instances(lid, top, port.tanks, (x, t) => { const h = tall(t), y = relief.height(t.x, t.z), c = Math.max(0.4, t.r * 0.09); x.makeScale(t.r * 1.01, c, t.r * 1.01).setPosition(t.x, y + h + c / 2, t.z); }));
  }

  const blades = [];
  port.marks.forEach((k) => {
    const y = relief.height(k.x, k.z), g = new THREE.Group();
    const tube = (r0, r1, h, mat, at = h / 2) => { const q = new THREE.Mesh(keep(new THREE.CylinderGeometry(r0, r1, h, 16)), mat); q.position.y = at; q.castShadow = true; g.add(q); return q; };
    if (k.kind === 'chimney') { const h = k.h || 45; tube(h * 0.028, h * 0.045, h, std(0xc4b9ab)); lamps.push([k.x, y + h, k.z, 1]); }
    if (k.kind === 'water_tower') { const h = k.h || 34; tube(1.6, 2.2, h * 0.75, std(0xdfe3e2)); tube(6, 5, h * 0.25, std(0xdfe3e2), h * 0.87); }
    if (k.kind === 'lighthouse') { const h = k.h || 14; tube(1.8, 2.7, h * 0.82, std(0xf4f3ee)); tube(1.5, 1.5, h * 0.14, std(0x2b3940), h * 0.89); tube(0.1, 1.9, h * 0.08, std(0xa8322a), h); lamps.push([k.x, y + h * 0.9, k.z, 2]); }
    if (k.kind === 'turbine') {
      const h = k.h > 60 ? k.h : 85, white = std(0xf1f3f2);
      tube(1.3, 2.2, h, white);
      const hub = new THREE.Group(), blade = keep(new THREE.BoxGeometry(2.2, h * 0.5, 0.5));
      blade.translate(0, h * 0.25, 0);
      for (let i = 0; i < 3; i += 1) { const b = new THREE.Mesh(blade, white); b.rotation.z = (i * Math.PI * 2) / 3; hub.add(b); }
      hub.position.set(0, h, 3);
      g.add(hub);
      blades.push(hub);
      lamps.push([k.x, y + h + 2, k.z, 1]);
    }
    g.position.set(k.x, y, k.z);
    root.add(g);
  });

  const ore = buildOreDocks(port, { body: std(0xb08a78), frame: std(0xc9c5ba), spout: std(0x93a0a5) });
  root.add(ore.root);
  own.push(ore.g);
  const b = bridges(port, relief, mats);
  root.add(b.root);
  own.push(...b.own);
  const locks = buildLocks(port, { dark, water });
  root.add(locks.root);
  own.push(locks, ore);
  return { root, lamps, ore, locks, spin(dt) { blades.forEach((h) => { h.rotation.z -= dt * 1.1; }); }, dispose() { own.forEach((o) => o.dispose()); } };
}
