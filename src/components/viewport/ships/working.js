import { clamp, lerp } from './kit';
import { makeHull } from './hull';
import { BLACK, BUFF, CREAM, DARK, DECK_GREEN, DECK_GREY, DECK_RED, ORANGE, STEEL, WHITE, bitts, bridge, deckCrane, decks, funnel, lifeboat, mast, mooring, rib, truss, tyres, winch } from './fittings';

const pick = (k, list) => list[Math.floor(k.rand() * list.length)];

export function tug(k, { L, B, T, tower = 0, c: given }) {
  const c = given || pick(k, [
    { hull: 0x1d2327, house: 0xb0352a, stack: 0x1d2327 }, { hull: 0x1c4166, house: WHITE, stack: 0xd39a35 }, { hull: 0x1d2327, house: CREAM, stack: 0x9e2f27 }, { hull: 0x7e2a24, house: WHITE, stack: 0x7e2a24 }, { hull: 0x23563f, house: WHITE, stack: 0xd39a35 },
  ]);
  const s = L / 30, D = clamp(0.9 + L * 0.026, 1.1, 2.2);
  const hull = makeHull(k, {
    L, B, T, topside: c.hull, deck: [[0, D], [0.45, D], [1, D + L * 0.055]], bulwark: [[0, 0.75 * s], [0.5, 0.85 * s], [1, 1.05 * s]], rake: L * 0.045, entry: [0.32, 0.24], nose: [1.6, 2.1],
    transom: [0.7, 0.82], counter: 0.8, run: 0.32, deckHex: 0x7a3a2e, bootTop: 0.4, trim: { hex: BLACK, w: 0.3 }, tumble: -0.02,
  });
  // Heavy rubber fendering all round, doubled at the bow
  for (const [drop, r] of [[0.32 * s, 0.3 * s], [1.1 * s, 0.2 * s]]) for (const sd of [-1, 1]) {
    k.sheet('paint', 0x15171a, (u, v) => {
      const z = lerp(L / 2 - 0.1, -L / 2, u), h = hull.topY(z) - drop, a = v * Math.PI * 2, zz = Math.max(z, hull.zBow(h));
      return [sd * (hull.half(zz, h) + 0.04 + Math.cos(a) * r), h + Math.sin(a) * r, zz + (z <= hull.zBow(h) + 0.6 ? -0.05 : 0)];
    }, k.lite ? 14 : 34, 7, { flip: sd > 0 });
  }
  const yb = hull.topY(-L / 2);
  k.sheet('paint', 0x15171a, (u, v) => { const a = lerp(-1.25, 1.25, u), b = v * Math.PI * 2, R = B * 0.24 + Math.cos(b) * 0.42 * s; return [Math.sin(a) * R * 1.5, yb - 0.6 * s + Math.sin(b) * 0.7 * s, -L / 2 + B * 0.23 - Math.cos(a) * R]; }, 18, 9);
  for (const sd of [-1, 1]) tyres(k, hull, sd, [0.3, 0.18, 0.06, -0.06, -0.18].map((t) => t * L), D - 0.1, 0.6 * s);
  const zh = -L * 0.09, y0 = hull.deckY(zh), w = B * 0.6, l = L * 0.36;
  k.box('paint', c.house, w, 2.6 * s, l, 0, y0 - 0.2, zh);
  for (const sd of [-1, 1]) {
    k.panes(sd * w / 2, y0 + 1.1 * s, zh, l * 0.86, 0.62 * s, 0.62 * s, 1.7 * s, sd < 0 ? '-x' : 'x');
    k.pane(sd * w / 2, y0, zh + l * 0.42, 0.75 * s, 1.85 * s, sd < 0 ? '-x' : 'x', { mat: 'paint', hex: 0x5a4636 });
  }
  k.panes(0, y0 + 1.1 * s, zh - l / 2, w, 0.62 * s, 0.62 * s, 1.5 * s, '-z');
  let y = y0 - 0.2 + 2.6 * s;
  k.box('paint', c.house, w + 0.9, 0.16, l + 0.9, 0, y - 0.16, zh, { bottom: true });
  k.railBox(w + 0.8, l + 0.8, 0, y, zh, 1);
  k.box('paint', c.house, w * 0.7, 1.7 * s, l * 0.52, 0, y, zh - l * 0.1);
  y += 1.7 * s;
  if (tower) {
    // Barge-pushing tugs stand their wheelhouse on a tower, to see over the load
    y = decks(k, { w: w * 0.5, l: l * 0.36, y, z: zh - l * 0.1, n: Math.max(1, Math.round(tower / 2.6)), h: 2.6, slab: 0.15, rails: false, hex: c.house });
    k.box('paint', c.house, w * 0.72, 0.2, l * 0.5, 0, y - 0.1, zh - l * 0.1, { bottom: true });
  }
  const roof = bridge(k, { w: w * 0.68, l: l * 0.46, y, z: zh - l * 0.1, h: 2.6 * s, sill: 0.7 * s, mullion: 1.15 * s, hex: c.house, roofHex: WHITE });
  k.box('paint', WHITE, 0.4 * s, 4.6 * s, 0.5 * s, 0, roof, zh, { tw: 0.5, td: 0.5 });
  k.box('paint', WHITE, 2.6 * s, 0.1, 0.2, 0, roof + 2.9 * s, zh, { bottom: true });
  k.radar(0, roof + 1.5 * s, zh - 0.8 * s, 1.9 * s);
  for (let i = 0; i < 4; i += 1) k.lamp(0xfff3d0, 0, roof + (2.4 + i * 0.6) * s, zh - 0.3 * s, 0.1 * s);
  for (const sd of [-1, 1]) {
    // Fire monitor, twin uptakes
    k.cyl('paint', 0xc4362a, 0.16 * s, 0.16 * s, 0.7 * s, sd * w * 0.26, roof, zh - l * 0.26, { seg: 8 });
    k.bar('paint', 0xc4362a, [sd * w * 0.26, roof + 0.8 * s, zh - l * 0.24], [sd * w * 0.28, roof + 1.3 * s, zh - l * 0.4], 0.11 * s, 8);
    const zs = zh + l * 0.32;
    funnel(k, { x: sd * w * 0.34, y: y0 + 2.4 * s, z: zs, w: 1.15 * s, l: 1.9 * s, h: 3.3 * s, hex: c.stack, band: c.stack === BLACK ? BUFF : WHITE, pipes: 1, square: 0.7 });
    k.rail(hull.edge(sd, L * 0.12, -L * 0.3, { inset: 0.35, lift: -0.02, steps: 8 }), 0.35);
  }
  // Towing gear: bow winch, H-bitt and aft winch
  const zw = -L * 0.35, yw = hull.deckY(zw);
  winch(k, 0, yw, zw, 1.05 * s, 0x3f5a4b);
  k.cyl('paint', 0xc9c1a8, 0.75 * s, 0.75 * s, 1.5 * s, 0.75 * s, yw + 1 * s, zw, { rz: Math.PI / 2, seg: 14 });
  for (const sd of [-1, 1]) k.box('paint', DARK, 0.4 * s, 1.8 * s, 0.5 * s, sd * 0.8 * s, hull.deckY(-L * 0.43), -L * 0.43);
  k.box('paint', DARK, 2.4 * s, 0.4 * s, 0.4 * s, 0, hull.deckY(-L * 0.43) + 1.2 * s, -L * 0.43, { bottom: true });
  winch(k, 0, D, L * 0.2, 1.1 * s, 0x3f5a4b);
  k.box('paint', DARK, 0.6 * s, 1.5 * s, 0.6 * s, 0, D, L * 0.3);
  k.cyl('paint', DARK, 0.12 * s, 0.12 * s, 2.2 * s, 1.1 * s, D + 1.35 * s, L * 0.3, { rz: Math.PI / 2, seg: 8 });
  for (const sd of [-1, 1]) bitts(k, sd * B * 0.34, D, L * 0.38, 0.6 * s);
  const zb = hull.zBow(hull.topY(-L / 2)), zt = hull.zStern(hull.topY(L / 2));
  const tow = {
    bow: { bitt: [0, hull.deckY(-L * 0.43) + 1.6 * s, -L * 0.43], rail: [0, hull.topY(-L / 2) + 0.12, zb - 0.1] },
    stern: { bitt: [0, D + 1.35 * s, L * 0.3], rail: [0, hull.topY(L / 2) + 0.12, zt + 0.1] },
  };
  return { hull, tow, nameH: [D * 0.9 + 0.5 * s, D * 0.9 + 1.25 * s], nameZ: 0.17 };
}

