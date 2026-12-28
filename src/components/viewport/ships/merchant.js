import { clamp, lerp } from './kit';
import { makeHull } from './hull';
import { FLEETS, TUG, lakerOf, unitOf } from './fleet';
import { tug } from './working';
import {
  BLACK, BUFF, CREAM, DARK, DECK_GREEN, DECK_GREY, DECK_RED, ORANGE, STEEL, WHITE,
  bitts, bridge, deckCrane, decks, freefall, funnel, lifeboat, mast, mooring, truss, winch,
} from './fittings';

const pick = (k, list) => list[Math.floor(k.rand() * list.length)];
const BOXES = [0x7d2b22, 0x7d2b22, 0x8f3a28, 0x23527e, 0x1c3f66, 0x9aa5a8, 0xb9c1c2, 0x2f6b4d, 0xc46a24, 0xc99a3b, 0xd8d9d3, 0x55616a, 0xa03832, 0x3f7f98];

/** Draws only container faces that can be seen: ends, exposed sides and tops. */
function containerBay(k, { z, y, rows, tiers, len = 12.2 }) {
  const W = 2.44, P = 2.52, h = 2.6;
  const heights = Array.from({ length: rows }, () => Math.max(1, tiers - (k.rand() < 0.14 ? 1 + Math.floor(k.rand() * 2) : 0)));
  if (k.rand() < 0.75) heights.fill(tiers);
  for (let r = 0; r < rows; r += 1) {
    const x = (r - (rows - 1) / 2) * P, a = x - W / 2, b = x + W / 2, f = z - len / 2, e = z + len / 2;
    for (let t = 0; t < heights[r]; t += 1) {
      const hex = pick(k, BOXES), y0 = y + t * h, y1 = y0 + h - 0.05;
      k.quad('box', hex, [a, y0, e], [b, y0, e], [b, y1, e], [a, y1, e]);
      k.quad('box', hex, [b, y0, f], [a, y0, f], [a, y1, f], [b, y1, f]);
      if (t >= (heights[r + 1] ?? 0)) k.quad('box', hex, [b, y0, e], [b, y0, f], [b, y1, f], [b, y1, e]);
      if (t >= (heights[r - 1] ?? 0)) k.quad('box', hex, [a, y0, f], [a, y0, e], [a, y1, e], [a, y1, f]);
      if (t === heights[r] - 1) k.quad('box', hex, [a, y1, e], [b, y1, e], [b, y1, f], [a, y1, f]);
    }
  }
}

// Hull, funnel and funnel band of the big container lines, recognised by ship name
const LINES = [
  [/maersk/i, 0x6fb1c9, 0xd9c9a3, 0x6fb1c9], [/^msc /i, 0x23272b, 0xe0cfa0, 0x23272b], [/^ever /i, 0x1f6b47, 0x1f6b47, WHITE], [/^cma cgm/i, 0x1c3258, 0x1c3258, WHITE],
  [/^one /i, 0xb5236f, 0xb5236f, WHITE], [/^(cosco|oocl|cscl)/i, 0x2a4a72, 0xd8a03a, 0x2a4a72], [/^hmm|^hyundai/i, 0x1d3557, 0x9b2f2a, WHITE], [/^zim/i, 0x3a4148, WHITE, 0x23396b],
  [/express$/i, 0x23272b, 0xd3671f, 0x23396b], [/^ym /i, 0x3b4046, 0xb12e2a, WHITE],
];

export function container(k, { L, B, T, v }) {
  const line = LINES.find(([re]) => re.test(v?.name || ''));
  const topside = line ? line[1] : pick(k, [0x1d3c5c, 0x18395c, 0x1c2226, 0x2f7f97, 0x8c2f26, 0x2b5f49]);
  const D = clamp(4 + L * 0.032, 5, 17), fc = L > 150 ? 3 : 2;
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0.93, D], [0.94, D + fc]], bulwark: [[0.88, 0], [0.96, 1.6]],
    rake: L * 0.035, entry: [0.36, 0.17], nose: [1.05, 1.75], transom: [0.55, 0.94], counter: 3, deckHex: DECK_RED, bootTop: clamp(L * 0.007, 0.6, 2.2),
  });
  const big = L > 290, y0 = D + 1.7, tiers = clamp(Math.round(B / 5.6), 3, 9);
  const houseZ = big ? -L / 2 + L * 0.32 : L / 2 - L * 0.2, houseL = clamp(L * 0.05, 9, 14);
  const stackZ = big ? L / 2 - L * 0.24 : houseZ + houseL / 2 + clamp(L * 0.024, 4, 7);
  const engL = big ? 13 : clamp(L * 0.045, 7, 11);
  const blocked = (z) => Math.abs(z - houseZ) < houseL / 2 + 7.6 || Math.abs(z - stackZ) < engL / 2 + 7.2;
  const pitch = 14.4;
  // Fill bays outward from the house so the gaps around it stay tight
  const zs = [];
  const lo = -L / 2 + L * 0.075 + 6, hi = L / 2 - 8;
  for (let z = houseZ - houseL / 2 - 7.7; z > lo; z -= pitch) if (!blocked(z)) zs.push(z);
  let z = houseZ + houseL / 2 + 7.7;
  while (z < hi) {
    if (blocked(z)) { z = Math.max(z, stackZ + engL / 2 + 7.3); if (z >= hi) break; }
    if (!blocked(z)) zs.push(z);
    z += pitch;
  }
  zs.forEach((bz) => {
    const room = Math.min(hull.half(bz - 6, D), hull.half(bz + 6, D));
    const fwd = clamp((bz + L / 2) / (L * 0.24), 0, 1);
    const rows = Math.max(3, Math.min(Math.floor((B - 0.6) / 2.52), Math.floor((room * 2 - 0.8) / 2.52)));
    const n = Math.max(2, Math.round(lerp(tiers * 0.55, tiers, fwd)) - (k.rand() < 0.3 ? 1 : 0));
    const base = Math.max(y0, hull.deckY(bz - 6) + 0.6);
    k.box('paint', DECK_RED, rows * 2.52 - 1, base - D - 0.05, 12.6, 0, D, bz);
    containerBay(k, { z: bz, y: base, rows, tiers: n });
    // Lashing bridge on the after side of the bay
    const lh = Math.min(n - 1, 3) * 2.6 + 1.2, lz = bz + 7.2, lw = rows * 1.26;
    for (let r = 0; r <= rows; r += k.lite ? rows : 1) k.box('paint', STEEL, 0.22, lh, 0.7, -lw + r * 2.52, base, lz);
    for (let t = 1; t * 2.6 < lh; t += 1) k.box('paint', STEEL, lw * 2, 0.16, 0.9, 0, base + t * 2.6, lz, { bottom: true });
  });
  const n = Math.ceil((tiers * 2.6 + 1.7 + 1.5) / 2.75), w = Math.min(B * 0.6, 26);
  let y = decks(k, { w, l: houseL, y: D, z: houseZ, n, slab: 0.5 });
  y = bridge(k, { w: w * 0.92, l: houseL * 0.7, y, z: houseZ - houseL * 0.1, wing: B * 0.99, wingL: 3.4 });
  mast(k, { y, z: houseZ, h: 9 });
  const casing = big ? D + tiers * 2.6 - 2 : D + n * 2.75 - 4;
  k.box('paint', WHITE, B * 0.4, casing - D, engL, 0, D, stackZ);
  funnel(k, { y: casing, z: stackZ, w: clamp(B * 0.22, 4, 9), l: engL * 0.8, h: clamp(L * 0.035, 6, 12), hex: line ? line[2] : topside, band: line ? line[3] : pick(k, [WHITE, 0xd9b23c, 0x9ec7d6]), pipes: 4 });
  for (const s of [-1, 1]) lifeboat(k, s * (w / 2 + 2.6), D + 6, houseZ, 8);
  mooring(k, hull, { s: clamp(L / 170, 0.7, 1.5) });
  return { hull };
}

