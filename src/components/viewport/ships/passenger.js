import { clamp, lerp } from './kit';
import { makeHull } from './hull';
import { BLACK, DARK, DECK_GREEN, ORANGE, STEEL, WHITE, bitts, bridge, decks, funnel, lifeboat, mast, mooring, rib } from './fittings';

const pick = (k, list) => list[Math.floor(k.rand() * list.length)];

/** Wall of balconies: recessed glass, a white parapet and dividers between cabins. */
function balconies(k, { x, side, z0, z1, y, h, cabin = 3 }) {
  const dir = side < 0 ? '-x' : 'x', n = Math.round((z1 - z0) / cabin), mid = (z0 + z1) / 2;
  k.pane(x, y + 0.1, mid, z1 - z0, h - 0.3, dir, { mat: 'paint', hex: 0xb9c4c9 });
  for (let i = 0; i < n; i += 1) k.pane(x + side * 0.03, y + 0.15, z0 + (i + 0.5) * cabin, cabin * 0.62, h * 0.72, dir);
  k.box('paint', WHITE, 1.3, 0.2, z1 - z0, x + side * 0.65, y - 0.1, mid, { bottom: true, shade: 1 });
  k.box('gloss', 0xa8c6d0, 0.05, 0.95, z1 - z0, x + side * 1.27, y + 0.1, mid, { shade: 1 });
  k.box('paint', WHITE, 0.09, 0.09, z1 - z0, x + side * 1.27, y + 1.05, mid, { shade: 1 });
  if (k.lite) return;
  for (let i = 0; i <= n; i += 1) k.box('paint', WHITE, 1.25, h - 0.15, 0.13, x + side * 0.64, y, z0 + i * ((z1 - z0) / n), { shade: 1 });
}