export function supply(k, { L, B, T }) {
  const topside = pick(k, [0xc2461f, 0x1c4166, 0x9e2f27, 0x26614f]), D = clamp(1.4 + L * 0.018, 2, 3.4), fc = 5;
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0, D], [0.6, D], [0.63, D + fc], [1, D + fc + 1.4]], bulwark: [[0.57, 0.9], [0.63, 0.2], [0.8, 1.1]], rake: L * 0.045, entry: [0.32, 0.22], nose: [1.25, 1.8], transom: [0.85, 0.95],
    counter: 1, run: 0.12, deckHex: DECK_GREEN, bootTop: 0.6, stripe: { hex: WHITE, h: 0.35, drop: 0.35 },
  });
  const lo = -L * 0.09, hi = L / 2 - 1.5;
  k.box('teak', 0xc6b49c, B * 0.78, 0.12, hi - lo, 0, D, (lo + hi) / 2);
  for (const s of [-1, 1]) k.box('paint', topside, 0.7, 2.6, hi - lo - 4, s * B * 0.42, D, (lo + hi) / 2 - 2);
  if (!k.lite) for (let i = 0; i < 9; i += 1) {
    const z = lerp(lo + 5, hi - 8, k.rand()), x = (k.rand() - 0.5) * B * 0.5;
    if (k.rand() < 0.6) k.box('box', pick(k, [0x2b5f8a, 0xb6432c, 0xd9a23b, 0x9aa5a8]), 2.4, 2.5, 5.8, x, D + 0.12, z, { ry: k.rand() < 0.5 ? 0 : Math.PI / 2 });
    else k.cyl('paint', pick(k, [WHITE, 0xd9a23b]), 1.1, 1.1, 2.6, x, D + 0.12, z, { seg: 16 });
  }
  const z = -L * 0.235, y0 = D + fc;
  let y = decks(k, { w: B * 0.86, l: L * 0.2, y: y0, z, n: 2, slab: 0.4, frontStep: 1.6 });
  y = bridge(k, { w: B * 0.68, l: L * 0.11, y, z: z + L * 0.02, wing: B * 0.86, wingL: 2.4, h: 3 });
  mast(k, { y, z: z + 1, h: 7 });
  for (const s of [-1, 1]) {
    funnel(k, { x: s * B * 0.36, y: y0, z: z + L * 0.125, w: 1.9, l: 3.2, h: 6.5, hex: topside, band: WHITE, pipes: 2 });
    lifeboat(k, s * B * 0.44, y0 + 2.9, z + L * 0.02, 5.6);
  }
  deckCrane(k, { x: B * 0.38, y: D, z: 1, h: 5, jib: 12, r: 0.55, dir: 1, hex: BUFF });
  mooring(k, hull, { s: 0.6, foremast: false, rails: false });
  return { hull };
}