function merchantHouse(k, hull, { L, B, D, z, n, w = B * 0.72, l = clamp(L * 0.055, 8, 13), stack, band, wing = B, hex = WHITE, radar }) {
  let y = decks(k, { w, l, y: D, z, n, frontStep: 0, hex });
  y = bridge(k, { w: w * 0.7, l: l * 0.62, y, z: z - l * 0.16, wing, wingL: Math.min(3.4, l * 0.3), hex });
  mast(k, { y, z: z - l * 0.05, h: clamp(L * 0.045, 5.5, 9.5), radar });
  const zf = z + l / 2 + clamp(L * 0.02, 2.6, 5), casing = D + Math.max(1, n - 2) * 2.75;
  k.box('paint', hex, w * 0.5, casing - D, clamp(L * 0.04, 5, 9), 0, D, zf);
  k.panes(0, D + 3.4, zf + clamp(L * 0.04, 5, 9) / 2, w * 0.45, 1, 1.4, 2, 'z', { mat: 'paint', hex: 0x8a9499 });
  funnel(k, { y: casing, z: zf, w: clamp(B * 0.16, 2.2, 6), l: clamp(L * 0.032, 3.6, 7.5), h: clamp(L * 0.036, 5, 9.5), hex: stack, band, pipes: 3 });
  for (const s of [-1, 1]) {
    k.box('paint', 0xe7e9e8, 1, 1, 1.8, s * (w / 2 - 0.8), D + 2.75 * 2, z + l / 2 + 0.6);
    deckCrane(k, { x: s * (w / 2 - 1.4), y: D + 2.75, z: zf + 3, h: 3.2, jib: 7, r: 0.45, dir: 1, up: 0.1 });
  }
  return zf;
}

export function bulker(k, { L, B, T }) {
  const topside = pick(k, [0x20252a, 0x7b2a24, 0x1f3f5e, 0x2a5145, 0x57616a]);
  const D = clamp(2.2 + L * 0.026, 3.4, 9.5);
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0.93, D], [0.937, D + 2.6]], bulwark: [[0.93, 0], [0.955, 1.1]],
    rake: L * 0.022, entry: [0.2, 0.13], nose: [1.55, 2], transom: [0.45, 0.86], counter: 2.5, deckHex: DECK_RED, bootTop: clamp(L * 0.008, 0.7, 2.4),
  });
  const houseL = clamp(L * 0.055, 8, 13), houseZ = L / 2 - L * 0.045 - houseL / 2 - 7;
  const n = L < 160 ? 4 : L < 200 ? 5 : L < 245 ? 7 : 9;
  const lo = -L / 2 + L * 0.085, hi = houseZ - houseL / 2 - 3, pitch = (hi - lo) / n;
  const geared = L < 212, coverHex = pick(k, [0x7a3a2d, 0x8f9a9c, 0x3e6b57, 0x8a4a34]);
  for (let i = 0; i < n; i += 1) {
    const z = lo + pitch * (i + 0.5), len = pitch * (geared ? 0.72 : 0.78);
    const w = Math.min(B * 0.52, hull.half(z - len / 2, D) * 1.35);
    k.box('paint', DECK_RED, w, 1.7, len, 0, D, z);
    k.box('paint', coverHex, w + 0.7, 0.9, len + 0.6, 0, D + 1.7, z, { bottom: true });
    for (let r = 1; r < 8 && !k.lite; r += 1) k.box('paint', coverHex, w + 0.8, 0.22, 0.25, 0, D + 2.6, z - len / 2 + (r * len) / 8, { shade: 1 });
    k.box('paint', DARK, w + 0.8, 0.05, 0.3, 0, D + 2.61, z);
    for (const s of [-1, 1]) for (let r = 0; r < 7 && !k.lite; r += 1) k.box('paint', DECK_RED, 0.7, 1.6, 0.14, s * (w / 2 + 0.3), D, z - len / 2 + (r + 0.5) * len / 7);
    if (geared && i < n - 1) deckCrane(k, { y: D, z: z + pitch / 2, h: 10.5, jib: Math.min(25, pitch * 0.92), hex: BUFF, r: 1.35, dir: i === 0 ? 1 : -1 });
  }
  const stack = pick(k, [0x23292e, 0x1f3f5e, 0x9b3127, 0x2a5145]);
  merchantHouse(k, hull, { L, B, D, z: houseZ, n: L > 230 ? 6 : 5, stack, band: pick(k, [WHITE, 0xd9b23c]), wing: B * 0.98 });
  freefall(k, D, L / 2 - 5.5, 0);
  mooring(k, hull, { s: clamp(L / 180, 0.7, 1.4) });
  return { hull };
}

