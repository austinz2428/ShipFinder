import { clamp, lerp } from './kit';
import { makeHull } from './hull';
import { BLACK, BUFF, DARK, DECK_GREY, ORANGE, WHITE, bitts, bridge, decks, funnel, mast, mooring, rib, winch } from './fittings';

// Coast guard ships that work for a living: buoy tenders, icebreaking tugs and icebreakers.

const RED = 0xc3271f, BLUE = 0x1f4f8f, HULL_BLACK = 0x15181b;

/** The slash across the bow, leaning forward: a broad band, then a thin white and a thin blue one behind it. */
function slash(hull, { at, wide, main, thin = WHITE, last = BLUE, lean = 0.5 }) {
  const { L, B, bootLine = 0.5 } = hull;
  const band = (hex, z0, w) => hull.paint(hex, (u, v) => {
    const s = z0 + (u - 0.5) * w, top = hull.topAt(clamp(s, 0, 1)) - 0.04, h = lerp(bootLine, top, v);
    return [clamp(s + ((h - bootLine) * lean) / L, 0, 0.995), h];
  }, 6, 8);
  band(main, at, wide);
  if (thin !== null) band(thin, at - wide / 2 - 0.0065, 0.011);
  if (last !== null) band(last, at - wide / 2 - 0.017, 0.012);
  return B;
}

/** Lettering along the side of the hull, standing just off the plating where it is flat. */
function letter(k, hull, text, z, h) {
  for (const s of [-1, 1]) {
    const y = hull.deckY(z) * 0.42;
    k.names.push({ text, x: s * (hull.half(z, y + h) + 0.12), y, z, h, side: s, light: true });
  }
}

/** Buff-coloured crane with a jib raised over the working deck. */
function boom(k, { x = 0, y, z, h, len, dir, rise = 0.5, r }) {
  k.cyl('paint', BUFF, r * 1.25, r, h, x, y, z, { seg: 14 });
  k.box('paint', BUFF, r * 2.6, r * 2, r * 3.2, x, y + h, z, { tw: 0.8, td: 0.75 });
  const a = [x, y + h + r, z], b = [x, y + h + r + len * rise, z + dir * len * Math.sqrt(1 - rise * rise)];
  k.bar('paint', BUFF, a, b, r * 0.42, 6);
  k.bar('paint', BUFF, [x, a[1] - r * 0.4, z + dir * r], [x, lerp(a[1], b[1], 0.42), lerp(a[2], b[2], 0.42)], r * 0.22, 5);
  k.bar('paint', DARK, b, [b[0], y + 2.4, b[2]], 0.05, 3);
  k.ball('paint', DARK, r * 0.35, b[0], y + 2.2, b[2], { seg: 8 });
}

/** A lit buoy lying on or standing on deck. */
function buoy(k, x, y, z, s, hex) {
  k.cyl('paint', hex, 1.15 * s, 1.15 * s, 1.1 * s, x, y, z, { seg: 14 });
  k.cyl('paint', hex, 0.7 * s, 0.22 * s, 2.3 * s, x, y + 1.1 * s, z, { seg: 6 });
  k.lamp(0xfff3d0, x, y + 3.55 * s, z, 0.16 * s);
}