export function trawler(k, { L, B, T }) {
  const c = pick(k, [[0x1c4f7c, WHITE], [0x23563f, WHITE], [0xa23327, WHITE], [0x1b2a38, CREAM], [0xdfe2df, 0x2a6a90]]);
  const s = L / 30, D = clamp(0.9 + L * 0.03, 1.2, 4);
  const hull = makeHull(k, {
    L, B, T, topside: c[0], deck: [[0, D], [0.55, D], [0.63, D + 1.7 * s], [1, D + 3.1 * s]], bulwark: [[0, 0.8 * s], [0.5, 0.9 * s], [0.66, 0.7 * s], [1, 1 * s]], rake: L * 0.09, entry: [0.36, 0.28], nose: [1.15, 1.6],
    transom: [0.7, 0.88], counter: 0.7, deckHex: 0x5d6f66, bootTop: 0.4, stripe: { hex: c[1], h: 0.18 * s, drop: 0.35 * s }, trim: { hex: c[1], w: 0.24 },
  });
  const z = -L * 0.17, y0 = D + 1.7 * s, w = B * 0.7, l = L * 0.24;
  k.box('paint', WHITE, w, 2.4 * s, l, 0, y0 - 0.1, z);
  for (const sd of [-1, 1]) k.panes(sd * w / 2, y0 + 1 * s, z, l, 0.55 * s, 0.55 * s, 1.5 * s, sd < 0 ? '-x' : 'x');
  k.box('paint', WHITE, w + 0.7, 0.14, l + 0.7, 0, y0 + 2.3 * s, z, { bottom: true });
  k.railBox(w + 0.6, l + 0.6, 0, y0 + 2.44 * s, z, 0.95);
  const y = y0 + 2.44 * s, roof = bridge(k, { w: w * 0.8, l: l * 0.55, y, z: z - l * 0.1, h: 2.5 * s, sill: 0.95 * s, mullion: 1 * s });
  mast(k, { y: roof, z, h: 5.4 * s, w: 0.6 * s, radar: 2.2 * s, domes: L > 28 });
  funnel(k, { x: w * 0.3, y: y0 + 2.4 * s, z: z + l * 0.34, w: 1.1 * s, l: 1.6 * s, h: 2.9 * s, hex: c[0], band: c[1], pipes: 1 });
  // Stern gantry with trawl blocks and doors, net drum, sorting deck
  const za = L * 0.43, gw = B * 0.74, gh = 6.2 * s;
  for (const sd of [-1, 1]) {
    k.box('paint', BUFF, 0.5 * s, gh, 0.65 * s, sd * gw / 2, D, za);
    k.bar('paint', BUFF, [sd * gw / 2, D + gh * 0.95, za], [sd * gw / 2, D, za - 3.4 * s], 0.15 * s);
    k.bar('paint', DARK, [sd * gw * 0.36, D + gh, za], [sd * gw * 0.42, D + gh * 0.45, L / 2 + 0.2], 0.03, 3);
    k.box('paint', 0x7a4a2c, 0.2 * s, 2 * s, 1.4 * s, sd * (B * 0.47), D + 0.4, L * 0.46);
    k.bar('paint', DARK, [sd * 0.5, D + 1.4 * s, L * 0.08], [sd * gw * 0.36, D + gh, za], 0.025, 3);
    // Outrigger booms, topped up
    k.bar('paint', BUFF, [sd * B * 0.44, D + 0.9 * s, z + l * 0.62], [sd * B * 0.6, D + 11.4 * s, z + l * 0.95], 0.12 * s, 6);
    k.bar('paint', DARK, [sd * B * 0.6, D + 11.4 * s, z + l * 0.95], [0, roof + 5.2 * s, z], 0.03, 3);
    k.rail(hull.edge(sd, L * 0.1, -L / 2 + L * 0.04, { inset: 0.15, steps: 14 }), 0.55);
  }
  k.box('paint', BUFF, gw + 0.6 * s, 0.6 * s, 0.7 * s, 0, D + gh, za, { bottom: true });
  for (const [zz, hex] of [[L * 0.29, 0x2f7f6a], [L * 0.36, 0x2c6a96]]) {
    k.cyl('net', hex, 0.85 * s, 0.85 * s, B * 0.46, B * 0.23, D + 1.25 * s, zz, { rz: Math.PI / 2, seg: 18 });
    for (const sd of [-1, 1]) k.cyl('paint', STEEL, 1.15 * s, 1.15 * s, 0.1 * s, sd * B * 0.235 + 0.05 * s, D + 1.25 * s, zz, { rz: Math.PI / 2, seg: 18 });
  }
  winch(k, 0, D, L * 0.08, 1 * s, 0x4d6b5a);
  for (let i = 0; i < 10 && !k.lite; i += 1) k.box('paint', pick(k, [0x2f77a8, 0xd9772f, WHITE]), 0.8 * s, 0.42 * s, 0.55 * s, B * (i % 2 ? 0.3 : -0.3), D + 0.42 * s * Math.floor(i / 4), L * (0.13 + (i % 4) * 0.025));
  for (let i = 0; i < 6; i += 1) k.ball('gloss', 0xe07b28, 0.24 * s, -B * 0.3 + i * 0.2 * s, D + 0.3 * s, L * 0.24 + (i % 2) * 0.3 * s);
  return { hull, nameZ: 0.1, nameH: [D * 0.62 + 0.9 * s, D * 0.62 + 1.75 * s] };
}

