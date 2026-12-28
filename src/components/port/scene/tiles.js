// Turns OpenFreeMap vector tiles into a port's packed geometry. Used by scripts/build-ports.mjs for the listed ports
// and by place.worker.js for wherever else a ship is. Plain JavaScript, no DOM.

export const TILEJSON = 'https://tiles.openfreemap.org/planet';
export const UNIT = 0.2; // metres per stored integer

export const tx = (lon, z) => ((lon + 180) / 360) * 2 ** z;
export const ty = (lat, z) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z; };
export const lonOf = (x, z) => (x / 2 ** z) * 360 - 180;
export const latOf = (y, z) => { const n = Math.PI - (2 * Math.PI * y) / 2 ** z; return (180 / Math.PI) * Math.atan(Math.sinh(n)); };

/** Ramer–Douglas–Peucker, tolerance in metres. */
export function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, len = Math.hypot(dx, dy);
    let best = -1, far = tol;
    for (let i = a + 1; i < b; i += 1) {
      const ex = pts[i][0] - ax, ey = pts[i][1] - ay;
      const d = len ? Math.abs(ex * dy - ey * dx) / len : Math.hypot(ex, ey);
      if (d > far) { far = d; best = i; }
    }
    if (best > 0) { keep[best] = 1; stack.push([a, best], [best, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const simplifyRing = (ring, tol) => {
  if (ring.length < 6) return ring;
  // Split at the point farthest from the start so a closed ring has two real ends
  let far = 0, at = 0;
  ring.forEach((p, i) => { const d = Math.hypot(p[0] - ring[0][0], p[1] - ring[0][1]); if (d > far) { far = d; at = i; } });
  return [...simplify(ring.slice(0, at + 1), tol), ...simplify(ring.slice(at), tol).slice(1)];
};
export const pack = (pts, unit = UNIT) => {
  const out = [];
  let px = 0, py = 0;
  pts.forEach(([x, y]) => {
    const ix = Math.round(x / unit), iy = Math.round(y / unit);
    if (out.length && ix === px && iy === py) return;
    out.push(ix - px, iy - py);
    px = ix; py = iy;
  });
  return out;
};
export const area = (r) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]); return s / 2; };
export const mean = (r) => [r.reduce((a, p) => a + p[0], 0) / r.length, r.reduce((a, p) => a + p[1], 0) / r.length];