function tankDeck(k, hull, { L, B, D, lo, hi, hex }) {
  const pipes = L > 150 ? [-2.6, -1.6, -0.6, 0.6, 1.6, 2.6] : [-1.2, -0.4, 0.4, 1.2];
  const mid = (lo + hi) / 2, r = clamp(L * 0.0014, 0.14, 0.38);
  pipes.forEach((x) => k.bar('paint', 0xb7bcbd, [x, D + 1.3, lo], [x, D + 1.3, hi], r, 8));
  const step = L > 150 ? 9 : 6;
  for (let z = lo + 2; z < hi; z += step) {
    k.box('paint', hex, pipes[pipes.length - 1] * 2 + 1.6, 0.3, 0.3, 0, D + 0.75, z);
    k.box('paint', hex, B * 0.94, 0.4, 0.35, 0, D, z, { shade: 1 });
  }
  // Raised catwalk from the house to the forecastle
  k.box('paint', STEEL, 1.4, 0.12, hi - lo, 4.4 * clamp(B / 32, 0.6, 1.2), D + 2.3, mid, { bottom: true });
  const cx = 4.4 * clamp(B / 32, 0.6, 1.2);
  for (const o of [-0.7, 0.7]) k.rail([[cx + o, D + 2.42, lo], [cx + o, D + 2.42, hi]], 1.05);
  for (let z = lo; z < hi; z += 10) k.box('paint', STEEL, 1.2, 2.3, 0.2, cx, D, z);
  // Cargo manifold amidships, with hose cranes on either side
  for (let i = 0; i < 6; i += 1) {
    const z = mid - 5 + i * 2;
    k.bar('paint', 0xb7bcbd, [-B * 0.43, D + 1.7, z], [B * 0.43, D + 1.7, z], r * 1.1, 8);
    for (const s of [-1, 1]) k.cyl('paint', i % 2 ? 0xa03126 : 0x2d5d86, r * 1.9, r * 1.9, 0.35, s * B * 0.43, D + 1.7, z, { rz: -s * Math.PI / 2, seg: 10 });
  }
  for (const s of [-1, 1]) {
    k.box('paint', 0x4c5357, B * 0.07, 0.5, 13, s * B * 0.43, D + 0.4, mid);
    deckCrane(k, { x: s * B * 0.2, y: D, z: mid + 9, h: clamp(L * 0.04, 5, 9), jib: clamp(L * 0.09, 9, 18), r: clamp(L * 0.0042, 0.5, 0.95), dir: -1, up: 0.06 });
    // Tank hatches, vents and cleaning ports
    const tanks = L > 150 ? 6 : 5;
    for (let i = 0; i < tanks; i += 1) {
      const z = lerp(lo, hi, (i + 0.5) / tanks);
      if (Math.abs(z - mid) < 9) continue;
      const w = hull.half(z, D);
      k.cyl('paint', hex, 0.8, 0.8, 1, s * w * 0.55, D, z, { seg: 12 });
      k.cyl('paint', 0xc9cdcd, 0.18, 0.18, 2.6, s * w * 0.42, D, z + 3, { seg: 6 });
      k.cyl('paint', 0xc9cdcd, 0.34, 0.34, 0.4, s * w * 0.42, D + 2.6, z + 3, { seg: 8 });
      k.cyl('paint', hex, 0.4, 0.4, 0.7, s * w * 0.75, D, z - 3, { seg: 8 });
    }
  }
}

export function tanker(k, { L, B, T }) {
  const topside = pick(k, [0x1d2226, 0x7a2a22, 0x20394f, 0x2b3a34]);
  const deckHex = pick(k, [DECK_RED, DECK_RED, DECK_GREEN]);
  const D = clamp(1.8 + L * 0.023, 2.6, 9);
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0.935, D], [0.942, D + 2.4]], bulwark: [[0.94, 0], [0.96, 1.1]],
    rake: L * 0.02, entry: [0.19, 0.13], nose: [1.6, 2], transom: [0.45, 0.85], counter: 2.4, deckHex, bootTop: clamp(L * 0.007, 0.5, 2),
  });
  const houseL = clamp(L * 0.055, 7, 13), houseZ = L / 2 - L * 0.045 - houseL / 2 - clamp(L * 0.035, 3.5, 8);
  tankDeck(k, hull, { L, B, D, lo: -L / 2 + L * 0.085, hi: houseZ - houseL / 2 - 0.5, hex: deckHex });
  merchantHouse(k, hull, { L, B, D, z: houseZ, n: L > 220 ? 6 : L > 140 ? 5 : 3, stack: pick(k, [0x23292e, 0x1f4b77, 0x9b3127, 0xd8dcdc]), band: pick(k, [WHITE, 0xd98b2b, 0x2d6ca0]), wing: B * 0.98 });
  if (L > 90) freefall(k, D, L / 2 - 5.5, 0);
  mooring(k, hull, { s: clamp(L / 190, 0.6, 1.4) });
  return { hull };
}

export function gasCarrier(k, { L, B, T }) {
  const topside = pick(k, [0x1f4468, 0x23292e, 0x8d3a2c]);
  const D = clamp(4 + L * 0.03, 5, 13), deckHex = 0x7b3a2c;
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0.93, D], [0.94, D + 2.4]], bulwark: [[0.94, 0], [0.96, 1.1]],
    rake: L * 0.025, entry: [0.26, 0.15], nose: [1.3, 1.9], transom: [0.45, 0.86], counter: 2.6, deckHex, bootTop: clamp(L * 0.007, 0.6, 2),
  });
  const houseL = clamp(L * 0.055, 7, 14), houseZ = L / 2 - L * 0.05 - houseL / 2 - clamp(L * 0.035, 3.5, 8);
  const lo = -L / 2 + L * 0.1, hi = houseZ - houseL / 2 - 2;
  if (L > 180) {
    const n = 4, pitch = (hi - lo) / n, R = Math.min(B * 0.42, pitch * 0.47);
    for (let i = 0; i < n; i += 1) {
      const z = lo + pitch * (i + 0.5);
      k.cyl('paint', WHITE, R * 1.03, R * 1.03, 3.2, 0, D, z, { seg: 48 });
      k.ball('gloss', 0xeceeec, R, 0, D + 3.1, z, { seg: 48, half: true, sy: 0.92 });
      k.cyl('paint', WHITE, 1.6, 1.6, 2.6, 0, D + 3 + R * 0.9, z, { seg: 12 });
      if (i) k.box('paint', STEEL, 0.4, D + R * 0.9 - 2, 0.4, 0, D, z - pitch / 2);
    }
    k.box('paint', 0xc9cdcd, 2.4, 0.9, hi - lo - 6, 0, D + 3.1 + R * 0.92 + 1.2, (lo + hi) / 2, { bottom: true });
    for (const s of [-0.9, 0.9]) k.rail([[s, D + 5.2 + R * 0.92, lo + 4], [s, D + 5.2 + R * 0.92, hi - 4]], 1.05);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i += 1) k.bar('paint', 0xc4c8c8, [s * B * 0.45, D + 1.6, -4 + i * 2.6], [0, D + 1.6, -4 + i * 2.6], 0.3, 8);
  } else {
    const n = 2, len = (hi - lo) / n - 3, R = B * 0.3;
    for (let i = 0; i < n; i += 1) {
      const z = lo + ((hi - lo) / n) * (i + 0.5), y = D + R * 0.72;
      k.sheet('gloss', 0xeceeec, (u, v) => {
        const a = -u * Math.PI * 2, e = clamp(Math.abs(v - 0.5) * 2, 0, 1), c = e > 0.82 ? Math.sqrt(Math.max(0, 1 - ((e - 0.82) / 0.18) ** 2)) : 1;
        return [Math.cos(a) * R * c, y + Math.sin(a) * R * c, z + (v - 0.5) * len];
      }, 28, 28, { flip: true });
      for (const o of [-0.3, 0.3]) k.box('paint', deckHex, R * 1.9, R * 0.5, 0.6, 0, D, z + o * len);
      k.box('paint', WHITE, 2.2, 1.6, 3, 0, y + R - 0.2, z);
    }
    for (const s of [-0.5, 0.2, 0.9]) k.bar('paint', 0xb7bcbd, [s, D + R * 1.75 + 1.2, lo], [s, D + R * 1.75 + 1.2, hi], 0.16, 6);
  }
  merchantHouse(k, hull, { L, B, D, z: houseZ, n: L > 180 ? 8 : 4, stack: 0xe8eae9, band: topside, wing: B * 0.98 });
  mooring(k, hull, { s: clamp(L / 190, 0.6, 1.3) });
  return { hull };
}

