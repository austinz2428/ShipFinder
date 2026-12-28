// Fetches and packs the surroundings of one spot, off the main thread so the page stays quick.
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import { TILEJSON, area, assemble, frame, latOf, lonOf, tileRange } from './tiles';

const HALF = 3400; // half width of the detailed square, metres
const WIDE = 32000;

async function get(url, as) {
  for (let i = 0; ; i += 1) {
    try {
      const res = await fetch(url);
      if (res.status === 404 || res.status === 204) return null;
      if (!res.ok) throw new Error(`Map data ${res.status}`);
      return await res[as]();
    } catch (e) {
      if (i > 1) throw e;
      await new Promise((r) => { setTimeout(r, 600 * (i + 1)); });
    }
  }
}

async function fetchTiles(template, z, [x0, x1, y0, y1]) {
  const jobs = [], out = [], n = 2 ** z;
  for (let y = Math.max(0, y0); y <= Math.min(n - 1, y1); y += 1) for (let x = x0; x <= x1; x += 1) jobs.push([x, y]);
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (jobs.length) {
      const [x, y] = jobs.shift();
      const buf = await get(template.replace('{z}', z).replace('{x}', ((x % n) + n) % n).replace('{y}', y), 'arrayBuffer');
      out.push({ x, y, z, tile: buf?.byteLength ? new VectorTile(new PbfReader(new Uint8Array(buf))) : { layers: {} } });
    }
  }));
  return out;
}

const nameOf = (p) => p['name:en'] || p.name_en || p['name:latin'] || p.name || '';
const PULL = { city: 14000, town: 6000, village: 2500 };

/** The town a passer-by would name: a big one counts from further off than a village. */
function townBy(tiles, toXY) {
  let best = '', low = 1.6;
  tiles.forEach((t) => {
    const layer = t.tile.layers.place;
    for (let i = 0; layer && i < layer.length; i += 1) {
      const f = layer.feature(i), name = nameOf(f.properties), pull = PULL[f.properties.class];
      if (!pull || !name) continue;
      const q = f.loadGeometry()[0][0], d = Math.hypot(...toXY(latOf(t.y + q.y / f.extent, t.z), lonOf(t.x + q.x / f.extent, t.z))) / pull;
      if (d < low) { low = d; best = name; }
    }
  });
  return best;
}

/** Is there anything but sea in the wide view? Whole-tile water covers its tile edge to edge. */
const allSea = (tiles) => tiles.every((t) => {
  const layer = t.tile.layers.water;
  for (let i = 0; layer && i < layer.length; i += 1) {
    const f = layer.feature(i), rings = f.type === 3 ? f.loadGeometry() : [];
    if (rings.length === 1 && Math.abs(area(rings[0].map((p) => [p.x, p.y]))) >= f.extent ** 2 * 0.999) return true;
  }
  return false;
});

self.onmessage = async ({ data: at }) => {
  try {
    const template = (await get(TILEJSON, 'json')).tiles[0];
    const wide = await fetchTiles(template, 10, tileRange(at, 10, WIDE));
    if (allSea(wide)) { self.postMessage({ open: true }); return; }
    const near = tileRange(at, 14, HALF), tiles = await fetchTiles(template, 14, near);
    self.postMessage({ ...assemble(at, near, tiles, wide, HALF), near: townBy([...wide, ...tiles], frame(at)) });
  } catch (e) {
    self.postMessage({ error: e.message });
  }
};