/** Clip a segment to the tile square; polygons are cut in a margin outside it, so cut edges vanish here. */
function clip([x0, y0], [x1, y1], E) {
  let t0 = 0, t1 = 1;
  const dx = x1 - x0, dy = y1 - y0;
  for (const [p, q] of [[-dx, x0], [dx, E - x0], [-dy, y0], [dy, E - y0]]) {
    if (p === 0) { if (q < 0) return null; } else {
      const r = q / p;
      if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
  }
  return t1 - t0 < 1e-9 ? null : [[x0 + t0 * dx, y0 + t0 * dy], [x0 + t1 * dx, y0 + t1 * dy]];
}

function water(tiles, toXY, tol) {
  const polys = [], shore = [];
  for (const t of tiles) {
    const layer = t.tile.layers.water;
    if (!layer) continue;
    for (let i = 0; i < layer.length; i += 1) {
      const f = layer.feature(i), E = f.extent;
      if (f.type !== 3 || f.properties.brunnel === 'tunnel') continue;
      const place = ([x, y]) => toXY(latOf(t.y + y / E, t.z), lonOf(t.x + x / E, t.z));
      const rings = [];
      for (const raw of f.loadGeometry()) {
        const ring = raw.map((p) => [p.x, p.y]);
        const line = simplifyRing(ring.map(place), tol);
        if (line.length > 2 && Math.abs(area(line)) > (tol > 5 ? 20000 : 60)) rings.push(pack(line));
        let run = [];
        const flush = () => { if (run.length > 1) shore.push(pack(simplify(run, tol))); run = []; };
        for (let k = 0; k < ring.length - 1; k += 1) {
          const c = clip(ring[k], ring[k + 1], E);
          if (!c) { flush(); continue; }
          const [a, b] = c.map(place);
          if (run.length && Math.hypot(run[run.length - 1][0] - a[0], run[run.length - 1][1] - a[1]) > 0.5) flush();
          if (!run.length) run.push(a);
          run.push(b);
        }
        flush();
      }
      if (rings.length) polys.push(rings);
    }
  }
  return { polys, shore };
}

function buildings(tiles, toXY, half) {
  const list = [];
  for (const t of tiles) {
    const layer = t.tile.layers.building;
    if (!layer) continue;
    for (let i = 0; i < layer.length; i += 1) {
      const f = layer.feature(i), E = f.extent, p = f.properties;
      if (f.type !== 3 || p.hide_3d) continue;
      const place = (q) => toXY(latOf(t.y + q.y / E, t.z), lonOf(t.x + q.x / E, t.z));
      let current = null;
      for (const raw of f.loadGeometry()) {
        const ring = simplifyRing(raw.map(place), 0.35);
        if (ring.length < 4) continue;
        const a = area(ring), sign = Math.sign(a);
        if (!current || sign === current.sign) {
          const [cx, cy] = mean(ring);
          if (Math.max(Math.abs(cx), Math.abs(cy)) > half) { current = null; continue; }
          current = { sign, area: Math.abs(a), d: Math.hypot(cx, cy), h: Number(p.render_height) || 5, base: Number(p.render_min_height) || 0, rings: [pack(ring)] };
          list.push(current);
        } else if (Math.abs(a) > 30) current.rings.push(pack(ring));
      }
    }
  }
  // OpenStreetMap leaves many heights out, and the tiles then say 5 m; a big shed is taller than that
  return list
    .filter((b) => b.area > 22 && (b.d < 4600 || b.area > 700 || b.h > 24))
    .map((b) => ({ ...b, guess: b.h === 5, h: b.h === 5 ? (b.area > 4000 ? 12 : b.area > 900 ? 9 : b.area > 250 ? 6.5 : 4.5) : b.h }))
    .sort((a, b) => (b.area + b.h * 40 - b.d * 0.12) - (a.area + a.h * 40 - a.d * 0.12))
    .slice(0, 12000)
    .map((b) => [Math.round(b.h * 10) / 10, Math.round(b.base * 10) / 10, b.guess ? 1 : 0, b.rings]);
}

const COVER = { grass: 0, wood: 1, sand: 2, farmland: 3, wetland: 4, rock: 8 };
const USE = { residential: 5, suburb: 5, neighbourhood: 5, industrial: 6, commercial: 6, retail: 6, railway: 6, military: 6, quarry: 8, pitch: 7, cemetery: 0, playground: 0 };
const ROAD = { motorway: 11, trunk: 10, primary: 9, secondary: 8, tertiary: 7, minor: 6, service: 4, track: 3, path: 2, rail: 3.4, runway: 45, taxiway: 18 };

/** What the ground is (woods, grass, sand, housing, yards) and the roads and rails across it. */
function land(tiles, toXY, { tol, small, roads }) {
  const cover = [], ways = [], bridges = [], piers = [];
  for (const t of tiles) {
    const each = (name, fn) => {
      const layer = t.tile.layers[name];
      for (let i = 0; layer && i < layer.length; i += 1) {
        const f = layer.feature(i), E = f.extent;
        fn(f, f.properties, E, ([x, y]) => toXY(latOf(t.y + y / E, t.z), lonOf(t.x + x / E, t.z)));
      }
    };
    const polygons = (table) => (f, p, _E, place) => {
      const kind = table[p.class];
      if (f.type !== 3 || kind === undefined) return;
      const rings = f.loadGeometry().map((r) => simplifyRing(r.map((q) => place([q.x, q.y])), tol)).filter((r) => r.length > 3 && Math.abs(area(r)) > small);
      if (rings.length) cover.push([kind, Math.round(rings.reduce((s, r) => Math.max(s, Math.abs(area(r))), 0)), rings.map((r) => pack(r, 1))]);
    };
    each('landuse', polygons(USE));
    each('landcover', polygons(COVER));
    const lines = (f, p, E, place) => {
      if (p.brunnel === 'tunnel') return;
      if (p.class === 'pier' && t.z === 14) {
        f.loadGeometry().forEach((r) => {
          const l = simplify(r.map((q) => place([q.x, q.y])), 0.4);
          if (l.length > 1) piers.push([0, f.type === 3 ? 0 : 4, pack(l)]);
        });
        return;
      }
      if (f.type !== 2) return;
      const width = ROAD[p.class] ?? (/_construction$/.test(p.class) ? undefined : ROAD[p.class === 'busway' ? 'minor' : p.class]);
      if (!width || !roads(p.class, p.subclass) || /driveway|parking_aisle|spur|siding|yard/.test(p.service || '') && p.class !== 'rail') return;
      const rail = p.class === 'rail';
      for (const r of f.loadGeometry()) {
        let run = [];
        const flush = () => {
          if (run.length > 1) {
            const l = simplify(run, tol);
            if (p.brunnel === 'bridge' && t.z === 14 && width > 3 && p.class !== 'service') bridges.push(['', rail ? 'rail' : p.class, p.ramp ? 1 : p.class === 'motorway' ? 3 : 2, Number(p.layer) || 1, pack(l), '']);
            else ways.push([rail ? 1 : width > 17 ? 2 : 0, p.ramp ? 5 : width, l]);
          }
          run = [];
        };
        for (let k = 1; k < r.length; k += 1) {
          const c = clip([r[k - 1].x, r[k - 1].y], [r[k].x, r[k].y], E);
          if (!c) { flush(); continue; }
          const [a, b] = c.map(place);
          if (run.length && Math.hypot(run[run.length - 1][0] - a[0], run[run.length - 1][1] - a[1]) > 0.5) flush();
          if (!run.length) run.push(a);
          run.push(b);
        }
        flush();
      }
    };
    each('transportation', lines);
    each('aeroway', lines);
  }
  // Large areas first so a wood inside a district shows on top of it
  cover.sort((a, b) => (a[0] === 5 || a[0] === 6 ? 0 : 1) - (b[0] === 5 || b[0] === 6 ? 0 : 1) || b[1] - a[1]);
    // Chain pieces that were split at junctions back into long lines
  const ends = new Map(), key = (w, [x, y]) => `${w.k}|${w.w}|${Math.round(x)},${Math.round(y)}`, joined = [];
  ways.forEach(([k, w, l]) => {
    const way = { k, w, l };
    for (let at = 0; at < 2; at += 1) {
      const tip = at ? way.l[way.l.length - 1] : way.l[0], id = key(way, tip), o = ends.get(id);
      if (!o || o === way || o.gone) continue;
      const mine = at ? way.l : way.l.slice().reverse(), head = Math.hypot(o.l[0][0] - tip[0], o.l[0][1] - tip[1]) < 1.5, theirs = head ? o.l : o.l.slice().reverse();
      if (Math.hypot(theirs[0][0] - tip[0], theirs[0][1] - tip[1]) > 1.5) continue;
      ends.delete(key(o, o.l[0]));
      ends.delete(key(o, o.l[o.l.length - 1]));
      o.gone = true;
      way.l = [...mine, ...theirs.slice(1)];
    }
    [way.l[0], way.l[way.l.length - 1]].forEach((e) => ends.set(key(way, e), way));
    joined.push(way);
  });
  const len = (l) => l.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
  const long = joined.filter((w) => !w.gone && len(w.l) > (w.w <= 4 ? 45 : 12)).map((w) => [w.k, w.w, pack(simplify(w.l, tol), 0.5)]);
  return { cover: cover.map(([k, , r]) => [k, r]), ways: long, bridges, piers };
}

/** Local metres, x east and y north, from a place's own middle. */
export const frame = (at) => { const cos = Math.cos((at.lat * Math.PI) / 180); return (lat, lon) => [(lon - at.lon) * cos * 111320, (lat - at.lat) * 111320]; };

/** Tile columns and rows covering a square `half` metres either way: [x0, x1, y0, y1]. */
export function tileRange(at, z, half) {
  const a = half / 111320, b = a / Math.cos((at.lat * Math.PI) / 180);
  return [Math.floor(tx(at.lon - b, z)), Math.floor(tx(at.lon + b, z)), Math.floor(ty(at.lat + a, z)), Math.floor(ty(at.lat - a, z))];
}

/** Everything the tiles hold about a place. `tiles` are zoom 14 over `near`, `wide` are zoom 10. */
export function assemble(at, near, tiles, wide, half) {
  const toXY = frame(at), z = 14;
  const close = water(tiles, toXY, 0.4), outer = water(wide, toXY, 14);
  const ground = land(tiles, toXY, { tol: 1.2, small: 160, roads: (c, sub) => c !== 'path' || /^(path|cycleway)$/.test(sub) });
  const around = land(wide, toXY, { tol: 18, small: 60000, roads: (c) => /motorway|trunk/.test(c) });
  const [bx0, by1] = toXY(latOf(near[2], z), lonOf(near[0], z)), [bx1, by0] = toXY(latOf(near[3] + 1, z), lonOf(near[1] + 1, z));
  return {
    lat: at.lat, lon: at.lon, unit: UNIT, box: [bx0, by0, bx1, by1].map(Math.round),
    water: close.polys, shore: close.shore, far: outer.polys, buildings: buildings(tiles, toXY, half),
    cover: ground.cover, ways: ground.ways, farCover: around.cover, farWays: around.ways,
    cranes: [], tanks: [], piers: ground.piers, bridges: ground.bridges, marks: [], terminals: [],
  };
}