export function carCarrier(k, { L, B, T }) {
  const topside = pick(k, [0x24507a, 0x2b6a52, 0x8a2f28, 0x394650, 0xc9cdcc]);
  const D = clamp(L * 0.055, 7, 12), top = clamp(L * 0.13, 16, 28);
  const hull = makeHull(k, {
    L, B, T, topside, deck: D, bulwark: 0, rake: L * 0.045, entry: [0.34, 0.15], nose: [1.05, 1.8], transom: [0.6, 0.98], counter: 2, deckHex: DECK_GREEN, bootTop: 1.4,
  });
  const cream = pick(k, [WHITE, CREAM, WHITE]);
  // Slab-sided car decks rise straight from the hull and round in over the bow
  const zf = -L / 2 + L * 0.035, za = L / 2 - 0.6;
  const wall = (z, h) => {
    const u = clamp((z - (zf + (h - D) * 0.25)) / (L * 0.12), 0, 1);
    return (hull.half(za - 1, D) + (B / 2 - hull.half(za - 1, D)) * clamp((za - z) / (L * 0.1), 0, 1)) * (1 - (1 - u) ** 2) ** 0.5;
  };
  const zAt = (u, h) => lerp(za, zf + (h - D) * 0.25, u);
  const us = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return 1 - (1 - t) ** 1.7; });
  for (const s of [-1, 1]) {
    k.sheet('hull', cream, (u, v) => {
      const h = lerp(D - 0.05, top, v), z = zAt(u, h);
      return [s * wall(z, h), h, z];
    }, us, 5, { flip: s < 0, uv: (q) => [q[2], q[1]] });
    for (let i = 0; i < 16; i += 1) for (const h of [top - 3.4, top - 7]) k.box('paint', 0x59646a, 0.12, 0.9, 2.2, s * (B / 2 + 0.02), h, lerp(za - L * 0.12, zf + L * 0.2, i / 15));
  }
  k.quad('hull', cream, [-wall(za, D), D, za], [wall(za, D), D, za], [wall(za, top), top, za], [-wall(za, top), top, za]);
  k.sheet('deck', DECK_GREEN, (u, v) => { const z = zAt(u, top); return [lerp(-1, 1, v) * wall(z, top), top, z]; }, us, [0, 0.5, 1], { flip: true, uv: (q) => [q[0], q[2]] });
  for (const s of [-1, 1]) k.rail(Array.from({ length: 24 }, (_, i) => { const z = lerp(za, zf + L * 0.06, i / 23); return [s * (wall(z, top) - 0.2), top, z]; }));
  // Stern quarter ramp, folded up
  k.box('paint', 0x5d686e, 9, top - D - 1, 0.7, B * 0.18, D - 2, za + 0.4, { tw: 0.8 });
  for (let i = 0; i < 7; i += 1) k.box('paint', 0x7b868b, 8.6 - i * 0.24, 0.3, 0.4, B * 0.18, D + i * (top - D - 3) / 7, za + 0.85);
  const zb = zf + L * 0.13;
  let y = decks(k, { w: B * 0.7, l: L * 0.09, y: top, z: zb + 4, n: 1 });
  y = bridge(k, { w: B * 0.62, l: 8, y, z: zb, wing: B, wingL: 3.2 });
  mast(k, { y, z: zb + 2, h: 7 });
  for (const s of [-1, 1]) lifeboat(k, s * B * 0.42, top + 0.6, zb + 16, 8);
  funnel(k, { x: -B * 0.25, y: top, z: L * 0.3, w: 5, l: 9, h: 8, hex: topside, band: WHITE });
  for (let i = 0; i < 9; i += 1) for (const s of [-1, 1]) k.cyl('paint', WHITE, 0.9, 0.9, 1.8, s * B * 0.32, top, lerp(-L * 0.18, L * 0.42, i / 8) + s, { seg: 10 });
  mooring(k, hull, { foremast: false, rails: false, s: 0.9 });
  return { hull, nameH: [D * 0.5, D * 0.86] };
}