const GREY = 0x7f8b92, GREY2 = 0x6b767d;

export function warship(k, { L, B, T }) {
  const D = clamp(2.2 + L * 0.026, 3.6, 7.2), s = L / 150;
  const hull = makeHull(k, {
    L, B, T, topside: GREY, deck: [[0, D], [0.2, D], [0.24, D + 0.6 * s], [1, D + 3.4 * s]], bulwark: [[0.93, 0], [0.97, 0.5]], rake: L * 0.075, rakePow: 1.05, entry: [0.46, 0.4], nose: [1, 1.3], transom: [0.72, 0.86],
    counter: 0.4, deckHex: 0x545e64, bootTop: 0.5, boot: 0x1b1e20, bottom: 0x6f2a24, trim: { hex: GREY2, w: 0.1 },
  });
  // Superstructure sides lean inward, as on real low-observable ships
  const block = (w, h, l, y, z, o = {}) => k.box('paint', o.hex || GREY, w, h, l, o.x || 0, y, z, { tw: o.tw ?? 0.88, td: o.td ?? 0.9, sz: o.sz ?? 0, shade: 0.9 });
  const y0 = D + 0.7 * s, W = B * 0.84;
  block(W, 6 * s, L * 0.2, y0, -L * 0.115, { td: 0.88 });
  block(W * 0.86, 5 * s, L * 0.115, y0 + 6 * s, -L * 0.13, { td: 0.8, sz: 0.6 });
  // Bridge windows wrap the face of the second block
  const yb = y0 + 9 * s, zb = -L * 0.13 - L * 0.0575 * 0.93;
  k.box('glass', 0xffffff, W * 0.804, 1.15 * s, L * 0.1035, 0, yb, -L * 0.13 + 0.36, { tw: 0.972, td: 0.955, shade: 1 });
  for (let i = 0; i <= 10; i += 1) k.box('paint', GREY, 0.18 * s, 1.17 * s, L * 0.1042, lerp(-1, 1, i / 10) * W * 0.385, yb, -L * 0.13 + 0.36, { shade: 1, td: 0.955 });
  k.eye = [0, yb + 0.9 * s, zb - 1.4 * s];
  for (const sd of [-1, 1]) {
    k.box('paint', 0x8f9ba2, 0.2, 3.4 * s, 3.4 * s, sd * W * 0.39, y0 + 6.4 * s, -L * 0.152, { ry: 0, rz: sd * 0.1 });
    block(3.2 * s, 2.2 * s, 5 * s, yb - 1.2 * s, -L * 0.13, { x: sd * W * 0.44, tw: 0.9 });
  }
  // Main mast with arrays, then the after mast
  const ym = y0 + 11 * s, zm = -L * 0.115;
  block(4.6 * s, 11 * s, 4.6 * s, ym, zm, { tw: 0.35, td: 0.35 });
  for (const [t, w] of [[0.45, 9], [0.7, 7], [0.92, 4.4]]) k.box('paint', GREY, w * s, 0.18 * s, 0.4 * s, 0, ym + 11 * s * t, zm, { bottom: true });
  k.radar(0, ym + 4.6 * s, zm - 2.6 * s, 3 * s, 2.6);
  k.radar(0, ym + 11 * s, zm, 5 * s, 1.6);
  for (const sd of [-1, 1]) for (const t of [3, 4.3]) k.bar('paint', 0xaab3b8, [sd * t * s, ym + 5 * s, zm], [sd * t * s, ym + 8.6 * s, zm], 0.045 * s, 4);
  // Twin intakes and uptakes amidships
  block(W * 0.7, 4.6 * s, L * 0.24, y0, L * 0.1, { td: 0.94 });
  for (const z of [L * 0.03, L * 0.145]) {
    block(5.6 * s, 5 * s, 8 * s, y0 + 4.6 * s, z, { tw: 0.76, td: 0.78, sz: 0.5 * s });
    k.box('paint', 0x23282b, 3.8 * s, 1 * s, 5.4 * s, 0, y0 + 9.6 * s, z + 0.5 * s, { tw: 0.92, td: 0.92 });
    for (const o of [-1.4, 1.4]) k.cyl('paint', 0x15181a, 0.6 * s, 0.6 * s, 0.7 * s, 0, y0 + 10.6 * s, z + (0.5 + o) * s, { seg: 10 });
    k.stack(0, y0 + 11.6 * s, z + 0.5 * s, 0.9 * s);
  }
  block(2.6 * s, 7 * s, 2.6 * s, y0 + 4.6 * s, L * 0.088, { tw: 0.4, td: 0.4 });
  k.radar(0, y0 + 11.6 * s, L * 0.088, 3.4 * s, 2);
  for (const sd of [-1, 1]) {
    rib(k, sd * B * 0.36, D + 1.4 * s, L * 0.07, 7 * s, 0x2b3033, GREY);
    k.bar('paint', GREY, [sd * B * 0.3, D + 0.6 * s, L * 0.09], [sd * B * 0.36, D + 5 * s, L * 0.09], 0.16 * s);
    // Angled missile canisters
    for (const o of [0, 1]) for (const u of [0, 1]) k.cyl('paint', 0x8f9ba2, 0.38 * s, 0.38 * s, 5 * s, sd * (1.6 + 0 * o) * s, y0 + (5 + u * 0.8) * s, L * (0.0885 + 0.0065 * o) - 6 * s, { rz: sd * 1.25, seg: 10 });
  }
  // Hangar, close-in gun, flight deck
  block(W * 0.92, 6 * s, L * 0.09, y0, L * 0.245, { td: 0.97 });
  for (const sd of [-1, 1]) k.pane(sd * W * 0.2, y0 + 0.2, L * 0.29, W * 0.3, 4.4 * s, 'z', { mat: 'paint', hex: 0x5c676d });
  k.cyl('paint', GREY2, 0.9 * s, 0.9 * s, 0.8 * s, 0, y0 + 6 * s, L * 0.245, { seg: 14 });
  k.cyl('paint', 0xe6e9ea, 0.6 * s, 0.6 * s, 1.5 * s, 0, y0 + 7.3 * s, L * 0.245, { seg: 14 });
  k.ball('paint', 0xe6e9ea, 0.6 * s, 0, y0 + 8.8 * s, L * 0.245);
  k.bar('paint', DARK, [0, y0 + 7.4 * s, L * 0.245], [0, y0 + 7.8 * s, L * 0.245 + 2 * s], 0.12 * s);
  helipad(k, 0, D + 0.05, L * 0.4, Math.min(B * 0.36, L * 0.065));
  for (const sd of [-1, 1]) {
    k.rail(hull.edge(sd, L * 0.3, -L / 2 + L * 0.02, { inset: 0.2, steps: 30 }), 1, 'rail', 0xaeb7bc);
    k.sheet('net', 0x4a5459, (u, v) => { const z = lerp(L * 0.49, L * 0.31, u); return [sd * (hull.half(z, D) + v * 1.4 * s), D - 0.1 + v * 0.15, z]; }, 8, 1, { flip: sd < 0, uv: (q) => [q[0], q[2]] });
  }
  // Vertical launch cells and the main gun
  const zv = -L * 0.255, yv = hull.deckY(zv);
  k.box('paint', 0x5f6a70, 8 * s, 0.7 * s, 7 * s, 0, yv - 0.1, zv);
  for (let i = 0; i < 8 && !k.lite; i += 1) for (let j = 0; j < 4; j += 1) k.box('paint', 0x868f94, 0.78 * s, 0.07, 1.35 * s, (i - 3.5) * 0.94 * s, yv + 0.6 * s, zv + (j - 1.5) * 1.6 * s, { shade: 1 });
  const zg = -L * 0.33, yg = hull.deckY(zg);
  k.cyl('paint', GREY2, 2.1 * s, 2.1 * s, 0.5 * s, 0, yg, zg, { seg: 20 });
  k.box('paint', GREY, 3.4 * s, 2.7 * s, 4.6 * s, 0, yg + 0.5 * s, zg, { tw: 0.62, td: 0.6, sz: 0.5 * s });
  k.bar('paint', 0x5f6a70, [0, yg + 1.9 * s, zg - 1.4 * s], [0, yg + 2.6 * s, zg - 8.4 * s], 0.16 * s, 8);
  mooring(k, hull, { s: 0.7 * s + 0.2, foremast: false, rails: false, anchorH: D * 0.9 });
  return { hull, nameZ: 0.8, nameH: [D * 0.52, D * 0.8], flagS: 1 };
}