export function cruise(k, { L, B, T }) {
  const topside = pick(k, [WHITE, WHITE, 0x17304f]), accent = pick(k, [0x1d4c7c, 0xb8322a, 0x23628a, 0xd8a03a]);
  const D = clamp(4 + L * 0.026, 7, 13);
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0.86, D], [0.93, D + 2.8]], bulwark: [[0.86, 0], [0.92, 1.2]], rake: L * 0.06, rakePow: 1.4, entry: [0.34, 0.2], nose: [1, 1.6],
    transom: [0.6, 0.9], counter: 2, sternRake: 2, deckHex: 0x37699a, bootTop: 1, boot: accent, bottom: 0x7a2c25, stripe: { hex: accent, h: 0.7, drop: 1.4 }, mat: 'gloss',
  });
  for (const s of [-1, 1]) for (const h of [D * 0.36, D * 0.62]) {
    for (let z = -L * 0.33; z < L * 0.42; z += 3) k.pane(s * hull.half(z, h), h, z, 1, 1, s < 0 ? '-x' : 'x');
  }
  const h = 2.85, n = clamp(Math.round(L / 27), 6, 12), W = B - 3.4;
  const zf = -L / 2 + L * 0.17, za = L / 2 - L * 0.055;
  let y = D;
  // Promenade deck with the boats slung alongside
  k.box('paint', WHITE, W - 3.4, 5.6, za - zf - 4, 0, y, (zf + za) / 2);
  for (const s of [-1, 1]) {
    k.panes(s * (W / 2 - 1.7), y + 0.7, (zf + za) / 2, za - zf - 8, 2.2, 1.7, 3, s < 0 ? '-x' : 'x');
    const m = Math.floor((za - zf) * 0.66 / 12.4);
    for (let i = 0; i < m; i += 1) lifeboat(k, s * (W / 2 + 0.3), y + 2.3, lerp(zf + L * 0.1, za - L * 0.13, i / (m - 1)), 10.5, ORANGE, s);
    k.rail(hull.edge(s, za, zf - 6, { steps: 30 }));
  }
  y += 5.6;
  for (let i = 0; i < n; i += 1) {
    // Each deck steps back a little at the bow and terraces down towards the stern
    const f = zf + 1.5 + i * 1.9, a = za - Math.max(0, i - 1) * 2.6, mid = (f + a) / 2, w = W;
    const r = 7, nose = [[-w / 2, a], [-w / 2, f + r], [-w * 0.36, f + r * 0.32], [-w * 0.16, f], [w * 0.16, f], [w * 0.36, f + r * 0.32], [w / 2, f + r], [w / 2, a]];
    k.prism('paint', WHITE, nose, y, y + h);
    k.prism('paint', WHITE, nose.map(([px, pz]) => [px * 1.035, pz + (pz < mid ? -0.7 : 1.1)]), y + h - 0.18, y + h, { cap: 'teak', capHex: 0xffffff, shade: 1 });
    k.panes(0, y + 0.8, f, w * 0.32, 1.7, 1.4, 2.3, '-z');
    if (i === 1) {
      const front = nose.map(([px, pz]) => [px * 1.012, pz - 0.25]);
      k.prism('glass', 0xffffff, front.slice(1, 7), y + 0.95, y + 2.2, { open: true, shade: 1 });
      for (const s of [-1, 1]) {
        k.box('paint', WHITE, 4, 2.4, 3, s * (B / 2 - 0.2), y, f + r + 2, { bottom: true });
        k.box('glass', 0xffffff, 4.1, 1, 3.1, s * (B / 2 - 0.2), y + 1, f + r + 2, { shade: 1 });
      }
      k.eye = [0, y + 2.1, f - 1.2];
    }
    for (const s of [-1, 1]) {
      if (i < n - 2) balconies(k, { x: s * w / 2, side: s, z0: f + r + 6, z1: a - 5, y, h });
      else k.panes(s * w / 2, y + 0.6, mid, a - f - 22, 2.5, 1.8, 2.9, s < 0 ? '-x' : 'x');
    }
    for (let j = -3; j <= 3 && i < n - 1; j += 1) k.pane(j * w * 0.13, y + 0.4, a, w * 0.1, 2, 'z');
    k.rail([[-w * 0.5, y + h, a + 1], [w * 0.5, y + h, a + 1]]);
    y += h;
  }
  const f = zf + 1.5 + (n - 1) * 1.9, a = za - (n - 2) * 2.6, len = a - f, mid = (f + a) / 2;
  // Lido: pool, loungers, glass screens, slides, radar mast and funnel
  for (const s of [-1, 1]) {
    k.box('paint', WHITE, 4, 2.8, len * 0.62, s * (W / 2 - 2), y, mid - len * 0.06);
    k.panes(s * W / 2, y + 0.3, mid - len * 0.06, len * 0.62, 2.7, 2.2, 3, s < 0 ? '-x' : 'x', { mat: 'glass' });
    k.rail([[s * (W / 2 - 0.2), y + 2.8, mid - len * 0.36], [s * (W / 2 - 0.2), y + 2.8, mid + len * 0.24]]);
  }
  for (const z of [mid - len * 0.17, mid + len * 0.04]) {
    k.box('paint', 0xf5f6f4, 9, 0.7, 14, 0, y, z);
    k.box('glass', 0x8fe6f2, 7.4, 0.06, 12.4, 0, y + 0.7, z, { shade: 1 });
    k.box('paint', 0x35b3cc, 7.2, 0.1, 12.2, 0, y + 0.72, z, { shade: 1 });
    if (!k.lite) for (const s of [-1, 1]) for (let i = 0; i < 9; i += 1) k.box('paint', i % 3 ? 0x2c6fa3 : WHITE, 1.7, 0.35, 0.65, s * 6.6, y, z - 6 + i * 1.5);
  }
  k.box('paint', WHITE, W * 0.72, 3.2, len * 0.13, 0, y, f + len * 0.11);
  k.panes(0, y + 0.6, f + len * 0.045, W * 0.7, 2.3, 2, 2.7, '-z', { mat: 'glass' });
  mast(k, { y: y + 3.2, z: f + len * 0.12, h: 9.5, w: 1.3 });
  const zs = mid + len * 0.27;
  k.box('paint', WHITE, W * 0.5, 4, len * 0.17, 0, y, zs);
  funnel(k, { y: y + 4, z: zs, w: 8.4, l: 14, h: 11, hex: accent, band: WHITE, pipes: 5, rake: 0.34, taper: 0.72 });
  k.sheet('gloss', pick(k, [0xe9b233, 0x2aa7b8, 0xd8483a]), (u, v) => {
    const t = u * Math.PI * 5, q = v * Math.PI * 2, R = 5.6;
    return [Math.cos(t) * (R + Math.cos(q) * 0.75), y + 9 - u * 7.6 + Math.sin(q) * 0.75, zs + len * 0.17 + Math.sin(t) * (R + Math.cos(q) * 0.75)];
  }, k.lite ? 30 : 90, 8);
  for (const s of [-1, 1]) k.cyl('paint', WHITE, 0.3, 0.3, 9, s * 2, y, zs + len * 0.17, { seg: 8 });
  mooring(k, hull, { s: 0.9, rails: false });
  return { hull, nameH: [D * 0.5, D * 0.72] };
}

