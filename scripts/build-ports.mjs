// Collects each port's real geometry into public/ports/<id>.json so the 3D view needs no slow public API at runtime.
//   node scripts/build-ports.mjs [id ...]
// Water and building footprints: OpenFreeMap vector tiles. Cranes, tanks, piers, bridges and terminals: Overpass.
// Both are OpenStreetMap data (ODbL); the app credits it on screen.
import https from 'node:https';
import zlib from 'node:zlib';
import dns from 'node:dns';
import fs from 'node:fs';
import path from 'node:path';
import { VectorTile } from '@mapbox/vector-tile';
import * as PbfModule from 'pbf';
import { PORTS } from '../src/data/ports.js';
import { TILEJSON, area, assemble, frame, mean, pack, simplify, tileRange } from '../src/components/port/scene/tiles.js';

const Pbf = PbfModule.default || PbfModule.PbfReader || PbfModule.Pbf;
const OUT = path.resolve('public/ports');
const AGENT = 'port-geometry-builder';
const HALF = 4200; // half width of the detailed square, metres
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Node 16 only tries a host's first address; skip any that does not answer
const dead = new Set();
const lookup = (host, opts, done) => dns.lookup(host, { all: true, family: 4 }, (err, list) => {
  if (err) return done(err);
  const a = list.find((x) => !dead.has(x.address)) || list[0];
  return opts.all ? done(null, [a]) : done(null, a.address, a.family);
});

function request(url, { body, timeout = 90000 } = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, {
      method: body ? 'POST' : 'GET', timeout, lookup,
      headers: { 'User-Agent': AGENT, 'Accept-Encoding': 'gzip', ...(body ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}) },
    }, (res) => {
      const parts = [];
      res.on('data', (d) => parts.push(d));
      res.on('end', () => {
        let buf = Buffer.concat(parts);
        if (res.headers['content-encoding'] === 'gzip' && buf.length) buf = zlib.gunzipSync(buf);
        if (res.statusCode >= 400) reject(new Error(`${res.statusCode} ${url}`));
        else resolve(buf);
      });
      res.on('error', reject);
    });
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', (e) => { if (e.address) dead.add(e.address); reject(e); });
    req.on('socket', (sock) => {
      const slow = setTimeout(() => { if (sock.connecting) sock.destroy(Object.assign(new Error('no answer'), { address: sock._host && sock.remoteAddress })); }, 8000);
      sock.once('connect', () => clearTimeout(slow));
      sock.once('close', () => clearTimeout(slow));
      sock.once('lookup', (_e, address) => { sock.once('close', () => { if (sock.connecting || !sock.bytesRead) dead.add(address); }); });
    });
    req.end(body);
  });
}
async function retry(fn, tries = 5, pause = 4000) {
  for (let i = 0; ; i += 1) {
    try { return await fn(i); } catch (e) {
      if (i >= tries - 1) throw e;
      console.log(new Date().toTimeString().slice(0, 8), '  again:', String(e.message).slice(0, 120));
      await wait(pause * (i + 1));
    }
  }
}

let template = null;
async function vectorTiles(z, x0, x1, y0, y1) {
  template = template || JSON.parse(await retry(() => request(TILEJSON))).tiles[0];
  const jobs = [];
  for (let y = y0; y <= y1; y += 1) for (let x = x0; x <= x1; x += 1) jobs.push([x, y]);
  const out = [];
  while (jobs.length) {
    out.push(...await Promise.all(jobs.splice(0, 6).map(async ([x, y]) => {
      const buf = await retry(() => request(template.replace('{z}', z).replace('{x}', x).replace('{y}', y)));
      return { x, y, z, tile: buf.length ? new VectorTile(new Pbf(buf)) : { layers: {} } };
    })));
  }
  return out;
}

const num = (s) => { const n = parseFloat(String(s ?? '').replace(',', '.')); return Number.isFinite(n) ? n : null; };
const ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.openstreetmap.fr/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];

