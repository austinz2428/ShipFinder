import * as THREE from 'three';

// The land, painted from the map: a quadtree of tiles drawn as you approach, so roads and quays stay crisp at any height.
// Each tile is cut along the mapped waterline, so quays have their real outline and moving water shows through.

const RELIEF = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
const ROOT = 12, SIZE = 256, INK = 512;
export const QUAY = 2.8; // height of the quays above the water, metres

const lonOf = (x, z) => (x / 2 ** z) * 360 - 180;
const latOf = (y, z) => (180 / Math.PI) * Math.atan(Math.sinh(Math.PI - (2 * Math.PI * y) / 2 ** z));
const tileX = (lon, z) => ((lon + 180) / 360) * 2 ** z;
const tileY = (lat, z) => { const r = (lat * Math.PI) / 180; return ((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2) * 2 ** z; };

function image(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('tile'));
    img.src = url;
  });
}

/** Real relief around the port, relative to its water level. Quayside noise under 7 m is levelled. */
export async function loadRelief(port) {
  const cx = Math.floor(tileX(port.lon, ROOT)), cy = Math.floor(tileY(port.lat, ROOT)), R = 2, N = R * 2 + 1;
  const cv = document.createElement('canvas');
  cv.width = cv.height = N * SIZE;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  let got = 0;
  await Promise.all(Array.from({ length: N * N }, (_, i) => {
    const dx = i % N, dy = Math.floor(i / N);
    return image(RELIEF(ROOT, cx - R + dx, cy - R + dy)).then((img) => { ctx.drawImage(img, dx * SIZE, dy * SIZE); got += 1; }).catch(() => {});
  }));
  const w = N * SIZE, raw = new Float32Array(w * w);
  if (got) {
    const px = ctx.getImageData(0, 0, w, w).data;
    for (let i = 0; i < raw.length; i += 1) raw[i] = px[i * 4 + 3] ? px[i * 4] * 256 + px[i * 4 + 1] + px[i * 4 + 2] / 256 - 32768 : 0;
  }
  // Two box passes calm the stair-steps of coarse survey data
  const tmp = new Float32Array(raw.length);
  for (let pass = 0; pass < 2; pass += 1) {
    for (let j = 0; j < w; j += 1) for (let i = 0; i < w; i += 1) {
      const a = Math.max(0, i - 1), b = Math.min(w - 1, i + 1);
      tmp[j * w + i] = (raw[j * w + a] + raw[j * w + i] + raw[j * w + b]) / 3;
    }
    for (let j = 0; j < w; j += 1) for (let i = 0; i < w; i += 1) {
      const a = Math.max(0, j - 1), b = Math.min(w - 1, j + 1);
      raw[j * w + i] = (tmp[a * w + i] + tmp[j * w + i] + tmp[b * w + i]) / 3;
    }
  }
  const sample = (x, z) => {
    const [lat, lon] = port.toLatLon(x, z);
    const u = Math.max(0, Math.min(w - 1.01, (tileX(lon, ROOT) - (cx - R)) * SIZE - 0.5));
    const v = Math.max(0, Math.min(w - 1.01, (tileY(lat, ROOT) - (cy - R)) * SIZE - 0.5));
    const i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, k = j * w + i;
    return (raw[k] * (1 - f) + raw[k + 1] * f) * (1 - g) + (raw[k + w] * (1 - f) + raw[k + w + 1] * f) * g;
  };
  const edge = port.shore.flatMap((l) => l.filter((_, i) => i % 6 === 0)).map(([x, z]) => sample(x, z)).sort((a, b) => a - b);
  // With no shore in sight the middle is open water; a lake's surface stands well above the sea
  const level = edge.length ? edge[Math.floor(edge.length * 0.12)] : sample(0, 0);
  return { height: (x, z) => QUAY + port.levels.land(x, z) + Math.max(0, sample(x, z) - level - 7), cx, cy, R };
}