export function ferry(k, { L, B, T }) {
  const topside = pick(k, [WHITE, 0x1b3f6b, 0xb63029, WHITE, 0x27614d]), accent = topside === WHITE ? pick(k, [0x1c4d80, 0xc03a2c, 0x27614d]) : topside;
  const D = clamp(2 + L * 0.036, 3.4, 8.5);
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0.88, D], [0.95, D + 1.4]], bulwark: [[0.86, 0], [0.92, 1]], rake: L * 0.05, entry: [0.32, 0.19], nose: [1.1, 1.75], transom: [0.75, 0.97],
    counter: 1, deckHex: 0x3d6b57, bootTop: 0.7, stripe: { hex: topside === WHITE ? accent : WHITE, h: 0.6, drop: 0.9 }, run: 0.14,
  });
  const n = L > 150 ? 5 : L > 85 ? 3 : 2, h = 2.8, zf = -L / 2 + L * 0.17, za = L / 2 - 2;
  let y = D;
  for (let i = 0; i < n; i += 1) {
    const f = zf + i * 2.4, a = za - i * (L > 85 ? L * 0.015 : 2.4), w = B - 0.8 - i * 0.3, mid = (f + a) / 2, r = B * 0.22;
    const plan = [[-w / 2, a], [-w / 2, f + r], [-w * 0.3, f], [w * 0.3, f], [w / 2, f + r], [w / 2, a]];
    k.prism('paint', WHITE, plan, y, y + h, { cap: 'deck', capHex: DECK_GREEN });
    if (i === 0 && L > 85) for (const s of [-1, 1]) for (let j = 0; j < 12; j += 1) k.pane(s * w / 2, y + 0.7, lerp(f + r + 4, a - 4, j / 11), 2.6, 1.3, s < 0 ? '-x' : 'x', { mat: 'paint', hex: 0x3b454a });
    else for (const s of [-1, 1]) {
      const wide = i === 1 || L <= 85;
      k.panes(s * w / 2, y + 0.9, mid + r / 2, a - f - r - 3, wide ? 2 : 0.9, wide ? 1.25 : 0.9, wide ? 2.5 : 2.2, s < 0 ? '-x' : 'x');
    }
    k.panes(0, y + 0.9, f, w * 0.58, 1.7, 1.15, 2.2, '-z');
    for (const s of [-1, 1]) k.rail([[s * w * 0.3, y + h, f + 0.2], [s * (w / 2 - 0.15), y + h, f + r], [s * (w / 2 - 0.15), y + h, a]]);
    k.rail([[-w / 2, y + h, a - 0.1], [w / 2, y + h, a - 0.1]]);
    y += h;
  }
  // Vehicle door in the stern
  k.quad('paint', 0x57636a, [-B * 0.3, 1, L / 2 + 0.03], [B * 0.3, 1, L / 2 + 0.03], [B * 0.3, D - 0.4, L / 2 + 0.03], [-B * 0.3, D - 0.4, L / 2 + 0.03]);
  const top = zf + n * 2.4;
  const roof = bridge(k, { w: B * 0.66, l: clamp(L * 0.06, 4.5, 9), y, z: top + 3, wing: B * 0.98, wingL: 2.6 });
  mast(k, { y: roof, z: top + 4, h: clamp(L * 0.05, 4, 8), w: clamp(L / 140, 0.5, 1), radar: 2.6 });
  const zs = L * 0.2, s0 = clamp(L / 150, 0.45, 1.1);
  for (const s of L > 60 ? [-1, 1] : [0]) {
    funnel(k, { x: s * B * 0.34, y, z: zs, w: 3.6 * s0, l: 8 * s0, h: 8 * s0, hex: accent, band: WHITE, pipes: 2, rake: 0.24 });
  }
  for (const s of [-1, 1]) for (let i = 0; i < (L > 120 ? 3 : 1); i += 1) lifeboat(k, s * (B / 2 - 0.6), y - h + 0.4, -L * 0.06 + i * 12, L > 120 ? 9 : 6, ORANGE, s);
  if (!k.lite) for (let i = 0; i < 24; i += 1) k.box('paint', pick(k, [0x2f6ea1, WHITE, 0xd9913a]), 1.8, 0.45, 0.6, (k.rand() - 0.5) * B * 0.45, y, lerp(L * 0.02, L * 0.15, k.rand()));
  mooring(k, hull, { s: clamp(L / 170, 0.45, 1), rails: false });
  return { hull, nameH: [D * 0.42, D * 0.74] };
}