/** One polite request covers several ports; results are sorted back to the port they are near. */
async function askOsm(ports) {
  const each = (f) => ports.map((port) => {
    const dLat = HALF / 111320, dLon = dLat / Math.cos((port.lat * Math.PI) / 180);
    return f(`(${[port.lat - dLat, port.lon - dLon, port.lat + dLat, port.lon + dLon].map((n) => n.toFixed(5)).join(',')})`);
  }).join('');
  const query = `[out:json][timeout:90];(${each((b) => `
    nwr["man_made"~"^(crane|storage_tank|silo|gasometer|chimney|pier|breakwater|jetty|groyne|quay|lighthouse|water_tower)$"]${b};
    node["generator:source"="wind"]${b};
    way["bridge"]["bridge"!="no"]["highway"~"^(motorway|trunk|primary|secondary|tertiary|motorway_link|trunk_link|primary_link)$"]${b};
    way["bridge"]["bridge"!="no"]["railway"~"^(rail|light_rail|subway)$"]${b};
    nwr["name"]["landuse"~"^(industrial|port|harbour)$"]${b};
    nwr["name"]["industrial"~"port|terminal|container|shipyard|intermodal|oil"]${b};
    nwr["name"]["harbour"]${b};nwr["name"]["amenity"~"^(ferry_terminal|cruise_terminal)$"]${b};
    nwr["name"]["seamark:type"~"^(harbour|berth)$"]${b};`)});out geom;`;
  return retry(async (i) => {
    const data = JSON.parse(await request(ENDPOINTS[i % ENDPOINTS.length], { body: new URLSearchParams({ data: query }).toString(), timeout: 100000 }));
    if (data.remark && /error|timed out/i.test(data.remark)) throw new Error(data.remark);
    return data.elements;
  }, 6, 20000);
}

function features(elements, toXY) {
  const out = { cranes: [], tanks: [], piers: [], bridges: [], marks: [], terminals: [] };
  for (const el of elements) {
    const t = el.tags || {}, mm = t.man_made;
    const outer = el.type === 'relation' ? el.members?.filter((m) => m.role !== 'inner' && m.geometry).flatMap((m) => [m.geometry]) || [] : el.geometry ? [el.geometry] : [];
    const lines = outer.map((g) => g.filter(Boolean).map((p) => toXY(p.lat, p.lon)));
    const flat = el.type === 'node' ? [toXY(el.lat, el.lon)] : lines.flat();
    if (!flat.length) continue;
    const [cx, cy] = mean(flat), line = lines[0];
    if (Math.max(Math.abs(cx), Math.abs(cy)) > HALF + 300) continue;
    const at = [Math.round(cx), Math.round(cy)];
    const closed = line?.length > 3 && Math.hypot(line[0][0] - line[line.length - 1][0], line[0][1] - line[line.length - 1][1]) < 0.5;
    if (mm === 'crane') {
      // A mapped outline also says which way the crane stands
      let ang = null, size = null;
      if (line?.length > 1) {
        let best = 0;
        for (let i = 1; i < line.length; i += 1) {
          const dx = line[i][0] - line[i - 1][0], dy = line[i][1] - line[i - 1][1], d = Math.hypot(dx, dy);
          if (d > best) { best = d; ang = Math.atan2(dy, dx); }
        }
        size = Math.round(best);
      }
      out.cranes.push([...at, t['crane:type'] || '', num(t.height), ang === null ? null : Math.round(ang * 100) / 100, size]);
    } else if (mm === 'storage_tank' || mm === 'silo' || mm === 'gasometer') {
      const r = closed ? Math.sqrt(Math.abs(area(line)) / Math.PI) : (num(t.diameter) || 8) / 2;
      if (r > 1.2) out.tanks.push([...at, Math.round(r * 10) / 10, num(t.height) || 0, mm === 'silo' ? 1 : 0]);
    } else if (['pier', 'breakwater', 'jetty', 'groyne', 'quay'].includes(mm)) {
      for (const l of lines) {
        const c = l.length > 3 && Math.hypot(l[0][0] - l[l.length - 1][0], l[0][1] - l[l.length - 1][1]) < 0.5;
        if (l.length > 1) out.piers.push([mm === 'breakwater' || mm === 'groyne' ? 1 : t.floating === 'yes' ? 2 : 0, c && t.area !== 'no' ? 0 : num(t.width) || (mm === 'breakwater' ? 9 : 4), pack(simplify(l, 0.3))]);
      }
    } else if (['chimney', 'lighthouse', 'water_tower'].includes(mm)) out.marks.push([mm, ...at, num(t.height) || 0, t.name || '']);
    else if (t['generator:source'] === 'wind') out.marks.push(['turbine', ...at, num(t.height) || num(t['height:hub']) || 0, '']);
    else if (t.bridge && line?.length > 1 && (t.highway || t.railway)) {
      out.bridges.push([t['bridge:name'] || t.name || '', t.railway ? 'rail' : t.highway, num(t.lanes) || 0, num(t.layer) || 1, pack(simplify(line, 0.5)), t['bridge:structure'] || '']);
    } else if (t.name) {
      const span = Math.max(...flat.map((p) => Math.hypot(p[0] - cx, p[1] - cy)), 60);
      out.terminals.push({ name: t['name:en'] || t.name, at, span: Math.round(span), op: t.operator || '', kind: t.amenity || t['seamark:type'] || t.industrial || t.landuse || '' });
    }
  }
  // Keep the places a ship would call at: no scrapyards, business parks or yacht marinas
  const rank = (t) => {
    const named = /\b(terminal|pier|berth|dock|docks|wharf|quay|port|haven|kai|kade|muelle|terminals)\b/i.test(t.name);
    if (/wreck|recycl|refinery|warehouse/.test(t.kind) || /marina|yacht|sailing|boat ramp|landing|club/i.test(t.name)) return 0;
    if (/port|container|terminal|shipyard|intermodal/.test(t.kind)) return named ? 4 : 3;
    return named ? 2 : 0;
  };
  const kept = [];
  out.terminals.map((t) => ({ ...t, rank: rank(t) })).filter((t) => t.rank).sort((a, b) => b.rank - a.rank || b.span - a.span).forEach((t) => {
    if (kept.length < 14 && !kept.some((k) => k.name === t.name || Math.hypot(k.at[0] - t.at[0], k.at[1] - t.at[1]) < 90)) kept.push(t);
  });
  out.terminals = kept.map(({ rank: _r, ...t }) => t);
  return out;
}

