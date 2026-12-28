// Loads a port's packed geometry. Scene coordinates are metres: x east, z south, y up, origin at the port.

import { levelsOf } from './levels';

const DEG = 111320;

function unpack(flat, unit) {
  const out = new Array(flat.length / 2);
  let x = 0, y = 0;
  for (let i = 0; i < out.length; i += 1) {
    x += flat[i * 2];
    y += flat[i * 2 + 1];
    out[i] = [x * unit, -y * unit];
  }
  return out;
}

export function boundsOf(pts) {
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  pts.forEach(([x, z]) => {
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (z < z0) z0 = z;
    if (z > z1) z1 = z;
  });
  return [x0, z0, x1, z1];
}

export const ringArea = (r) => {
  let s = 0;
  for (let i = 0, j = r.length - 1; i < r.length; j = i, i += 1) s += r[j][0] * r[i][1] - r[i][0] * r[j][1];
  return s / 2;
};

function toPath(rings) {
  const path = new Path2D();
  rings.forEach((r) => {
    r.forEach(([x, z], i) => (i ? path.lineTo(x, z) : path.moveTo(x, z)));
    path.closePath();
  });
  return path;
}

const cache = new Map();
const keep = (port) => {
  cache.set(port.id, port);
  if (cache.size > 6) cache.delete(cache.keys().next().value);
  return port;
};

export async function loadPort(id, signal) {
  if (cache.has(id)) return cache.get(id);
  const res = await fetch(`${import.meta.env.BASE_URL}ports/${id}.bin`, { signal });
  if (!res.ok) throw new Error(`Port data ${res.status}`);
  return keep(unpackPort(id, await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json()));
}

/** Open sea as far as the scene goes. */
function sea({ lat, lon }) {
  const square = (r) => [[-r, -r, 2 * r, 0, 0, 2 * r, -2 * r, 0]];
  return { lat, lon, unit: 1, box: [-3000, -3000, 3000, 3000], water: [square(3200)], far: [square(60000)], shore: [], buildings: [], cover: [], ways: [], farCover: [], farWays: [], cranes: [], tanks: [], piers: [], bridges: [], marks: [], terminals: [], near: '', open: true };
}

/** The surroundings of any spot on earth, drawn from map data on the way in. `lost` says the shore could not be fetched. */
export async function loadPlace(at, signal) {
  if (cache.has(at.id)) return cache.get(at.id);
  const worker = new Worker(new URL('./place.worker.js', import.meta.url), { type: 'module' });
  let timer = 0;
  try {
    const d = await new Promise((resolve, reject) => {
      timer = setTimeout(() => reject(new Error('Map data took too long')), 25000);
      signal.addEventListener('abort', () => reject(new Error('Cancelled')), { once: true });
      worker.onmessage = ({ data }) => (data.error ? reject(new Error(data.error)) : resolve(data));
      worker.onerror = (e) => reject(new Error(e.message || 'Map worker failed'));
      worker.postMessage({ lat: at.lat, lon: at.lon });
    });
    return keep(unpackPort(at.id, d.open ? sea(at) : d));
  } catch (e) {
    if (signal.aborted) throw e;
    console.warn(e);
    return { ...unpackPort(at.id, sea(at)), lost: true };
  } finally {
    clearTimeout(timer);
    worker.terminate();
  }
}

/** Float a ship that reports itself where no water is mapped: a small creek, a dock basin, a boatyard. */
export function flood(port, s) {
  const a = s.B * 1.5 + 9, b = s.L * 0.62 + 10, c = Math.cos(s.rot), n = Math.sin(s.rot);
  const ring = Array.from({ length: 40 }, (_, i) => {
    const t = (i / 40) * Math.PI * 2, p = (v) => Math.sign(v) * Math.sqrt(Math.abs(v)), u = p(Math.cos(t)) * a, w = p(Math.sin(t)) * b;
    return [s.x + u * c + w * n, s.z - u * n + w * c];
  });
  const box = boundsOf(ring), clear = (o) => o[0] > box[2] || o[2] < box[0] || o[1] > box[3] || o[3] < box[1];
  const next = { ...port, water: [...port.water, { path: toPath([ring]), box }], buildings: port.buildings.filter((o) => clear(o.box)) };
  next.isWater = rasterWater(next);
  next.shore = [...port.shore, [...ring, ring[0]]].flatMap((l) => realShore(l, next.isWater));
  next.shorePaths = next.shore.map(trail);
  return next;
}