export function coaster(k, { L, B, T, dredger = false }) {
  const topside = pick(k, [0x21466b, 0x23282c, 0x7a2b24, 0x2c5b49, 0x4d5a63]);
  const D = clamp(1.2 + L * 0.02, 1.8, 4.5);
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0, D + 1.6], [0.16, D + 1.6], [0.17, D], [0.86, D], [0.875, D + 2.4], [1, D + 3]], bulwark: [[0.16, 0.9], [0.5, 0.9], [0.9, 1]],
    rake: L * 0.035, entry: [0.24, 0.17], nose: [1.35, 1.8], transom: [0.5, 0.9], counter: 1.4, deckHex: dredger ? DECK_RED : DECK_GREEN, bootTop: 0.6,
  });
  const lo = -L / 2 + L * 0.15, hi = L / 2 - L * 0.23, w = B * 0.76;
  if (dredger) {
    const wall = 2.6;
    for (const s of [-1, 1]) k.box('paint', 0xb98a3a, 0.5, wall, hi - lo, s * w / 2, D, (lo + hi) / 2);
    for (const z of [lo, hi]) k.box('paint', 0xb98a3a, w, wall, 0.5, 0, D, z);
    k.box('paint', 0x8b7550, w - 0.6, 0.5, hi - lo - 0.6, 0, D + 1, (lo + hi) / 2);
    for (let i = 1; i < 6; i += 1) k.box('paint', 0xb98a3a, w, 0.5, 0.6, 0, D + wall - 0.4, lerp(lo, hi, i / 6), { bottom: true });
    truss(k, 0xb98a3a, [0, D + wall, lo], [0, D + wall, hi], 2, 1.6);
    const x = B / 2 + 0.5, p0 = lerp(lo, hi, 0.34); // The suction pipe stops short of the name
    k.bar('paint', 0x9a2f25, [x, D + 1.8, hi], [x, D + 1.4, p0], 0.5, 10);
    k.box('paint', DARK, 2, 1.2, 3, x, D + 0.6, p0 - 1);
    for (const t of [0.06, 0.5, 0.95]) {
      const z = lerp(p0, hi, t);
      k.bar('paint', BUFF, [B / 2 - 1.6, D, z], [B / 2 - 0.6, D + 5.2, z], 0.24);
      k.bar('paint', BUFF, [B / 2 - 0.6, D + 5.2, z], [x, D + 5.2, z], 0.2);
      k.bar('paint', DARK, [x, D + 5.2, z], [x, D + 1.8, z], 0.05, 3);
    }
  } else {
    const cover = pick(k, [0x9aa39f, 0x3e6b57, 0x54707f]);
    k.box('paint', 0x8c9694, w, 2, hi - lo, 0, D, (lo + hi) / 2);
    const n = Math.round((hi - lo) / 6.2);
    for (let i = 0; i < n; i += 1) {
      const z = lerp(lo, hi, (i + 0.5) / n);
      k.box('paint', cover, w + 0.5, 0.65, (hi - lo) / n - 0.16, 0, D + 2, z, { bottom: true });
    }
    for (const s of [-1, 1]) for (let i = 0; i < n * 2 && !k.lite; i += 1) k.box('paint', 0x7d8786, 0.35, 1.9, 0.16, s * (w / 2 + 0.16), D, lerp(lo, hi, (i + 0.5) / (n * 2)));
    truss(k, BUFF, [-B * 0.36, D + 2.7, hi - 3], [B * 0.36, D + 2.7, hi - 3], 1.4, 1.2);
  }
  const y0 = D + 1.6, l = L * 0.1, z = L / 2 - L * 0.155, n = L > 100 ? 3 : 2;
  let y = decks(k, { w: B * 0.72, l, y: y0, z, n, h: 2.6, pitch: 2.1, slab: 0.35 });
  y = bridge(k, { w: B * 0.56, l: l * 0.62, y, z: z - l * 0.14, wing: B * 0.9, wingL: 2.2 });
  mast(k, { y, z, h: 5, w: 0.65, radar: 2.4 });
  k.box('paint', WHITE, B * 0.34, 4.4, l * 0.5, 0, y0, z + l * 0.72);
  funnel(k, { y: y0 + 4.4, z: z + l * 0.72, w: clamp(B * 0.17, 1.6, 3), l: l * 0.42, h: 4, hex: topside, band: pick(k, [WHITE, 0xd9b23c]), pipes: 2 });
  lifeboat(k, B * 0.4, y0 + 1.6, z + l * 0.9, 5.4);
  mooring(k, hull, { s: 0.6, anchorH: D + 1.6 });
  return { hull };
}

export function riverBarge(k, { L, B, T, tank = false }) {
  const topside = pick(k, [0x24405c, 0x1f2427, 0x6f2a25, 0x2a4d44, 0x31556d]);
  const D = 1.25;
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0, D + 0.5], [0.12, D + 0.35], [0.2, D], [0.9, D], [1, D + 1.3]], bulwark: [[0.93, 0], [0.965, 0.9]],
    rake: L * 0.018, entry: [0.1, 0.07], nose: [1.9, 2.2], transom: [0.75, 0.86], counter: 0.6, run: 0.12, deckHex: tank ? 0x5c6a70 : 0x4c5a55, bootTop: 0.3, stripe: { hex: WHITE, h: 0.16, drop: 0.16 },
  });
  const lo = -L / 2 + L * 0.09, hi = L / 2 - Math.max(17, L * 0.18), w = B - 2.2, mid = (lo + hi) / 2;
  if (tank) {
    k.box('paint', 0x8d989c, w * 0.94, 0.9, hi - lo, 0, D, mid);
    for (const x of [-1, -0.4, 0.4, 1]) k.bar('metal', 0xc8cdcf, [x, D + 1.35, lo + 1], [x, D + 1.35, hi], 0.12, 6);
    for (const s of [-1, 1]) for (let i = 0; i < 8; i += 1) {
      k.cyl('paint', 0xb9c2c5, 0.45, 0.45, 0.8, s * w * 0.3, D + 0.9, lerp(lo + 4, hi - 4, i / 7), { seg: 10 });
      k.cyl('paint', 0xd2d7d8, 0.1, 0.1, 1.8, s * w * 0.18, D + 0.9, lerp(lo + 6, hi - 6, i / 7), { seg: 6 });
    }
    for (const x of [-B * 0.4, B * 0.4]) k.bar('metal', 0xc8cdcf, [x, D + 1.4, mid + 2], [0, D + 1.4, mid + 2], 0.13, 6);
    deckCrane(k, { x: 0, y: D + 0.9, z: mid + 6, h: 2.4, jib: 7, r: 0.35, dir: -1 });
  } else {
    // Sliding aluminium hatch covers with their typical shallow crown
    for (const s of [-1, 1]) k.box('paint', topside, 0.2, 1.25, hi - lo, s * w / 2, D, mid);
    for (const z of [lo, hi]) k.box('paint', topside, w, 1.25, 0.2, 0, D, z);
    const n = Math.round((hi - lo) / 6);
    for (let i = 0; i < n; i += 1) {
      const a = lerp(lo, hi, i / n) + 0.05, b = lerp(lo, hi, (i + 1) / n) - 0.05, lift = i % 2 ? 0.12 : 0;
      k.sheet('paint', i % 2 ? 0xb6bec1 : 0xa9b2b6, (u, v) => [lerp(-1, 1, v) * (w / 2 + 0.12), D + 1.2 + lift + Math.cos((v - 0.5) * 2.6) * 0.62, lerp(b, a, u)], 1, 8, { flip: true });
      for (const [z, f] of [[a, false], [b, true]]) k.sheet('paint', 0x8d979b, (u, v) => [lerp(-1, 1, u) * (w / 2 + 0.12), D + 1.2 + v * (lift + Math.cos((u - 0.5) * 2.6) * 0.62), z], 8, 1, { flip: !f });
    }
  }
  const y0 = D + 0.4, hl = Math.min(12, L * 0.13), z = L / 2 - hl / 2 - 3.2;
  k.box('paint', WHITE, B * 0.78, 1.9, hl, 0, y0, z);
  for (const s of [-1, 1]) k.panes(s * B * 0.39, y0 + 0.8, z, hl, 1.3, 0.75, 2.1, s < 0 ? '-x' : 'x');
  k.panes(0, y0 + 0.8, z + hl / 2, B * 0.76, 1.2, 0.75, 2, 'z');
  k.box('paint', 0x9da7ab, B * 0.84, 0.14, hl + 0.6, 0, y0 + 1.9, z, { bottom: true });
  const roof = bridge(k, { w: B * 0.42, l: 3.6, y: y0 + 1.9, z: z - hl / 2 + 0.4, h: 2.5, sill: 0.85 });
  k.radar(0, roof, z - hl / 2 - 0.4, 2.2);
  k.bar('paint', WHITE, [0, roof, z - hl / 2 + 1], [0, roof + 3, z - hl / 2 + 1], 0.06);
  // The skipper's car, carried on the roof as most of these ships do
  if (L > 60) {
    const c = pick(k, [0x9b2f2a, 0x31506e, 0xc3c8ca, 0x2b2f32]), y = y0 + 2.04, cz = z + hl * 0.24;
    k.box('gloss', c, 1.8, 0.55, 4.3, -1, y + 0.3, cz, { shade: 1 });
    k.box('glass', 0xffffff, 1.6, 0.5, 2.3, -1, y + 0.85, cz + 0.1, { tw: 0.82, td: 0.7, shade: 1 });
    k.box('gloss', c, 1.3, 0.06, 1.5, -1, y + 1.33, cz + 0.1);
    for (const dx of [-0.85, 0.85]) for (const dz of [-1.35, 1.35]) k.cyl('paint', BLACK, 0.32, 0.32, 0.2, -1 + dx + 0.1, y + 0.32, cz + dz, { rz: Math.PI / 2, seg: 12 });
    deckCrane(k, { x: B * 0.3, y, z: cz + 1, h: 1.6, jib: 6, r: 0.22, dir: -1 });
  }
  for (const s of [-1, 1]) {
    k.cyl('paint', DARK, 0.22, 0.2, 1.7, s * B * 0.26, y0 + 1.9, L / 2 - 2.6, { seg: 8 });
    k.stack(s * B * 0.26, y0 + 3.7, L / 2 - 2.6, 0.22);
    bitts(k, s * B * 0.42, hull.deckY(lo), lo - 1.5, 0.5);
  }
  winch(k, 0, hull.deckY(-L / 2 + 5), -L / 2 + 5, 0.55);
  k.bar('paint', WHITE, [0, hull.deckY(-L / 2 + 3), -L / 2 + 3], [0, 6, -L / 2 + 3], 0.08);
  return { hull, nameZ: 0.11, nameH: [0.38, 1.12] };
}