export function tourBoat(k, { L, B, T }) {
  const topside = pick(k, [WHITE, 0x1d4a72, 0x23563f, WHITE]), accent = topside === WHITE ? pick(k, [0x1d4a72, 0xb33a2c, 0x23563f]) : 0xe8e4d8;
  const D = clamp(0.9 + L * 0.026, 1.2, 2.4);
  const hull = makeHull(k, {
    L, B, T, topside, deck: [[0, D], [0.6, D], [1, D + L * 0.026]], bulwark: [[0, 0.35], [0.8, 0.4], [1, 0.6]], rake: L * 0.07, entry: [0.32, 0.22], nose: [1.1, 1.6],
    transom: [0.8, 0.92], counter: 0.3, deckHex: 0x7c8b8c, bootTop: 0.25, stripe: { hex: accent, h: 0.2, drop: 0.16 }, mat: 'gloss', trim: { hex: 0x2a2f31, w: 0.14 },
  });
  const f = -L / 2 + L * 0.2, a = L / 2 - L * 0.07, w = B * 0.86, h = 2.3, mid = (f + a) / 2;
  k.box('paint', WHITE, w, h, a - f, 0, D, mid, { td: 0.985 });
  for (const s of [-1, 1]) k.panes(s * w / 2, D + 0.85, mid, a - f - 0.6, 1.55, 1.05, 1.8, s < 0 ? '-x' : 'x');
  k.panes(0, D + 0.85, f, w - 0.3, 1.3, 1.05, 1.5, '-z');
  k.box('teak', 0xffffff, B * 0.94, 0.12, a - f + 1, 0, D + h, mid, { bottom: true, shade: 1 });
  k.railBox(B * 0.92, a - f + 0.9, 0, D + h + 0.12, mid, 1.05);
  const y = D + h + 0.12, roof = bridge(k, { w: B * 0.5, l: 2.8, y, z: f + 2, h: 2.3, sill: 0.8, mullion: 1.1, roofHex: accent });
  // Open upper deck with benches under an awning
  const za = lerp(f, a, 0.62), al = (a - f) * 0.36;
  for (const s of [-1, 1]) for (const o of [-1, 0, 1]) k.bar('paint', WHITE, [s * w * 0.46, y, za + o * al / 2], [s * w * 0.46, y + 2.2, za + o * al / 2], 0.045);
  k.box('cloth', accent, w, 0.1, al + 0.6, 0, y + 2.2, za, { bottom: true, shade: 1 });
  for (let z = f + 5; z < a - 1; z += 1.25) for (const s of [-1, 1]) {
    k.box('teak', 0xffffff, w * 0.34, 0.42, 0.4, s * w * 0.24, y, z);
    k.box('teak', 0xffffff, w * 0.34, 0.45, 0.07, s * w * 0.24, y + 0.42, z + 0.2);
  }
  k.radar(0, roof, f + 2, 1.3);
  k.bar('paint', WHITE, [0, roof, f + 2.8], [0, roof + 2.4, f + 2.8], 0.05);
  k.cyl('paint', accent, 0.34, 0.3, 1.9, 0, y, f + 4.6, { seg: 12, sz: 1.5 });
  k.cyl('paint', BLACK, 0.31, 0.29, 0.35, 0, y + 1.9, f + 4.6, { seg: 12, sz: 1.5 });
  k.stack(0, y + 2.4, f + 4.6, 0.2);
  for (const s of [-1, 1]) {
    k.rail(hull.edge(s, f, -L / 2 + 0.8, { inset: 0.12, steps: 8 }), 0.8);
    bitts(k, s * B * 0.34, D, L / 2 - 1, 0.4);
    for (let i = 0; i < 4; i += 1) { const z = lerp(L * 0.38, L * 0.08, i / 3); k.cyl('gloss', 0x1b2024, 0.16, 0.16, 0.75, s * (hull.half(z, D) + 0.14), D - 0.7, z, { seg: 8 }); }
  }
  return { hull, nameH: [D * 0.5, D * 0.92] };
}

/** Yacht deckhouse: rounded, raked and glazed all round. */
function lounge(k, { w, y, h, z0, z1, hex = WHITE, rake = 1.6, aftRake = 0.6, sill = 0.42, glass = 0.4, roof = 0.5, over = 1.4, nose = 0.75 }) {
  const ring = (t, g = 0) => {
    const f = z0 + rake * t - g, a = z1 - aftRake * t + g, s = 1 - t * 0.07, q = w * nose, W = w / 2 * s + g;
    return [[-W, a], [-W, f + q], [-W * 0.86, f + q * 0.42], [-W * 0.55, f + q * 0.1], [0, f], [W * 0.55, f + q * 0.1], [W * 0.86, f + q * 0.42], [W, f + q], [W, a]];
  };
  const layer = (mat, col, t0, t1, g = 0) => {
    const A = ring(t0, g), C = ring(t1, g);
    k.prism(mat, col, A, y + t0 * h, y + t1 * h, { top: (p) => C[A.indexOf(p)], open: true, shade: 1 });
  };
  layer('gloss', hex, 0, sill);
  layer('glass', 0xffffff, sill, sill + glass, 0.015);
  layer('gloss', hex, sill + glass, 1);
  const R = ring(1).map(([px, pz], i, l) => [px * 1.06, pz + (i === 0 || i === l.length - 1 ? over : -0.35)]);
  k.prism('gloss', hex, R, y + h, y + h + roof * 0.35, { shade: 1 });
  k.prism('gloss', hex, R.map((p) => p).reverse().reverse(), y + h - 0.05, y + h, { shade: 1 });
  return y + h + roof * 0.35;
}