const trail = (l) => {
  const path = new Path2D();
  l.forEach(([x, z], i) => (i ? path.lineTo(x, z) : path.moveTo(x, z)));
  return { path, box: boundsOf(l) };
};

function unpackPort(id, d) {
  const u = d.unit, cos = Math.cos((d.lat * Math.PI) / 180);
  const line = (f) => unpack(f, u);
  const poly = (rings) => {
    const r = rings.map(line);
    return { path: toPath(r), box: boundsOf(r.flat()) };
  };
  const cover = (list) => list.map(([kind, rings]) => { const q = rings.map((f) => unpack(f, 1)); return { kind, path: toPath(q), box: boundsOf(q.flat()) }; });
  const ways = (list) => list.map(([kind, width, f]) => ({ kind, width, ...trail(unpack(f, 0.5)) }));
  const port = {
    id, lat: d.lat, lon: d.lon, near: d.near || '', open: Boolean(d.open),
    toXZ: (lat, lon) => [(lon - d.lon) * cos * DEG, (d.lat - lat) * DEG],
    toLatLon: (x, z) => [d.lat - z / DEG, d.lon + x / (cos * DEG)],
    box: [d.box[0], -d.box[3], d.box[2], -d.box[1]],
    water: d.water.map(poly),
    far: d.far.map(poly),
    cover: cover(d.cover),
    farCover: cover(d.farCover),
    ways: ways(d.ways),
    farWays: ways(d.farWays),
    shore: d.shore.map(line),
    buildings: d.buildings.map(([h, base, guess, rings]) => {
      const r = rings.map(line);
      // Rings from vector tiles may repeat their first point
      r.forEach((ring) => {
        const a = ring[0], b = ring[ring.length - 1];
        if (ring.length > 3 && Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.3) ring.pop();
      });
      return { h, base, guess, rings: r.filter((ring) => ring.length > 2), box: boundsOf(r[0]), area: Math.abs(ringArea(r[0])) };
    }).filter((b) => b.rings.length),
    piers: d.piers.map(([kind, width, f]) => {
      const pts = line(f), closed = width === 0 && pts.length > 3;
      const area = closed ? Math.abs(ringArea(pts)) : 0;
      return { kind, width: width || 4, pts, closed, area, big: closed && kind !== 2 && area > 500, box: boundsOf(pts), path: closed ? toPath([pts]) : null };
    }),
    cranes: d.cranes.map(([x, y, type, height, ang, size]) => ({ x, z: -y, type, height, ang, size })),
    tanks: d.tanks.map(([x, y, r, h, silo]) => ({ x, z: -y, r, h, silo })),
    marks: d.marks.map(([kind, x, y, h, name]) => ({ kind, x, z: -y, h, name })),
    bridges: d.bridges.map(([name, kind, lanes, layer, f]) => ({ name, kind, lanes, layer, pts: line(f) })),
    // Hanjin closed in 2017, but its name lives on in the map data
    terminals: d.terminals.filter((t) => !/hanjin/i.test(t.name)).map((t) => ({ ...t, x: t.at[0], z: -t.at[1] })),
  };
  port.levels = levelsOf(port);
  port.isWater = rasterWater(port);
  port.shore = port.shore.flatMap((l) => realShore(l, port.isWater));
  port.shorePaths = port.shore.map(trail);
  return port;
}