/** Lake freighter hull: almost a box, bluff at both ends, with the fleet's forecastle and paint. */
function lakerHull(k, { L, B, T, D, c }) {
  // "step" is a raised forecastle with its own bulkhead, "swept" one long curve of sheer
  const len = clamp(L * 0.125, 18, 32) / L, up = clamp(L * 0.0125, 2, 3.6);
  const deck = c.fc === 'step' ? [[0, D], [1 - len, D], [1 - len * 0.86, D + up], [1, D + up + 0.7]] : c.fc === 'swept' ? [[0, D], [1 - len * 1.25, D], [1 - len * 0.45, D + up * 0.75], [1, D + up]] : [[0, D], [0.92, D], [1, D + 1.6]];
  const hull = makeHull(k, {
    L, B, T, topside: c.topside, deckHex: 0x74342a, deck, bulwark: [[0.95, 0], [0.97, 1.1]],
    rake: L * 0.008, entry: [0.1, 0.075], nose: [1.7, 1.95], transom: [0.6, 0.85], counter: 1.5, run: 0.14, bootTop: 0.9, bottom: 0x6e2a23,
  });
  const top = (s) => hull.topAt(s), stops = 26;
  // Forward end in another colour
  if (c.bow) hull.paint(c.bow, (u, v) => { const s = lerp(1 - len * 0.98, 1, u); return [s, lerp(0.95, top(s) + 0.02, v)]; }, stops, 8);
  if (c.slash) {
    // Great Lakes Fleet: a black slash then a broad grey one, raked back from the stem
    const [dark, grey] = c.slash;
    const band = (hex, a, b) => hull.paint(hex, (u, v) => { const z = lerp(a, b, u), h = lerp(0.95, top(Math.min(1, z)), v); return [Math.min(0.998, z + (h * 0.5) / L), h]; }, 14, 8);
    band(grey, 1 - 38 / L, 1 - 18 / L);
    band(dark, 1 - 18 / L, 1 - 12.5 / L);
  }
  if (c.sheer) {
    // White strake: deep round the forecastle, narrow round the stern
    const lo = 1 - len * (c.fc === 'swept' ? 1.2 : 0.98);
    hull.paint(c.sheer, (u, v) => { const s = lerp(lo, 1, u), h = top(s); return [s, lerp(Math.max(D - 0.5, h - lerp(0.5, up * 0.8 + 0.6, Math.min(1, u * 2.4))), h + 0.02, v)]; }, stops, 3);
    hull.paint(c.sheer, (u, v) => { const s = lerp(0, 0.1, u); return [s, lerp(D - 0.8, D + 0.02, v)]; }, 12, 2);
  }
  return hull;
}

function lakerHatches(k, { lo, hi, w, D, hex }) {
  const n = Math.round((hi - lo) / 7.3);
  for (let i = 0; i < n; i += 1) {
    const z = lerp(lo, hi, (i + 0.5) / n);
    k.box('paint', 0x5c2c25, w, 0.65, 3.5, 0, D, z);
    k.box('paint', hex, w + 0.3, 0.22, 3.8, 0, D + 0.65, z, { bottom: true });
    if (!k.lite) for (let j = 1; j < 9; j += 1) k.box('paint', hex, 0.12, 0.1, 3.8, lerp(-w / 2, w / 2, j / 9), D + 0.87, z);
  }
  // Travelling hatch crane straddling the covers
  const z = lerp(lo, hi, 0.16);
  for (const s of [-1, 1]) for (const o of [-1.6, 1.6]) k.box('paint', BUFF, 0.4, 3.6, 0.4, s * (w / 2 + 1), D, z + o);
  for (const o of [-1.6, 1.6]) k.box('paint', BUFF, w + 2.6, 0.6, 0.5, 0, D + 3.4, z + o, { bottom: true });
  k.box('paint', BUFF, 1.8, 1.4, 2.6, -w * 0.2, D + 3.9, z);
}