export function yacht(k, { L, B, T }) {
  const topside = pick(k, [WHITE, WHITE, 0x18283c, 0x8e989d, WHITE]), hullWhite = topside === WHITE;
  const s = L / 45, D = clamp(1 + L * 0.036, 1.25, 4.6);
  const hull = makeHull(k, {
    L, B, T, topside, mat: 'gloss', deck: [[0, D * 0.5], [0.075, D * 0.5], [0.082, D], [0.5, D * 1.04], [1, D * 1.42]], bulwark: [[0.13, 0], [0.16, L * 0.013], [1, L * 0.017]],
    rake: L * 0.11, rakePow: 1.25, entry: [0.42, 0.34], nose: [1, 1.32], transom: [0.82, 0.86], counter: 0.2, sternRake: L * 0.01, deckMat: 'teak', deckHex: 0xffffff,
    bootTop: 0.12 + L * 0.004, boot: hullWhite ? 0x1b3350 : 0xdfe3e4, bottom: 0x1f2a38, trim: { hex: WHITE, w: 0.12 },
  });
  for (const sd of [-1, 1]) {
    // Long hull windows amidships
    const h0 = D * 0.5, h1 = D * 0.72;
    k.sheet('glass', 0xffffff, (u, v) => { const z = lerp(L * 0.16, -L * 0.2, u), h = lerp(h0, h1, v); return [sd * (hull.half(z, h) + 0.02), h, z]; }, 18, 1, { flip: sd < 0 });
  }
  const H = clamp(L * 0.052, 1.55, 2.55);
  const bow = -L / 2;
  let top;
  if (L > 24) {
    top = lounge(k, { w: B * 0.78, y: D, h: H, z0: bow + L * 0.3, z1: bow + L * 0.8, rake: L * 0.03, over: L * 0.08 });
    k.rail([[-B * 0.4, top, bow + L * 0.87], [B * 0.4, top, bow + L * 0.87]], 0.95);
    const y1 = top;
    top = lounge(k, { w: B * 0.68, y: y1, h: H * 0.96, z0: bow + L * 0.36, z1: bow + L * 0.68, rake: L * 0.035, over: L * 0.07 });
    k.eye = [0, y1 + H * 0.66, bow + L * 0.355];
    if (L > 40) {
      const y2 = top;
      top = lounge(k, { w: B * 0.5, y: y2, h: H * 0.9, z0: bow + L * 0.44, z1: bow + L * 0.58, rake: L * 0.03, over: L * 0.05 });
      k.rail([[-B * 0.34, y2, bow + L * 0.75], [B * 0.34, y2, bow + L * 0.75]], 0.95);
    }
    // Raked mast arch with domes
    const zm = bow + L * 0.55;
    k.box('gloss', WHITE, B * 0.2, H * 1.3, L * 0.045, 0, top, zm, { tw: 0.5, td: 0.5, sz: L * 0.022 });
    k.box('gloss', WHITE, B * 0.5, 0.14, L * 0.02, 0, top + H * 0.75, zm + L * 0.014, { bottom: true });
    for (const o of [-1, 1]) k.ball('gloss', 0xf3f5f5, 0.42 * clamp(s, 0.6, 1.4), o * B * 0.2, top + H * 0.75 + 0.55 * clamp(s, 0.6, 1.4), zm + L * 0.014);
    k.radar(0, top + H * 1.3, zm + L * 0.02, 1.7);
    // Sun loungers, spa pool and tender
    for (let i = 0; i < 4; i += 1) k.box('cloth', 0xe8dfcc, B * 0.13, 0.35, L * 0.04, lerp(-B * 0.27, B * 0.27, i / 3), y1, bow + L * 0.82);
    k.cyl('gloss', WHITE, B * 0.1, B * 0.1, 0.55, 0, hull.deckY(bow + L * 0.22), bow + L * 0.22, { seg: 20 });
    k.cyl('glass', 0x8fe6f2, B * 0.085, B * 0.085, 0.03, 0, hull.deckY(bow + L * 0.22) + 0.55, bow + L * 0.22, { seg: 20 });
    k.box('cloth', 0xe8dfcc, B * 0.42, 0.4, L * 0.05, 0, hull.deckY(bow + L * 0.28), bow + L * 0.285);
    for (const o of [-1, 1]) k.stack(o * B * 0.26, 0.5, L / 2 - L * 0.02, 0.18);
  } else {
    // Flybridge cruiser
    top = lounge(k, { w: B * 0.76, y: D, h: H, z0: bow + L * 0.3, z1: bow + L * 0.7, rake: L * 0.09, over: L * 0.14, nose: 0.55 });
    k.eye = [0, top + 1.2, bow + L * 0.47];
    k.box('gloss', WHITE, B * 0.6, 0.6, L * 0.05, 0, top, bow + L * 0.46, { td: 0.6 });
    k.box('glass', 0xffffff, B * 0.58, 0.42, 0.06, 0, top + 0.58, bow + L * 0.45, { sz: 0.25, shade: 1 });
    for (const o of [-1, 1]) {
      k.box('cloth', 0xe8dfcc, B * 0.2, 0.75, L * 0.045, o * B * 0.15, top, bow + L * 0.54);
      k.bar('metal', 0xe3e7e9, [o * B * 0.3, top, bow + L * 0.72], [o * B * 0.26, top + 1.7, bow + L * 0.67], 0.05);
      k.stack(o * B * 0.26, 0.3, L / 2 - 0.1, 0.09);
    }
    k.box('gloss', WHITE, B * 0.56, 0.09, L * 0.16, 0, top + 1.7, bow + L * 0.61, { bottom: true });
    k.radar(0, top + 1.8, bow + L * 0.62, 0.9);
    k.rail([[-B * 0.36, top, bow + L * 0.55], [-B * 0.36, top, bow + L * 0.82], [B * 0.36, top, bow + L * 0.82], [B * 0.36, top, bow + L * 0.55]], 0.75, 'rail', 0xf3f6f7);
    k.box('cloth', 0xe8dfcc, B * 0.6, 0.45, L * 0.05, 0, D, bow + L * 0.86);
  }
  for (const o of [-1, 1]) k.rail(hull.edge(o, bow + L * 0.55, bow + L * 0.015, { inset: 0.1, steps: 16 }), clamp(L * 0.02, 0.55, 0.9), 'rail', 0xf3f6f7);
  k.box('teak', 0xffffff, B * 0.76, 0.1, L * 0.045, 0, 0.32, L / 2 + L * 0.018, { bottom: true });
  if (L > 45) rib(k, B * 0.24, hull.deckY(bow + L * 0.16) + 0.1, bow + L * 0.17, 5.4);
  return { hull, nameZ: 0.68, nameH: [D * 0.5, D * 0.82], flagZ: bow + L * 0.955, flagY: D * 0.5 };
}