/** A 3 m grid answering "is this spot water?" for placing cranes and ships. */
function rasterWater(port) {
  const [x0, z0, x1, z1] = port.box, cell = 3;
  const w = Math.ceil((x1 - x0) / cell), h = Math.ceil((z1 - z0) / cell);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  ctx.setTransform(1 / cell, 0, 0, 1 / cell, -x0 / cell, -z0 / cell);
  ctx.fillStyle = '#fff';
  port.water.forEach((p) => ctx.fill(p.path, 'evenodd'));
  ctx.fillStyle = '#000';
  port.piers.forEach((p) => { if (p.big) ctx.fill(p.path); });
  const src = ctx.getImageData(0, 0, w, h).data, bits = new Uint8Array(w * h);
  for (let i = 0; i < bits.length; i += 1) bits[i] = src[i * 4] > 127 ? 1 : 0;
  return (x, z) => {
    const i = Math.floor((x - x0) / cell), j = Math.floor((z - z0) / cell);
    return i >= 0 && j >= 0 && i < w && j < h ? bits[j * w + i] === 1 : null;
  };
}

/** Mapped water is split into adjoining areas; the seams between them have water on both sides and are no shore. */
function realShore(line, isWater) {
  const out = [];
  let run = [];
  const flush = () => { if (run.length > 1) out.push(run); run = []; };
  for (let i = 1; i < line.length; i += 1) {
    const [ax, az] = line[i - 1], [bx, bz] = line[i], len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(len / 40));
    const nx = (-(bz - az) / (len || 1)) * 5, nz = ((bx - ax) / (len || 1)) * 5;
    for (let k = 0; k < n; k += 1) {
      const p = [ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n], q = [ax + ((bx - ax) * (k + 1)) / n, az + ((bz - az) * (k + 1)) / n];
      const mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2;
      if (isWater(mx + nx, mz + nz) && isWater(mx - nx, mz - nz)) { flush(); continue; }
      if (!run.length) run.push(p);
      if (k === n - 1 || isWater(mx, mz) === null) run.push(q);
      else run[run.length > 1 && k > 0 ? run.length - 1 : run.length] = q;
    }
  }
  flush();
  return out;
}

/** Nearest point on any quay line, with the direction that faces the water. */
export function shoreFinder(port) {
  const cells = new Map(), size = 120;
  const put = (k, s) => { const l = cells.get(k); if (l) l.push(s); else cells.set(k, [s]); };
  const lines = [...port.shore, ...port.piers.filter((p) => p.big).map((p) => p.pts)];
  lines.forEach((l) => {
    for (let i = 1; i < l.length; i += 1) {
      const [ax, az] = l[i - 1], [bx, bz] = l[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / size));
      const seen = new Set();
      for (let k = 0; k <= n; k += 1) {
        const key = `${Math.floor((ax + ((bx - ax) * k) / n) / size)},${Math.floor((az + ((bz - az) * k) / n) / size)}`;
        if (!seen.has(key)) { seen.add(key); put(key, [ax, az, bx, bz]); }
      }
    }
  });
  return (x, z) => {
    let best = null, min = 170;
    const cx = Math.floor(x / size), cz = Math.floor(z / size);
    for (let j = -1; j <= 1; j += 1) for (let i = -1; i <= 1; i += 1) {
      (cells.get(`${cx + i},${cz + j}`) || []).forEach(([ax, az, bx, bz]) => {
        const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz);
        if (len < 8) return;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (len * len)));
        const px = ax + dx * t, pz = az + dz * t, d = Math.hypot(x - px, z - pz);
        if (d >= min) return;
        let nx = -dz / len, nz = dx / len;
        const out = port.isWater(px + nx * 14, pz + nz * 14), back = port.isWater(px - nx * 14, pz - nz * 14);
        if (out === back) return;
        if (back) { nx = -nx; nz = -nz; }
        min = d;
        best = { x: px, z: pz, nx, nz, d, onWater: (x - px) * nx + (z - pz) * nz > 0 };
      });
    }
    return best;
  };
}