function helipad(k, x, y, z, r) {
  k.sheet('paint', 0xe9ecec, (u, v) => { const a = u * Math.PI * 2, q = r * (0.94 + v * 0.06); return [x + Math.cos(a) * q, y, z + Math.sin(a) * q]; }, 40, 1, { flip: false });
  const w = r * 0.13;
  for (const [px, pw, pd] of [[-0.28, w, r * 0.9], [0.28, w, r * 0.9], [0, r * 0.5, w]]) k.box('paint', 0xe9ecec, pw, 0.02, pd, x + px * r, y, z, { shade: 1 });
}

export function cutter(k, { L, B, T, v }) {
  const us = /usa/i.test(v?.flag || '');
  const s = L / 80, D = clamp(1.4 + L * 0.03, 2, 4.6);
  const accent = us ? 0xc23327 : pick(k, [0x1c4a80, 0xc23327, 0x1c4a80]);
  const topside = us || k.rand() < 0.7 ? WHITE : 0x1f3c5e;
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0, D], [0.3, D], [0.36, D + 1 * s], [1, D + 3.2 * s]], bulwark: [[0.3, 0], [0.6, 0.6 * s], [1, 1 * s]], rake: L * 0.08, entry: [0.42, 0.34], nose: [1.02, 1.4], transom: [0.76, 0.88],
    counter: 0.4, deckHex: 0x5d6970, bootTop: 0.4, boot: 0x1b1e20, trim: { hex: topside, w: 0.12 },
  });
  // Racing stripe: one broad slash and one narrow, laid on the hull itself
  for (const sd of [-1, 1]) for (const [z0, w, hex] of [[-0.22, 0.032, accent], [-0.182, 0.008, us ? 0x1c4a80 : accent]]) {
    k.sheet('paint', hex, (u, t) => {
      const h = lerp(0.45, hull.topY(L * z0) - 0.05, t), z = L * z0 + (u - 0.5) * L * w - (t - 0.5) * D * 1.1;
      return [sd * (hull.half(z, h) + 0.03), h, z];
    }, 2, 12, { flip: sd > 0 });
  }
  if (us && L > 40) for (const sd of [-1, 1]) { const zt = L * 0.06, yt = D * 0.42; k.names.push({ text: 'U.S. COAST GUARD', x: sd * (hull.half(zt, yt + 1) + 0.12), y: yt, z: zt, h: D * 0.28, side: sd, light: false }); }
  const zh = -L * 0.1, y0 = hull.deckY(zh);
  let y = decks(k, { w: B * 0.76, l: L * 0.28, y: y0 - 0.2, z: zh, n: 1, h: 2.7 * clamp(s, 0.75, 1.2), slab: 0.3, pitch: 2.4 });
  if (L > 50) y = decks(k, { w: B * 0.66, l: L * 0.2, y, z: zh - L * 0.02, n: 1, h: 2.6, slab: 0.3 });
  y = bridge(k, { w: B * 0.58, l: L * 0.09 + 1, y, z: zh - L * 0.05, wing: B * 0.84, wingL: 1.8, h: 2.7 });
  mast(k, { y, z: zh - L * 0.015, h: 8 * clamp(s, 0.6, 1.2), w: 0.8 * clamp(s, 0.6, 1.2), radar: 2.6 });
  const fy = y0 + 2.5 * clamp(s, 0.75, 1.2);
  funnel(k, { y: fy, z: zh + L * 0.115, w: 3 * clamp(s, 0.55, 1.3), l: 4.6 * clamp(s, 0.55, 1.3), h: 5.6 * clamp(s, 0.55, 1.3), hex: us ? BUFF : WHITE, band: us ? null : accent, pipes: 2 });
  const zg = -L * 0.33, yg = hull.deckY(zg), g = clamp(s, 0.5, 1.1);
  k.cyl('paint', GREY2, 1.3 * g, 1.3 * g, 0.4 * g, 0, yg, zg, { seg: 16 });
  k.box('paint', 0xd6dadb, 2 * g, 1.7 * g, 2.8 * g, 0, yg + 0.4 * g, zg, { tw: 0.66, td: 0.66 });
  k.bar('paint', DARK, [0, yg + 1.3 * g, zg - 1 * g], [0, yg + 1.7 * g, zg - 4.6 * g], 0.09 * g, 8);
  for (const sd of [-1, 1]) {
    rib(k, sd * B * 0.36, y0 + 0.9 * s, zh + L * 0.16, clamp(L * 0.08, 3.6, 7), 0xd9691f, 0xd9691f);
    k.rail(hull.edge(sd, L / 2 - 0.3, -L / 2 + L * 0.02, { inset: 0.15, steps: 28 }), 1);
  }
  if (L > 50) helipad(k, 0, D + 0.05, L * 0.34, B * 0.36);
  else deckCrane(k, { y: D, z: L * 0.24, h: 2.4, jib: 6, r: 0.3, dir: 1 });
  mooring(k, hull, { s: 0.6 * clamp(s, 0.6, 1.1), foremast: false, rails: false });
  return { hull, nameZ: us ? 0.78 : 0.62, nameH: [D * 0.5, D * 0.82] };
}