function sail(k, tack, clew, head, belly, hex = 0xf1efe6) {
  k.sheet('cloth', hex, (u, v) => {
    const e = 1 - v, roach = Math.sin(v * Math.PI) * 0.06 * (tack[2] - clew[2]);
    const p = [0, 1, 2].map((i) => lerp(lerp(tack[i], clew[i], u), head[i], v));
    return [p[0] + Math.sin(u * Math.PI * 0.86) * belly * (0.35 + e * 0.65) * Math.min(1, e * 6), p[1], p[2] - roach * u];
  }, 12, 20, { shade: (q, u, v) => (Math.abs((v * 7) % 1 - 0.5) > 0.47 ? 0.86 : 1) });
}

function rig(k, { L, y, z, h, boomY, boomL, bowZ, bowY, beam, sails, jibFoot = 0.94 }) {
  const top = y + h;
  k.cyl('metal', 0xd9dde0, 0.0065 * h + 0.03, 0.004 * h + 0.02, h, 0, y, z, { seg: 10, sz: 1.5 });
  for (const t of [0.36, 0.66]) k.box('metal', 0xd9dde0, beam * (1 - t * 0.5) * 0.72, 0.05, 0.12, 0, y + h * t, z, { bottom: true });
  k.bar('metal', 0xd9dde0, [0, boomY, z + 0.1], [0, boomY + 0.12, z + boomL], 0.08, 8);
  const wire = 0.012 + L * 0.0004, W = (a, b) => k.bar('metal', 0xbfc6ca, a, b, wire, 3);
  W([0, bowY, bowZ], [0, top - 0.2, z]);
  W([0, y * 0.6, L / 2 - 0.4], [0, top, z]);
  for (const s of [-1, 1]) {
    W([s * beam * 0.46, y * 0.8, z + 0.35], [s * beam * 0.72 * 0.82 / 2, y + h * 0.36, z]);
    W([s * beam * 0.72 * 0.82 / 2, y + h * 0.36, z], [s * beam * 0.72 * 0.67 / 2, y + h * 0.66, z]);
    W([s * beam * 0.72 * 0.67 / 2, y + h * 0.66, z], [0, top - 0.3, z]);
  }
  k.lamp(0xfff3d0, 0, top + 0.12, z, 0.07);
  if (sails) {
    sail(k, [0, boomY + 0.22, z + 0.18], [-boomL * 0.1, boomY + 0.26, z + boomL * 0.96], [0, top - 0.3, z + 0.16], -boomL * 0.12);
    const j0 = [0, bowY + 0.7, bowZ + 0.25];
    sail(k, j0, [-beam * 0.24, bowY + 1.1, lerp(bowZ, z, jibFoot)], [0, lerp(bowY, top, 0.9), lerp(bowZ, z, 0.89)], -boomL * 0.14);
  } else {
    // Main stowed on the boom under its cover, headsail rolled on the forestay
    k.sheet('cloth', 0x1d3a5c, (u, v) => { const a = v * Math.PI * 2, r = 0.19 * (1 - u * 0.35) * clamp(L / 14, 0.7, 2); return [Math.cos(a) * r * 0.75, boomY + 0.2 + Math.sin(a) * r, z + 0.2 + u * boomL * 0.94]; }, 8, 10);
    k.bar('cloth', 0xeceae1, [0, bowY + 0.6, bowZ + 0.15], [0, lerp(bowY, top, 0.9), lerp(bowZ, z, 0.89)], 0.05 + L * 0.0022, 7);
  }
}