export function buoyTender(k, { L, B, T }) {
  const s = L / 60, D = clamp(1 + L * 0.026, 1.4, 2.8), fc = 2 * s;
  // High bow, low open buoy deck amidships, then a raised after body carrying the house
  const hull = makeHull(k, {
    L, B, T, topside: HULL_BLACK, deck: [[0, D + 1.5 * s], [0.53, D + 1.5 * s], [0.56, D], [0.77, D], [0.8, D + fc], [1, D + fc + 1.2 * s]], bulwark: [[0, 0.1], [0.53, 0.1], [0.56, 0.5 * s], [0.77, 0.5 * s], [0.8, 0.3 * s], [0.9, 0.9 * s]],
    rake: L * 0.055, entry: [0.34, 0.24], nose: [1.25, 1.8], transom: [0.75, 0.9], counter: 0.6, deckHex: DECK_GREY, bootTop: 0.35, trim: { hex: HULL_BLACK, w: 0.14 },
  });
  slash(hull, { at: 0.84, wide: 0.052, main: RED });
  letter(k, hull, 'U.S. COAST GUARD', L * 0.2, 1.15 * s);
  const zb = -L * 0.165, ya = D + 1.5 * s;
  k.box('paint', 0x7b6a4d, B * 0.8, 0.12, L * 0.2, 0, D, zb);
  buoy(k, -B * 0.22, D + 0.12, zb - L * 0.03, 0.95 * s, 0xb8302a);
  buoy(k, B * 0.2, D + 0.12, zb + L * 0.05, 0.95 * s, 0x2b7a4b);
  if (!k.lite) for (let i = 0; i < 3; i += 1) k.box('paint', 0xa9aca8, 1.5 * s, 0.9 * s, 1.5 * s, B * (-0.28 + i * 0.13), D + 0.12, zb + L * 0.075);
  const zc = -L * 0.292, yc = hull.deckY(zc);
  boom(k, { y: yc, z: zc, h: 2.6 * s, len: L * 0.21, dir: 1, rise: 0.52, r: 0.85 * s });
  // House: two decks, the wheelhouse on top looking over the buoy deck
  const zh = L * 0.085, hl = L * 0.25, dh = 2.5 * clamp(s, 0.6, 1.1);
  let y = decks(k, { w: B * 0.84, l: hl, y: ya, z: zh, n: 1, h: dh, slab: 0.25, pitch: 2.2 });
  y = decks(k, { w: B * 0.72, l: hl * 0.62, y, z: zh - hl * 0.15, n: 1, h: dh, slab: 0.25, pitch: 2.2 });
  y = bridge(k, { w: B * 0.66, l: L * 0.075, y, z: zh - hl * 0.24, wing: B * 0.92, wingL: 1.6 * s, h: 2.6 * clamp(s, 0.7, 1) });
  mast(k, { y, z: zh - hl * 0.18, h: 7.5 * s, w: 0.75 * s, hex: BUFF, radar: 2.4 * s, domes: L > 45 });
  funnel(k, { y: ya + dh, z: zh + hl * 0.32, w: 3.6 * s, l: 4.4 * s, h: 4.4 * s, hex: BUFF, pipes: 2, square: 0.4, taper: 0.92 });
  for (const sd of [-1, 1]) {
    rib(k, sd * B * 0.36, ya + 0.7 * s, L * 0.31, clamp(L * 0.1, 3.4, 6.6), ORANGE, ORANGE);
    k.rail(hull.edge(sd, L / 2 - 0.3, -L * 0.03, { inset: 0.15, steps: 18 }), 1);
    k.rail(hull.edge(sd, -L * 0.33, -L / 2 + L * 0.03, { inset: 0.15, steps: 8 }), 0.9);
  }
  winch(k, 0, ya, L * 0.42, 0.8 * s, BUFF);
  k.bar('paint', BUFF, [0, hull.deckY(-L * 0.45), -L * 0.45], [0, hull.deckY(-L * 0.45) + 7.5 * s, -L * 0.46], 0.12 * s, 6);
  return { hull, nameZ: 0.68, nameH: [ya * 0.76, ya * 0.95], flagS: 1.2 };
}

export function iceTug(k, { L, B, T }) {
  const s = L / 42, D = clamp(0.7 + L * 0.026, 1.1, 1.8);
  const hull = makeHull(k, {
    L, B, T, topside: HULL_BLACK, deck: [[0, D], [0.4, D], [0.75, D + 0.8 * s], [1, D + 2.1 * s]], bulwark: [[0, 0.75 * s], [0.5, 0.8 * s], [1, 1 * s]],
    rake: L * 0.085, entry: [0.4, 0.28], nose: [1.3, 1.9], transom: [0.55, 0.8], counter: 0.6, run: 0.3, deckHex: DECK_GREY, bootTop: 0.3, trim: { hex: HULL_BLACK, w: 0.2 },
  });
  slash(hull, { at: 0.8, wide: 0.085, main: RED });
  letter(k, hull, 'U.S. COAST GUARD', L * 0.02, 0.95 * s);
  const zh = L * 0.01, hl = L * 0.46, y0 = hull.deckY(zh - hl / 2) - 0.1, dh = 2.5 * clamp(s, 0.7, 1.05);
  let y = decks(k, { w: B * 0.66, l: hl, y: y0, z: zh, n: 1, h: dh, slab: 0.2, pitch: 2.6, win: [0.55, 0.6] });
  const deck2 = y;
  y = decks(k, { w: B * 0.56, l: hl * 0.44, y, z: zh - hl * 0.24, n: 1, h: 1.6 * s, slab: 0.15, pitch: 2.6, win: [0.5, 0.5] });
  y = bridge(k, { w: B * 0.52, l: L * 0.1, y, z: zh - hl * 0.32, h: 2.5 * clamp(s, 0.7, 1), wing: B * 0.6, wingL: 1.4 * s });
  mast(k, { y, z: zh - hl * 0.2, h: 7.5 * s, w: 0.6 * s, hex: BUFF, radar: 2 * s, domes: false });
  funnel(k, { y: deck2, z: zh + hl * 0.2, w: 2.9 * s, l: 3.6 * s, h: 3.6 * s, hex: BUFF, pipes: 2, square: 0.6, taper: 0.94 });
  k.bar('paint', BUFF, [0, deck2, zh + hl * 0.42], [0, deck2 + 5 * s, zh + hl * 0.42], 0.13 * s, 6);
  k.bar('paint', BUFF, [0, deck2 + 0.8 * s, zh + hl * 0.42], [0, deck2 + 3.4 * s, L * 0.38], 0.1 * s, 6);
  for (const sd of [-1, 1]) {
    rib(k, sd * B * 0.2, deck2 + 0.5 * s, zh + hl * 0.36, 3.8 * s, ORANGE, ORANGE);
    bitts(k, sd * B * 0.3, D, L * 0.4, 0.6 * s);
  }
  winch(k, 0, D, L * 0.33, 0.8 * s, 0x5b666c);
  k.box('paint', DARK, 0.5 * s, 1.4 * s, 0.5 * s, 0, D, L * 0.41);
  winch(k, 0, hull.deckY(-L * 0.34), -L * 0.34, 0.6 * s, 0x5b666c);
  return { hull, nameZ: 0.72, nameH: [D * 0.75, D * 1.15], flagS: 1.2 };
}