function lakerLivery(k, v) {
  const known = lakerOf(v);
  if (known?.fleet) return FLEETS[known.fleet];
  // A laker whose owner isn't known gets a common, unmarked scheme
  if (/canada/i.test(v?.flag || '')) return pick(k, [
    { topside: 0x7e2a24, stack: 0x23282b, bands: [], fc: 'step', sheer: WHITE }, { topside: 0x23282b, stack: 0x23282b, bands: [], fc: 'step', sheer: WHITE },
  ]);
  return pick(k, [
    { topside: 0x6f2b24, stack: 0x22262a, bands: [], fc: 'step' }, { topside: 0x24292d, stack: 0x24292d, bands: [], fc: 'swept', sheer: WHITE },
  ]);
}

/** Funnel with a fleet's own bands, stacked from the foot up. */
function lakerFunnel(k, c, o) {
  funnel(k, { ...o, hex: c.stack, band: null });
  const rake = o.rake ?? 0.12, taper = 0.86, sq = o.square ?? 0.55;
  [...c.bands, ...(c.cap ? [[c.cap, 0.87, BLACK]] : [])].forEach(([v0, v1, hex]) => k.sheet('paint', hex, (u, v) => {
    const t = lerp(v0, v1, v), a = -u * Math.PI * 2, n = lerp(1, taper, t), f = (q) => Math.sign(q) * Math.abs(q) ** sq;
    return [(o.x || 0) + f(Math.cos(a)) * (o.w / 2 * n + 0.04), o.y + t * o.h, o.z + f(Math.sin(a)) * (o.l / 2 * n + 0.04) + t * o.h * rake];
  }, k.lite ? 12 : 32, 1));
}

/** Unloading boom on its hinge, lying forward along the deck or, at `swing` radians, out over the quay. */
function unloader(k, { D, z, len, w, hex, swing = 0 }) {
  const by = D + 4.2, out = Boolean(swing), lift = out ? len * 0.13 : 0;
  k.box('paint', WHITE, 5, 8.6, 5, 0, D, z, { tw: 0.6, td: 0.7 });
  k.at(0, 0, z, () => {
    truss(k, hex, [0, by + 0.6, 0], [0, by + lift, -len], w, w * 0.86, 0.16);
    k.quad('paint', 0x343a3d, [-0.9, by + 1.3, 0], [0.9, by + 1.3, 0], [0.9, by + lift + 1.3, -len], [-0.9, by + lift + 1.3, -len]);
    k.quad('paint', 0x343a3d, [-0.9, by + 1.2, 0], [-0.9, by + lift + 1.2, -len], [0.9, by + lift + 1.2, -len], [0.9, by + 1.2, 0]);
    k.box('paint', hex, w + 0.6, 2, 2.6, 0, by + lift - 0.2, -len, { bottom: true });
    for (const s of [-1, 1]) k.bar('paint', DARK, [s * 1.2, D + 8.6, 0], [s * 1.2, by + lift * 0.62 + 2.8, -len * 0.62], 0.05, 3);
  }, -swing);
  if (out) return;
  for (const s of [-1, 1]) k.box('paint', STEEL, 0.6, by - D, 0.6, s * 1.7, D, z - len * 0.86);
  k.box('paint', STEEL, 4.4, 0.5, 0.8, 0, by - 0.5, z - len * 0.86, { bottom: true });
}

export function laker(k, { L, B, T, v, swing = 0, gear = true }) {
  const c = lakerLivery(k, v), D = clamp(3 + L * 0.0165, 5, 8.2), big = L > 280;
  const hull = lakerHull(k, { L, B, T, D, c });
  const hl = clamp(L * 0.06, 13, 19), z = L / 2 - L * 0.03 - hl / 2 - 9, hi = z - hl / 2 - (gear ? 10 : 4), lo = -L / 2 + clamp(L * 0.14, 22, 40);
  lakerHatches(k, { lo, hi, w: B * 0.62, D, hex: 0x8a3b2e });
  if (gear) unloader(k, { D, z: z - hl / 2 - 3, len: Math.min(78, L * 0.28), w: 3, hex: c.boom ?? 0xd9dcda, swing });
  // The thousand-footers carry a house nearly the full width of the ship, with bridge wings to match
  let y = decks(k, { w: B * 0.84, l: hl, y: D, z, n: big ? 3 : 2, h: 2.9 });
  y = decks(k, { w: B * (big ? 0.76 : 0.62), l: hl * 0.72, y, z: z - hl * 0.1, n: 2, h: 2.8 });
  y = bridge(k, { w: B * (big ? 0.62 : 0.4), l: 6.4, y, z: z - hl * 0.2, wing: B * 0.98, wingL: 2.8 });
  mast(k, { y, z: z - hl * 0.1, h: 7 });
  const zf = z + hl / 2 + 2.4;
  k.box('paint', WHITE, B * (big ? 0.72 : 0.5), 7, 8, 0, D, zf);
  if (c.twin === 'wide' && big) for (const s of [-1, 1]) lakerFunnel(k, c, { x: s * B * 0.31, y: D + 7, z: zf, w: 3.6, l: 4.4, h: 14, square: 0.4, rake: 0, pipes: 2 });
  else if (c.twin === 'pair' && big) for (const s of [-1, 1]) lakerFunnel(k, c, { x: s * 3.1, y: D + 7, z: zf, w: 4.2, l: 6, h: 13, rake: 0.14, pipes: 2 });
  else lakerFunnel(k, c, { y: D + 7, z: zf, w: 4.6, l: 6.6, h: 9.5 });
  for (const s of [-1, 1]) lifeboat(k, s * B * 0.38, D + 6.4, z + hl * 0.24, 7);
  // Light foremast on the forecastle
  const zm = -L / 2 + L * 0.045;
  k.cyl('paint', c.sheer ? WHITE : 0x3a3f43, 0.9, 0.5, 11, 0, hull.deckY(zm), zm, { seg: 10 });
  k.box('paint', WHITE, 4.6, 0.2, 0.4, 0, hull.deckY(zm) + 8.4, zm, { bottom: true });
  k.radar(0, hull.deckY(zm) + 11, zm, 2.6);
  if (c.text) for (const s of [-1, 1]) k.names.push({ text: c.text, x: s * (hull.half(0, D * 0.55) + 0.12), y: D * 0.44, z: L * 0.02, h: D * 0.24, side: s, light: true });
  mooring(k, hull, { s: 0.9, foremast: false });
  return { hull, nameZ: 0.075, nameH: c.fc && L > 150 ? [D * 0.62, D * 0.94] : undefined };
}
export const lakerBulk = (k, o) => laker(k, { ...o, gear: false });