export function sailboat(k, { L, B, T, sails }) {
  const topside = pick(k, [WHITE, WHITE, 0x1b2f4a, 0x7c2b28, 0x26443a]), D = 0.55 + L * 0.052;
  const hull = makeHull(k, {
    L, B, T: Math.min(T, L * 0.05), topside, mat: 'gloss', deck: [[0, D * 0.88], [0.5, D * 0.92], [1, D * 1.12]], bulwark: 0.06, rake: L * 0.05, rakePow: 1, entry: [0.62, 0.6], nose: [1, 1.12],
    run: 0.5, transom: [0.52, 0.72], counter: 0.15, sternRake: -L * 0.012, deckMat: 'teak', deckHex: 0xffffff, bootTop: 0.12, boot: topside === WHITE ? 0x1b3350 : WHITE, bottom: 0x1f2a38,
    stripe: { hex: topside === WHITE ? 0x1b3350 : WHITE, h: 0.05, drop: 0.12 }, trim: { hex: WHITE, w: 0.07 },
  });
  const zm = -L * 0.06, y = D * 0.92, w = B * 0.5, ch = 0.34 + L * 0.008;
  const trunk = [[-w * 0.5, L * 0.16], [-w * 0.52, -L * 0.04], [-w * 0.34, -L * 0.2], [0, -L * 0.24], [w * 0.34, -L * 0.2], [w * 0.52, -L * 0.04], [w * 0.5, L * 0.16]];
  k.prism('gloss', WHITE, trunk, y, y + ch, { top: ([px, pz]) => [px * 0.86, pz + (pz < 0 ? 0.35 : 0)], shade: 0.95 });
  for (const s of [-1, 1]) k.sheet('glass', 0xffffff, (u, v) => { const z = lerp(L * 0.13, -L * 0.03, u); return [s * (w * lerp(0.5, 0.52, u) * lerp(0.965, 0.895, v) + 0.015), y + ch * lerp(0.3, 0.76, v), z]; }, 4, 1, { flip: s < 0 });
  for (const z of [-L * 0.13, -L * 0.29]) k.box('glass', 0xffffff, 0.55, 0.05, 0.55, 0, z > -L * 0.2 ? y + ch : hull.deckY(z), z, { shade: 1 });
  // Cockpit, coamings, wheel and sprayhood
  k.box('teak', 0xb9b0a4, w * 0.9, 0.05, L * 0.2, 0, y + 0.02, L * 0.29);
  for (const s of [-1, 1]) {
    k.box('gloss', WHITE, 0.28, 0.32, L * 0.24, s * w * 0.55, y, L * 0.28);
    k.cyl('metal', 0xd9dde0, 0.11, 0.09, 0.2, s * w * 0.55, y + 0.32, L * 0.24, { seg: 10 });
    k.rail(hull.edge(s, L / 2 - 0.2, -L / 2 + L * 0.03, { inset: 0.08, steps: 18 }), 0.62, 'rail', 0xf3f6f7);
  }
  k.sheet('metal', 0xd9dde0, (u, v) => { const a = u * Math.PI * 2, b = v * Math.PI * 2, r = 0.55 + Math.cos(b) * 0.025; return [Math.cos(a) * r, y + 0.75 + Math.sin(a) * r, L * 0.37 + Math.sin(b) * 0.025]; }, 24, 5);
  k.box('gloss', WHITE, 0.24, 0.85, 0.24, 0, y, L * 0.355);
  k.sheet('cloth', 0x1d3a5c, (u, v) => { const a = u * Math.PI; return [Math.cos(a) * w * 0.52, y + ch * 0.8 + Math.sin(a) * 0.62 * (0.35 + 0.65 * v), L * 0.1 + v * L * 0.07]; }, 12, 4);
  rig(k, { L, y: y + ch * 0.8, z: zm, h: L * 1.24, boomY: y + ch + 0.75, boomL: L * 0.36, bowZ: -L / 2 + L * 0.02, bowY: hull.deckY(-L / 2), beam: B, sails });
  k.eye = [w * 0.5, y + 1.75, L * 0.395];
  return { hull, nameZ: 0.62, nameH: [D * 0.42, D * 0.74], flagZ: L / 2 - 0.15, flagS: 0.8 };
}