const kept = (d) => Object.fromEntries(['cranes', 'tanks', 'piers', 'bridges', 'marks', 'terminals'].map((k) => [k, d[k]]));
const file = (port) => path.join(OUT, `${port.id}.bin`);
const load = (port) => (fs.existsSync(file(port)) ? JSON.parse(zlib.gunzipSync(fs.readFileSync(file(port)))) : null);
function save(port, data) {
  const text = zlib.gzipSync(JSON.stringify(data), { level: 9 }); // gzipped JSON, unpacked by the browser
  fs.writeFileSync(file(port), text);
  console.log(port.id.padEnd(16), `${(text.length / 1024).toFixed(0)} KB`,
    Object.entries(data).filter(([, v]) => Array.isArray(v)).map(([k, v]) => `${k} ${v.length}`).join(', '));
}

/** Everything the vector tiles hold. Finer OpenStreetMap detail already collected is carried over. */
async function build(port) {
  const old = load(port), same = old && old.lat === port.lat && old.lon === port.lon;
  const near = tileRange(port, 14, HALF);
  const [tiles, wide] = await Promise.all([vectorTiles(14, ...near), vectorTiles(10, ...tileRange(port, 10, 24000))]);
  const osm = same && (old.osm || old.osm === undefined);
  save(port, { id: port.id, osm: osm ? 1 : 0, ...assemble(port, near, tiles, wide, HALF), ...(osm ? kept(old) : {}) });
}

fs.mkdirSync(OUT, { recursive: true });
const args = process.argv.slice(2), osmOnly = args[0] === 'osm', want = osmOnly ? args.slice(1) : args;
const list = PORTS.filter((p) => !want.length || want.includes(p.id));
if (osmOnly) {
  const todo = list.filter((p) => load(p)?.osm === 0);
  for (let i = 0; i < todo.length; i += 5) {
    const group = todo.slice(i, i + 5);
    try {
      const elements = await askOsm(group);
      group.forEach((port) => {
        const old = load(port), extra = features(elements, frame(port));
        save(port, { ...old, ...extra, piers: extra.piers.length ? extra.piers : old.piers, osm: 1 });
      });
    } catch (e) { console.log(group.map((p) => p.id).join(' '), 'FAILED', e.message); }
    await wait(20000);
  }
} else {
  for (const port of list) {
    try { await build(port); } catch (e) { console.log(port.id.padEnd(16), 'FAILED', e.stack); }
  }
}