export function lakerClassic(k, { L, B, T, v, swing = 0 }) {
  const c = lakerLivery(k, v), D = clamp(3 + L * 0.0165, 4.6, 7.6);
  const hull = lakerHull(k, { L, B, T, D, c: { ...c, fc: 'step' } });
  // Pilothouse right forward on its own deckhouse, engines and galley aft: the traditional profile
  const zf = -L / 2 + L * 0.066, y0 = hull.deckY(zf);
  let y = decks(k, { w: B * 0.7, l: 11, y: y0, z: zf + 2, n: 1, h: 2.7 });
  y = decks(k, { w: B * 0.56, l: 8, y, z: zf + 1.2, n: 1, h: 2.7 });
  y = bridge(k, { w: B * 0.38, l: 5.4, y, z: zf + 0.4, wing: B * 0.6, wingL: 2 });
  mast(k, { y, z: zf + 1.4, h: 7.5, domes: false, w: 0.8 });
  const hl = 15, z = L / 2 - L * 0.04 - hl / 2 - 2, lo = zf + clamp(L * 0.085, 13, 20), hi = z - hl / 2 - 7;
  lakerHatches(k, { lo, hi, w: B * 0.62, D, hex: 0x8a3b2e });
  if (c.gear !== false) unloader(k, { D, z: z - hl / 2 - 4, len: Math.min(76, L * 0.33), w: 2.8, hex: c.boom ?? 0xd9dcda, swing });
  y = decks(k, { w: B * 0.78, l: hl, y: D, z, n: 2, h: 2.7 });
  lakerFunnel(k, c, { y, z: z + 1, w: 4.4, l: 6, h: 9.5, square: 0.95, rake: 0.1 });
  for (const s of [-1, 1]) lifeboat(k, s * B * 0.34, y + 0.4, z + 4, 6.4, WHITE);
  mooring(k, hull, { s: 0.85, foremast: false });
  return { hull, nameZ: 0.06, nameH: [D * 0.66, D * 0.98] };
}

/** An articulated tug and barge: the tug's bow pinned into a notch in the stern of a ship-sized barge. */
export function tugBarge(k, { L, B, T, v, swing = 0 }) {
  const u = unitOf(v), c = FLEETS[u.fleet], tl = Math.min(TUG, L * 0.27), lap = tl * 0.24, bl = L - tl + lap, zb = -(L - bl) / 2, zt = (L - tl) / 2;
  const D = clamp(2.6 + bl * 0.019, 4.2, 7.4), ore = u.cargo === 'ore';
  const barge = k.at(0, 0, zb, () => {
    const h = lakerHull(k, { L: bl, B, T, D, c: { ...c, fc: c.fc && 'step' } });
    const lo = -bl / 2 + bl * 0.15, end = bl / 2 - 3;
    if (ore) {
      lakerHatches(k, { lo, hi: end - 14, w: B * 0.62, D, hex: 0x8a3b2e });
      unloader(k, { D, z: end - 7, len: Math.min(70, bl * 0.34), w: 2.7, hex: c.boom, swing });
      for (const s of [-1, 1]) k.box('paint', WHITE, B * 0.2, 2.8, 8, s * B * 0.34, D, end - 6);
    } else {
      // Cement in closed holds: a clear deck with pipework, a filter house and a discharge arm
      k.box('paint', 0xb9bdb9, B * 0.72, 0.5, end - 12 - lo, 0, D, (lo + end - 12) / 2);
      for (const x of [-0.2, 0.2]) k.cyl('paint', 0xdfe3e2, 0.55, 0.55, end - 16 - lo, x * B, D + 1.5, lo, { rx: Math.PI / 2, seg: 10 });
      const n = Math.round((end - lo) / 12);
      for (let i = 0; i < n; i += 1) for (const s of [-1, 1]) k.cyl('paint', 0xa9aeac, 0.8, 0.8, 0.8, s * B * 0.3, D + 0.5, lerp(lo + 3, end - 16, i / (n - 1)), { seg: 12 });
      k.box('paint', WHITE, B * 0.5, 6.4, 9, 0, D, bl * 0.06);
      k.box('paint', 0xdfe3e2, B * 0.3, 3, 6, 0, D + 6.4, bl * 0.06);
      k.bar('paint', BUFF, [0, D + 9, bl * 0.06 - 4], [0, D + 7, bl * 0.06 - 30], 0.5, 6);
    }
    const zm = -bl / 2 + bl * 0.05;
    k.bar('paint', WHITE, [0, h.deckY(zm), zm], [0, h.deckY(zm) + 8, zm], 0.22, 6);
    if (u.barge) for (const s of [-1, 1]) k.names.push({ text: u.barge.toUpperCase(), x: s * (h.half(-bl * 0.3, D * 0.6) + 0.14), y: D * 0.5, z: -bl * 0.3, h: D * 0.27, side: s, light: !c.darkText });
    mooring(k, h, { s: 0.8, foremast: false });
    return h;
  });
  const t = k.at(0, 0, zt, () => tug(k, { L: tl, B: Math.min(B * 0.66, tl / 2.6), T: T * 0.8, tower: Math.max(2, D * 0.9), c: { hull: c.topside, house: WHITE, stack: c.stack } })).hull;
  if (k.eye) k.eye[2] += zt;
  // Lines that hold her in the notch: two a side, from the tug's quarters up over the barge's stern rail to the bitts there
  const ze = zb + bl / 2, yr = barge.topY(bl / 2);
  for (const s of [-1, 1]) [[0.36, 0.84], [0.16, 0.74]].forEach(([from, to]) => {
    const z = tl * from, y = t.topY(z), x = t.half(z, y), xb = barge.half(barge.zStern(yr), yr) * to;
    bitts(k, s * (x - 0.8), t.deckY(z), zt + z, 0.6);
    k.rope([[s * (x - 0.8), t.deckY(z) + 0.4, zt + z], [s * (x + 0.05), y + 0.1, zt + z], [s * xb, yr + 0.1, ze + 0.1]], { sag: 0.25 });
    k.rope([[s * xb, yr + 0.1, ze + 0.1], [s * barge.half(bl / 2 - 3.2, yr) * 0.86, yr + 0.4, ze - 3.2]]);
  });
  const aft = (z) => z > zt - tl / 2 + lap;
  const hull = {
    ...t, L, B, T,
    half: (z, h) => (aft(z) ? t.half(z - zt, h) : barge.half(z - zb, h)),
    topY: (z) => (aft(z) ? t.topY(z - zt) : barge.topY(z - zb)),
    deckY: (z) => (aft(z) ? t.deckY(z - zt) : barge.deckY(z - zb)),
    zBow: (h) => barge.zBow(h) + zb, zStern: (h) => t.zStern(h) + zt,
  };
  const top = t.topY(tl * 0.2);
  return { hull, nameZ: (zt + tl * 0.04 + L / 2) / L, nameH: [top * 0.42, top * 0.8], tug: true, flagS: 0.6 };
}