export function catamaran(k, { L, B, T, sails }) {
  const D = 0.75 + L * 0.055, hb = B * 0.17, off = B / 2 - hb / 2;
  let hull;
  for (const s of [-1, 1]) {
    // Each float is a full hull of its own, written to one side of the centreline
    const part = k.parts, sub = (k.parts = {});
    hull = makeHull(k, {
      L, B: hb, T: Math.min(T, 1.1), topside: WHITE, mat: 'gloss', deck: [[0, D * 0.42], [0.075, D * 0.42], [0.085, D * 0.94], [1, D * 1.05]], bulwark: 0, rake: L * 0.008, entry: [0.5, 0.42], nose: [1, 1.35],
      transom: [0.6, 0.86], counter: 0.15, deckHex: 0xdfe3e2, bootTop: 0.12, boot: 0x2b5876, bottom: 0x1f2a38, trim: { hex: WHITE, w: 0.05 },
    });
    k.sheet('glass', 0xffffff, (u, v) => { const z = lerp(L * 0.2, -L * 0.18, u), h = lerp(D * 0.55, D * 0.74, v); return [s * (hull.half(z, h) + 0.015), h, z]; }, 10, 1, { flip: s < 0 });
    k.parts = part;
    for (const [key, p] of Object.entries(sub)) {
      const q = k.part(key), base = q.pos.length / 3;
      for (let i = 0; i < p.pos.length; i += 3) q.pos.push(p.pos[i] + s * off, p.pos[i + 1], p.pos[i + 2]);
      for (const f of ['nor', 'uv', 'col']) for (const x of p[f]) q[f].push(x);
      for (const x of p.idx) q.idx.push(base + x);
    }
  }
  const f = -L * 0.17, a = L * 0.36, y = D * 0.94;
  k.box('gloss', WHITE, B - hb, D * 0.42, a - f, 0, D * 0.54, (f + a) / 2, { bottom: true });
  k.box('teak', 0xffffff, B - hb * 1.4, 0.03, L * 0.2, 0, y + 0.02, a - L * 0.1);
  k.box('metal', 0xd9dde0, B - hb, 0.2, 0.24, 0, D * 0.86, -L / 2 + L * 0.05, { bottom: true });
  k.sheet('net', 0x3a4145, (u, v) => [lerp(-1, 1, v) * (off - hb * 0.35), D * 0.9, lerp(f, -L / 2 + L * 0.055, u)], 1, 1, { flip: true, uv: (q) => [q[0], q[2]] });
  const top = lounge(k, { w: B * 0.74, y, h: 1.55, z0: f + 0.2, z1: L * 0.16, rake: 1, over: L * 0.2, sill: 0.3, glass: 0.45, nose: 0.42 });
  for (const s of [-1, 1]) {
    k.bar('gloss', WHITE, [s * B * 0.36, y, a - 0.2], [s * B * 0.36, top, a - 0.3], 0.07);
    k.rail([[s * (B / 2 - 0.1), y, a], [s * (B / 2 - 0.1), D, -L / 2 + 0.6]], 0.62, 'rail', 0xf3f6f7);
  }
  k.box('gloss', WHITE, 1.1, 0.75, 0.4, -B * 0.2, top, L * 0.1);
  k.box('cloth', 0xe8dfcc, 1.3, 0.7, 0.6, -B * 0.2, top, L * 0.17);
  k.box('cloth', 0xe8dfcc, B * 0.5, 0.45, 0.8, 0, y, a - 0.6);
  rig(k, { L, y: top - 0.1, z: -L * 0.03, h: L * 1.22, boomY: top + 1, boomL: L * 0.42, bowZ: -L / 2 + L * 0.055, bowY: D * 0.95, beam: B * 0.55, sails, jibFoot: 0.9 });
  k.eye = [-B * 0.2, top + 1.6, L * 0.1];
  const half = (z, h) => off + hull.half(z, h);
  return { hull: { ...hull, half, B }, nameZ: 0.68, nameH: [D * 0.6, D * 0.86], noStern: true, flagX: off, flagZ: a + 0.15, flagY: y, flagS: 0.8 };
}