export const LAND = {
  base: '#cbd9b9', 0: '#bfd2a9', 1: '#97b9a0', 2: '#ece5d1', 3: '#d5dbb6', 4: '#adc9b6', 5: '#cfd9c0', 6: '#d6d9d1', 7: '#b3d0a2', 8: '#cbc5b8',
  road: '#eeeee7', kerb: '#aeb6ab', rail: '#8f9793', runway: '#c0c3be', quay: '#dcdad0', coping: '#f3f2ec', line: '#5d6c6c',
};

const hits = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

/** Answers "what is here?" on a 4 m grid: a cover kind, 20 for plain land, or null for water, roads and buildings. */
export function groundKinds(port) {
  const [x0, z0, x1, z1] = port.box, cell = 4, w = Math.ceil((x1 - x0) / cell), h = Math.ceil((z1 - z0) / cell);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d', { willReadFrequently: true });
  c.setTransform(1 / cell, 0, 0, 1 / cell, -x0 / cell, -z0 / cell);
  const code = (k) => `rgb(${k * 8},0,0)`;
  c.fillStyle = code(20);
  c.fillRect(x0, z0, x1 - x0, z1 - z0);
  [...port.yards, ...port.cover].forEach((g) => { c.fillStyle = code(g.kind); c.fill(g.path, 'evenodd'); });
  c.strokeStyle = c.fillStyle = code(30);
  port.ways.forEach((r) => { c.lineWidth = r.width + 7; c.stroke(r.path); });
  c.lineWidth = 9;
  port.buildings.forEach((b) => { const p = new Path2D(); b.rings[0].forEach(([x, z], i) => (i ? p.lineTo(x, z) : p.moveTo(x, z))); p.closePath(); c.fill(p); c.stroke(p); });
  port.water.forEach((p) => { c.fill(p.path, 'evenodd'); c.stroke(p.path); });
  port.piers.forEach((p) => { if (p.path) c.fill(p.path); });
  const src = c.getImageData(0, 0, w, h).data;
  return (x, z) => {
    const i = Math.floor((x - x0) / cell), j = Math.floor((z - z0) / cell);
    if (i < 0 || j < 0 || i >= w || j >= h) return null;
    const v = src[(j * w + i) * 4], k = Math.round(v / 8);
    return v % 8 || k === 30 ? null : k;
  };
}

/** The palette under snow: fields go white, worked ground is trodden, ploughed roads stay grey. */
function landIn(snow) {
  if (!snow) return LAND;
  const keep = { line: 0, rail: 0.1, road: 0, runway: 0.2, kerb: 0.4, quay: 0.5, coping: 0.7, 6: 0.55, 8: 0.6, 1: 0.72 }, white = new THREE.Color('#f2f6f8'), c = new THREE.Color();
  return Object.fromEntries(Object.entries({ ...LAND, road: snow > 0.3 ? '#cdd3d4' : LAND.road }).map(([k, hex]) => [k, `#${c.set(hex).lerp(white, (keep[k] ?? 0.88) * snow).getHexString()}`]));
}