export function icebreaker(k, { L, B, T, v }) {
  const ca = /canada/i.test(v?.flag || '') || /^ccgs/i.test(v?.name || ''), s = L / 100, z1 = clamp(s, 0.6, 1.15), D = clamp(2 + L * 0.03, 3, 6);
  const topside = ca ? 0xc0272d : 0xa8262a;
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0, D], [0.72, D], [0.78, D + 2 * z1], [1, D + 3.2 * z1]], bulwark: [[0.7, 0.1], [0.8, 0.5 * z1], [1, 1 * z1]],
    rake: L * 0.085, entry: [0.32, 0.22], nose: [1.5, 2], transom: [0.78, 0.92], counter: 0.8, deckHex: ca ? 0x4d6b58 : 0x7d4038, bootTop: 0.5, bottom: 0x4d2320, trim: { hex: topside, w: 0.16 },
  });
  slash(hull, ca ? { at: 0.72, wide: 0.07, main: WHITE, thin: null, last: null, lean: 0.7 } : { at: 0.8, wide: 0.07, main: WHITE, thin: null, last: BLUE, lean: 0.5 });
  letter(k, hull, ca ? 'COAST GUARD  GARDE CÔTIÈRE' : 'U.S. COAST GUARD', L * 0.12, (ca ? 1.25 : 1.4) * z1);
  const zh = -L * 0.07, hl = L * 0.2, dh = 2.7;
  let y = decks(k, { w: B * 0.86, l: hl, y: D, z: zh, n: L > 90 ? 3 : 2, h: dh, slab: 0.3, pitch: 2.8 });
  y = bridge(k, { w: B * 0.72, l: L * 0.06 + 2, y, z: zh - hl * 0.24, wing: B * 1.02, wingL: 2.2, h: 2.9 });
  mast(k, { y, z: zh - hl * 0.1, h: 9 * z1, w: 1.1 * z1, hex: ca ? BUFF : 0x2a2f33, radar: 3 * z1 });
  const yf = decks(k, { w: B * 0.7, l: L * 0.13, y: D, z: zh + hl * 0.5 + L * 0.075, n: 1, h: dh, slab: 0.3 });
  funnel(k, { y: yf, z: zh + hl * 0.5 + L * 0.07, w: 4.6 * z1, l: 6.4 * z1, h: 6.6 * z1, hex: ca ? WHITE : BUFF, band: ca ? 0xc0272d : null, cap: ca ? 0xc0272d : BLACK, pipes: 3, square: 0.4, taper: 0.94 });
  boom(k, { x: B * 0.22, y: hull.deckY(-L * 0.32), z: -L * 0.32, h: 2.6 * z1, len: L * 0.14, dir: 1, rise: 0.25, r: 0.9 * z1 });
  for (const sd of [-1, 1]) {
    rib(k, sd * B * 0.38, D + 2.9, zh + hl * 0.62, 7 * z1, ORANGE, ORANGE);
    k.rail(hull.edge(sd, L / 2 - 0.4, -L * 0.2, { inset: 0.15, steps: 26 }), 1.05);
  }
  // Flight deck aft
  const zp = L * 0.39, r = Math.min(B * 0.4, L * 0.085);
  k.sheet('paint', 0xe9ecec, (u, q) => { const a = u * Math.PI * 2, e = r * (0.94 + q * 0.06); return [Math.cos(a) * e, D + 0.06, zp + Math.sin(a) * e]; }, 36, 1);
  for (const [px, w, d] of [[-0.28, 0.13, 0.9], [0.28, 0.13, 0.9], [0, 0.5, 0.13]]) k.box('paint', 0xe9ecec, w * r, 0.02, d * r, px * r, D + 0.05, zp, { shade: 1 });
  boom(k, { x: -B * 0.36, y: D, z: L * 0.27, h: 3 * z1, len: L * 0.11, dir: 1, rise: 0.3, r: 0.6 * z1 });
  mooring(k, hull, { s: 0.7 * z1, foremast: false, rails: false });
  return { hull, nameZ: 0.86, nameH: [D * 0.5, D * 0.76], flagS: 1.1 };
}