// One planing hull, four trades: pilot, rescue, police and harbour service
const LAUNCH = {
  pilot: { hull: 0x1b2a3a, house: ORANGE, deck: 0x55626a, text: 'PILOT' },
  rescue: { hull: 0x1c3f7a, house: 0xe2571c, deck: 0xc7cbca, text: 'RESCUE' },
  patrol: { hull: 0x1c3c68, house: WHITE, deck: 0x55626a, text: 'PATROL' },
  workboat: { hull: 0x23282c, house: 0xe0b03a, deck: 0x6d7a72, text: null },
};

export function launch(k, { L, B, T, livery }) {
  const c = LAUNCH[livery], s = L / 16, D = clamp(0.65 + L * 0.04, 0.8, 2.2);
  const hull = makeHull(k, {
    L, B, T, topside: c.hull, mat: 'gloss', deck: [[0, D], [0.4, D], [1, D * 1.5]], bulwark: 0.08, rake: L * 0.12, entry: [0.42, 0.36], nose: [1.05, 1.5], transom: [0.84, 0.88], counter: 0.1, run: 0.3,
    deckHex: c.deck, bootTop: 0.12 * s, boot: livery === 'rescue' ? 0xc93a2c : WHITE, bottom: 0x7a2c25, trim: { hex: DARK, w: 0.1 },
  });
  for (const sd of [-1, 1]) k.sheet('paint', livery === 'rescue' ? 0xc93a2c : 0x17191b, (u, v) => {
    const z = lerp(L / 2, -L / 2 + 0.05, u), h = hull.topY(z) - 0.16 * s, a = v * Math.PI * 2;
    return [sd * (hull.half(z, h) + 0.02 + Math.cos(a) * 0.13 * s), h + Math.sin(a) * 0.15 * s, z];
  }, 26, 7, { flip: sd > 0 });
  const work = livery === 'workboat', z = work ? -L * 0.16 : -L * 0.02, w = B * 0.6, l = L * (work ? 0.24 : 0.36), y0 = hull.deckY(z) - 0.05;
  k.box('gloss', c.house, w * 1.06, 0.75 * s, l * 1.36, 0, y0, z - l * 0.1, { tw: 0.94, td: 0.9, shade: 0.92 });
  const roof = bridge(k, { w, l, y: y0 + 0.65 * s, z, h: 2.05 * s, sill: 0.6 * s, mullion: 0.95 * s, hex: c.house, roofHex: work ? c.house : WHITE });
  k.eye = [0, y0 + 1.95 * s, z - l / 2 - 0.35 * s];
  const zm = z + l * 0.3;
  for (const sd of [-1, 1]) k.bar('paint', WHITE, [sd * w * 0.34, roof, zm + 0.3 * s], [sd * w * 0.2, roof + 1.2 * s, zm], 0.05 * s, 6);
  k.box('paint', WHITE, w * 0.56, 0.08 * s, 0.4 * s, 0, roof + 1.2 * s, zm, { bottom: true });
  k.radar(0, roof + 1.25 * s, zm, 1.2 * s, 3);
  k.bar('paint', 0xc9cfd3, [w * 0.24, roof + 1.2 * s, zm], [w * 0.26, roof + 3.6 * s, zm + 0.5 * s], 0.018 * s, 4);
  k.lamp(livery === 'patrol' || livery === 'rescue' ? 0x2a6bff : 0xfff3d0, 0, roof + 2 * s, zm, 0.12 * s);
  // Pilots and crews work outside, so there are grab rails all round
  for (const sd of [-1, 1]) {
    k.rail(hull.edge(sd, work ? L * 0.02 : L * 0.46, -L / 2 + L * 0.03, { inset: 0.12 * s, steps: 20 }), 0.85 * clamp(s, 0.7, 1.3), 'rail', livery === 'pilot' ? 0xf0b52c : 0xe9edf0);
    k.stack(sd * B * 0.28, 0.35 * s, L / 2 + 0.05, 0.1 * s);
    k.cyl('paint', DARK, 0.09 * s, 0.09 * s, 0.2 * s, sd * B * 0.28, 0.35 * s, L / 2 - 0.12 * s, { rx: Math.PI / 2, seg: 8 });
    if (work) tyres(k, hull, sd, [0.42, 0.34, 0.26, -0.27].map((t) => t * L), D * 0.7, 0.36 * s);
  }
  if (work) {
    deckCrane(k, { x: -B * 0.22, y: D, z: L * 0.08, h: 1.8 * s, jib: 4.6 * s, r: 0.24 * s, dir: 1, hex: 0xe0b03a, up: 0.14 });
    winch(k, 0.4 * s, D, L * 0.1, 0.42 * s);
    k.box('paint', pick(k, [0x2b5f8a, 0xb6432c]), 1.3 * s, 0.8 * s, 1.6 * s, B * 0.16, D, L * 0.32);
    bitts(k, 0, hull.deckY(-L * 0.4), -L * 0.4, 0.4 * s);
  } else if (livery === 'rescue') {
    k.box('gloss', ORANGE, B * 0.3, 0.5 * s, L * 0.12, 0, D, L * 0.33);
    k.bar('metal', 0xd9dde0, [-B * 0.3, D, L * 0.46], [-B * 0.3, D + 1.3 * s, L * 0.46], 0.04 * s);
    k.bar('metal', 0xd9dde0, [B * 0.3, D, L * 0.46], [B * 0.3, D + 1.3 * s, L * 0.46], 0.04 * s);
    k.bar('metal', 0xd9dde0, [-B * 0.3, D + 1.3 * s, L * 0.46], [B * 0.3, D + 1.3 * s, L * 0.46], 0.04 * s);
  } else {
    k.box('gloss', WHITE, B * 0.34, 0.55 * s, L * 0.09, 0, D, L * 0.32);
  }
  if (c.text) for (const sd of [-1, 1]) k.names.push({ text: c.text, x: sd * (w * 0.53 + 0.02), y: y0 + 0.36 * s, z: z - l * 0.1, h: 0.52 * s, side: sd, light: c.house !== WHITE });
  return { hull, nameZ: work ? 0.3 : 0.5, nameH: [D * 0.36, D * 0.78], flagS: 0.8 };
}