export function createGround(port, relief, scene, { maxZoom = 17, dark = false, glow = null, snow = 0, onFirst } = {}) {
  const LAND_NOW = landIn(snow);
  const group = new THREE.Group();
  scene.add(group);
  const night = dark ? 0x4d5f78 : 0xffffff;
  // At night the yards are floodlit: `glow` maps where
  const floodlit = (s) => {
    if (!glow) return;
    s.uniforms.uGlow = { value: glow.texture };
    s.uniforms.uGlowBox = { value: glow.box };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPlan;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPlan = position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uGlow;\nuniform vec4 uGlowBox;\nvarying vec2 vPlan;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(1.9, 1.3, 0.75) * texture2D(uGlow, (vPlan - uGlowBox.xy) / (uGlowBox.zw - uGlowBox.xy)).r;');
  };
  let frame = 0, live = 0, first = false;
  const queue = [], [bx0, bz0, bx1, bz1] = port.box;

  const node = (z, x, y) => {
    const [x0, z0] = port.toXZ(latOf(y, z), lonOf(x, z)), [x1, z1] = port.toXZ(latOf(y + 1, z), lonOf(x + 1, z));
    return { z, x, y, box: [x0, z0, x1, z1], size: x1 - x0, ready: false, kids: null, mesh: null, used: 0 };
  };
  const roots = [];
  for (let y = relief.cy - relief.R; y <= relief.cy + relief.R; y += 1) for (let x = relief.cx - relief.R; x <= relief.cx + relief.R; x += 1) roots.push(node(ROOT, x, y));

  const draw = (n) => {
    const [x0, z0, x1, z1] = n.box, cv = document.createElement('canvas');
    cv.width = cv.height = INK;
    const c = cv.getContext('2d'), sx = INK / (x1 - x0), sz = INK / (z1 - z0), px = 1 / sx;
    c.fillStyle = LAND_NOW.base;
    c.fillRect(0, 0, INK, INK);
    c.setTransform(sx, 0, 0, sz, -x0 * sx, -z0 * sz);
    c.lineJoin = c.lineCap = 'round';
    const layer = (cover, ways, water, near) => {
      cover.forEach((g) => { if (hits(g.box, n.box)) { c.fillStyle = LAND_NOW[g.kind]; c.fill(g.path, 'evenodd'); } });
      const roads = ways.filter((r) => hits(r.box, n.box) && r.width > px * 0.7);
      // Kerbs under every road first, so junctions stay open
      if (px < 5) roads.forEach((r) => { if (r.kind === 0 && r.width > 2) { c.strokeStyle = LAND_NOW.kerb; c.lineWidth = r.width + Math.max(1, px * 1.6); c.stroke(r.path); } });
      roads.forEach((r) => {
        c.strokeStyle = r.kind === 1 ? LAND_NOW.rail : r.kind === 2 ? LAND_NOW.runway : LAND_NOW.road;
        c.lineWidth = r.kind === 1 ? Math.max(1.1, px) : Math.max(r.width, px);
        c.stroke(r.path);
        if (r.kind === 1 && px < 0.9) { c.lineCap = 'butt'; c.setLineDash([0.5, 2]); c.lineWidth = 3; c.stroke(r.path); c.setLineDash([]); c.lineCap = 'round'; }
      });
      const wet = water.filter((w) => hits(w.box, n.box));
      if (near) {
        // A pale coping and a pen line along every quay and bank
        const shore = port.shorePaths.filter((s) => hits(s.box, n.box));
        for (const [color, wide] of [[LAND_NOW.line, Math.max(6.4, px * 3)], [LAND_NOW.coping, Math.max(5, px * 1.6)]]) {
          c.strokeStyle = color;
          c.lineWidth = wide;
          shore.forEach((s) => c.stroke(s.path));
        }
      }
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = '#000';
      wet.forEach((w) => c.fill(w.path, 'evenodd'));
      c.globalCompositeOperation = 'source-over';
      if (near) port.piers.forEach((q) => { if (q.big && hits(q.box, n.box)) { c.fillStyle = LAND_NOW.quay; c.fill(q.path); c.strokeStyle = LAND_NOW.line; c.lineWidth = Math.max(0.7, px); c.stroke(q.path); } });
    };
    const whole = x0 >= bx0 && z0 >= bz0 && x1 <= bx1 && z1 <= bz1;
    if (!whole) {
      c.save();
      const p = new Path2D();
      p.rect(x0 - 10, z0 - 10, x1 - x0 + 20, z1 - z0 + 20);
      p.rect(bx0, bz0, bx1 - bx0, bz1 - bz0);
      c.clip(p, 'evenodd');
      layer(port.farCover, port.farWays, port.far, false);
      c.restore();
    }
    if (hits(n.box, port.box)) {
      c.save();
      if (!whole) { const p = new Path2D(); p.rect(bx0, bz0, bx1 - bx0, bz1 - bz0); c.clip(p); }
      layer([...port.yards, ...port.cover], port.ways, port.water, true);
      c.restore();
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.flipY = false;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  };

  const load = (n) => {
    const [x0, z0, x1, z1] = n.box, seg = n.z < 14 ? 32 : 12, P = seg + 1;
    const pos = new Float32Array(P * P * 3), uv = new Float32Array(P * P * 2), idx = [];
    for (let j = 0; j < P; j += 1) for (let i = 0; i < P; i += 1) {
      const k = j * P + i, x = x0 + ((x1 - x0) * i) / seg, z = z0 + ((z1 - z0) * j) / seg;
      pos.set([x, relief.height(x, z), z], k * 3);
      uv.set([i / seg, j / seg], k * 2);
      if (i < seg && j < seg) idx.push(k, k + P, k + 1, k + 1, k + P, k + P + 1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    n.tex = draw(n);
    const mat = new THREE.MeshLambertMaterial({ map: n.tex, alphaTest: 0.5, color: night });
    mat.onBeforeCompile = floodlit;
    mat.customProgramCacheKey = () => `land${dark}`;
    n.mesh = new THREE.Mesh(geo, mat);
    n.mesh.receiveShadow = true;
    n.mesh.visible = false;
    group.add(n.mesh);
    n.ready = true;
    live += 1;
  };
  const drop = (n) => {
    if (n.kids) n.kids.forEach(drop);
    n.kids = null;
    if (!n.mesh) return;
    group.remove(n.mesh);
    n.mesh.geometry.dispose();
    n.mesh.material.dispose();
    n.tex.dispose();
    n.mesh = null;
    n.ready = false;
    live -= 1;
  };

  const eye = new THREE.Vector3(), frustum = new THREE.Frustum(), mat = new THREE.Matrix4(), bounds = new THREE.Box3();
  const visit = (n, detail) => {
    const [x0, z0, x1, z1] = n.box;
    const d = Math.hypot(Math.max(x0 - eye.x, 0, eye.x - x1), eye.y - QUAY, Math.max(z0 - eye.z, 0, eye.z - z1));
    bounds.min.set(x0, -5, z0);
    bounds.max.set(x1, 900, z1);
    const seen = frustum.intersectsBox(bounds);
    if (!n.ready) queue.push([d + (seen ? 0 : 1e5) - 1e6, n]);
    n.used = frame;
    if (n.z < (hits(n.box, port.box) ? maxZoom : 13) && seen && d < n.size * detail) {
      if (!n.kids) n.kids = [0, 1, 2, 3].map((i) => node(n.z + 1, n.x * 2 + (i & 1), n.y * 2 + (i >> 1)));
      if (n.kids.every((k) => k.ready)) {
        n.kids.forEach((k) => visit(k, detail));
        return;
      }
      n.kids.forEach((k) => { if (!k.ready) queue.push([d - k.z, k]); });
    }
    if (n.mesh) n.mesh.visible = true;
  };

  return {
    group,
    update(camera, height) {
      frame += 1;
      eye.copy(camera.position);
      frustum.setFromProjectionMatrix(mat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      group.children.forEach((c) => { c.visible = false; });
      queue.length = 0;
      const detail = (height / 2 / Math.tan((camera.fov * Math.PI) / 360)) / (INK * 1.1);
      roots.forEach((r) => visit(r, detail));
      queue.sort((a, b) => a[0] - b[0]);
      // Painting is quick but not free: a few milliseconds of it a frame
      const t = performance.now();
      for (let i = 0; i < queue.length && performance.now() - t < (first ? 9 : 40); i += 1) if (!queue[i][1].ready) load(queue[i][1]);
      if (!first && roots.every((r) => r.ready)) { first = true; onFirst?.(); }
      if (live > 170 && frame % 60 === 0) {
        const walk = (n) => { if (!n.kids) return; n.kids.forEach(walk); if (n.kids.every((k) => !k.kids && frame - k.used > 200)) { n.kids.forEach(drop); n.kids = null; } };
        roots.forEach(walk);
      }
    },
    get stats() { return { live, waiting: queue.length }; },
    dispose() { roots.forEach(drop); scene.remove(group); },
  };
}
