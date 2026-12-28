import { lerp } from './kit';

export const WHITE = 0xeef0ef, CREAM = 0xe9e4d4, BUFF = 0xd8a24a, STEEL = 0x8d979d, DARK = 0x23282c, BLACK = 0x121416;
export const ORANGE = 0xe2571c, DECK_RED = 0x6f3026, DECK_GREEN = 0x2f5a48, DECK_GREY = 0x6a7278;

/** Stacked accommodation decks with windows, walkways and rails. Returns the top height. */
export function decks(k, {
  w, l, x = 0, y, z, n, h = 2.75, hex = WHITE, win = [0.7, 0.8], pitch = 2.6, slab = 0.45, frontStep = 0, aftStep = 0,
  front = true, aft = true, rails = true, sides = true, sideStep = 0, mat = 'paint', slabHex = hex,
}) {
  let y0 = y, z0 = z - l / 2, z1 = z + l / 2, ww = w;
  for (let i = 0; i < n; i += 1) {
    const len = z1 - z0, mid = (z0 + z1) / 2;
    k.box(mat, hex, ww, h, len, x, y0, mid);
    const sill = y0 + h * 0.42;
    if (!k.lite || i % 2 === 0) {
      if (sides) for (const s of [-1, 1]) k.panes(x + s * ww / 2, sill, mid, len, win[0], win[1], pitch, s < 0 ? '-x' : 'x');
      if (front) k.panes(x, sill, z0, ww, win[0], win[1], pitch, '-z');
      if (aft) k.panes(x, sill, z1, ww, win[0], win[1], pitch * 1.4, 'z');
    }
    y0 += h;
    k.box('paint', slabHex, ww + slab * 2, 0.16, len + slab * 2, x, y0 - 0.16, mid, { shade: 1, bottom: true });
    if (rails) k.railBox(ww + slab * 2 - 0.1, len + slab * 2 - 0.1, x, y0, mid, 1.05);
    z0 += frontStep; z1 -= aftStep; ww -= sideStep;
  }
  return y0;
}

/** Wheelhouse with raked glazing and open wings. Sets the ship's bridge viewpoint. */
export function bridge(k, { w, l, x = 0, y, z, wing = w, hex = WHITE, h = 2.8, eye = true, mullion = 1.5, roofHex = hex, sill = 1.05, wingL = l * 0.5 }) {
  const front = z - l / 2, glassH = h - sill - 0.45;
  if (wing > w) {
    k.box('paint', hex, wing, 0.25, wingL, x, y - 0.25, front + wingL / 2, { bottom: true });
    for (const s of [-1, 1]) {
      const cx = x + s * (w + wing) / 4, span = (wing - w) / 2;
      k.box('paint', hex, span, 1.1, 0.12, cx, y, front + 0.06);
      k.box('paint', hex, span, 1.1, 0.12, cx, y, front + wingL - 0.06);
      k.box('paint', hex, 0.12, 1.1, wingL, x + s * (wing / 2 - 0.06), y, front + wingL / 2);
      k.bar('paint', hex, [x + s * (wing / 2 - 0.4), y - 0.2, front + wingL / 2], [x + s * w / 2, y - Math.min(3, span), front + wingL / 2], 0.12);
      k.box('paint', STEEL, 0.5, 0.35, 0.5, x + s * (wing / 2 - 0.7), y + 1.1, front + 0.6);
    }
  }
  k.box('paint', hex, w, sill, l, x, y, z);
  const flare = 0.35;
  k.box('glass', 0xffffff, w, glassH, l, x, y + sill, z, { tw: (w + flare * 1.2) / w, td: (l + flare * 1.6) / l, shade: 1 });
  const nx = Math.max(2, Math.round(w / mullion)), nz = Math.max(2, Math.round(l / mullion));
  const post = (px, pz, dx, dz) => k.bar('paint', hex, [px, y + sill - 0.03, pz], [px + dx, y + sill + glassH, pz + dz], k.lite ? 0.09 : 0.06, 4);
  for (let i = 0; i <= nx; i += 1) {
    const t = lerp(-1, 1, i / nx);
    post(x + t * w / 2, front - 0.02, t * flare * 0.6, -flare * 0.8);
    post(x + t * w / 2, z + l / 2 + 0.02, t * flare * 0.6, flare * 0.8);
  }
  for (let i = 1; i < nz; i += 1) for (const s of [-1, 1]) {
    const t = lerp(-1, 1, i / nz);
    post(x + s * (w / 2 + 0.02), z + t * l / 2, s * flare * 0.6, t * flare * 0.8);
  }
  k.box('paint', roofHex, w + 0.9, 0.45, l + 1.1, x, y + h - 0.45, z, { bottom: true, shade: 1 });
  k.railBox(w + 0.4, l + 0.5, x, y + h, z, 1);
  // Port and starboard sidelights
  k.lamp(0xff2a22, x - wing / 2, y + 0.7, front + 0.4);
  k.lamp(0x18e060, x + wing / 2, y + 0.7, front + 0.4);
  if (eye) k.eye = [x, y + Math.max(1.75, sill + glassH * 0.6), front - 0.75];
  return y + h;
}

/** Signal mast with scanners, yard, aerials and domes. */
export function mast(k, { x = 0, y, z, h = 9, hex = WHITE, radar = 3.4, domes = true, w = 1 }) {
  k.box('paint', hex, 0.95 * w, h, 1.1 * w, x, y, z, { tw: 0.45, td: 0.45 });
  k.box('paint', hex, 2.6 * w, 0.14, 1.8 * w, x, y + h * 0.42, z - 0.7 * w, { bottom: true });
  k.box('paint', hex, 4.6 * w, 0.14, 0.24, x, y + h * 0.78, z, { bottom: true });
  k.radar(x, y + h * 0.42 + 0.1, z - 1.1 * w, radar, 2.3);
  k.radar(x, y + h, z, radar * 0.62, 3.1);
  k.lamp(0xfff3d0, x, y + h * 0.66, z - 0.6 * w);
  for (const s of [-1, 1]) {
    k.bar('paint', 0xc9cfd3, [x + s * 2.1 * w, y + h * 0.78, z], [x + s * 2.1 * w, y + h * 1.25, z], 0.035, 4);
    if (domes) {
      k.cyl('paint', hex, 0.22 * w, 0.22 * w, 1 * w, x + s * 2.7 * w, y, z + 0.6, { seg: 8 });
      k.ball('gloss', 0xf4f6f6, 0.75 * w, x + s * 2.7 * w, y + 1.55 * w, z + 0.6);
    }
  }
}

/** Rounded funnel casing with livery band, soot cap and uptakes that emit smoke. */
export function funnel(k, { x = 0, y, z, w, l, h, hex, band = null, cap = BLACK, pipes = 3, rake = 0.12, taper = 0.86, square = 0.55, smoke = true }) {
  const at = (v0, v1, off = 0) => (u, v) => {
    const t = lerp(v0, v1, v), a = -u * Math.PI * 2, s = lerp(1, taper, t);
    const f = (c) => Math.sign(c) * Math.abs(c) ** square;
    return [x + f(Math.cos(a)) * (w / 2 * s + off), y + t * h, z + f(Math.sin(a)) * (l / 2 * s + off) + t * h * rake];
  };
  const n = k.lite ? 12 : 32;
  k.sheet('paint', hex, at(0, 0.86), n, 1);
  k.sheet('paint', cap, at(0.86, 1), n, 1);
  if (band) k.sheet('paint', band, at(0.4, 0.68, 0.03), n, 1);
  const zt = z + h * rake;
  k.sheet('paint', 0x1c1e20, (u, v) => {
    const p = at(1, 1)(u, 0);
    return [lerp(x, p[0], v), y + h - 0.15, lerp(zt, p[2], v)];
  }, n, 1, { flip: true });
  const r = Math.min(w, l) * 0.11;
  for (let i = 0; i < pipes; i += 1) {
    const o = pipes === 1 ? 0 : lerp(-0.28, 0.28, i / (pipes - 1)) * l;
    k.cyl('paint', 0x2c2f31, r, r, h * 0.16 + 0.7, x, y + h - 0.2, zt + o, { seg: 10, rx: 0.12 });
  }
  if (smoke) k.stack(x, y + h * 1.16 + 0.6, zt, Math.min(w, l) * 0.28);
}

export function lifeboat(k, x, y, z, len = 8, hex = ORANGE, side = Math.sign(x)) {
  const r = len * 0.17;
  k.ball('gloss', hex, 1, x, y + r, z, { sx: r, sy: r * 0.95, sz: len / 2, seg: 16 });
  k.box('gloss', hex, r * 1.2, r * 0.6, len * 0.42, x, y + r * 1.55, z, { tw: 0.75, td: 0.85 });
  k.panes(x + side * r * 0.6, y + r * 1.72, z, len * 0.4, 0.5, 0.25, 0.8, side < 0 ? '-x' : 'x', { mat: 'glass' });
  if (k.lite) return;
  for (const dz of [-0.33, 0.33]) {
    const zz = z + dz * len;
    k.bar('paint', WHITE, [x - side * r * 1.5, y - 0.6, zz], [x - side * r * 0.9, y + r * 3.2, zz], 0.14);
    k.bar('paint', WHITE, [x - side * r * 0.9, y + r * 3.2, zz], [x + side * r * 0.2, y + r * 3.3, zz], 0.12);
    k.bar('paint', DARK, [x, y + r * 3.2, zz], [x, y + r * 1.8, zz], 0.04, 3);
  }
}

/** Free-fall lifeboat on its launching ramp over the stern. */
export function freefall(k, y, z, x = 0) {
  for (const s of [-1, 1]) {
    k.bar('paint', WHITE, [x + s * 1.3, y + 5.8, z - 5], [x + s * 1.3, y + 2.1, z + 3.4], 0.2);
    k.bar('paint', WHITE, [x + s * 1.3, y, z + 2.6], [x + s * 1.3, y + 2.5, z + 2.6], 0.16);
    k.bar('paint', WHITE, [x + s * 1.3, y, z - 4.4], [x + s * 1.3, y + 5.6, z - 4.4], 0.16);
  }
  const at = (u, v) => {
    const a = -u * Math.PI * 2, e = (v - 0.5) * Math.PI, c = Math.cos(e);
    const px = Math.cos(a) * c * 1.35, py = Math.sin(a) * c * 1.35, pz = Math.sin(e) * 4.6;
    const t = 0.415;
    return [x + px, y + 5.4 + py * Math.cos(t) - pz * Math.sin(t), z - 0.9 + pz * Math.cos(t) + py * Math.sin(t)];
  };
  k.sheet('gloss', ORANGE, at, 14, 10, { flip: true });
}

/** Deck crane: pedestal, slewing cab and a jib stowed along `dir` (-1 forward, 1 aft). */
export function deckCrane(k, { x = 0, y, z, h = 10, jib = 24, hex = WHITE, dir = -1, up = 0.05, r = 1.2 }) {
  k.cyl('paint', hex, r, r * 0.92, h, x, y, z, { seg: 14 });
  k.box('paint', hex, r * 2.6, r * 2.4, r * 3, x, y + h, z, { tw: 0.85, td: 0.8 });
  k.pane(x + r * 0.5, y + h + r * 0.8, z + dir * r * 1.45, r, r * 0.8, dir < 0 ? '-z' : 'z', { mat: 'glass' });
  const y0 = y + h + r * 0.6, y1 = y0 + jib * up;
  for (const s of [-1, 1]) {
    k.bar('paint', hex, [x + s * r * 0.8, y0, z + dir * r * 1.2], [x + s * 0.35, y1, z + dir * jib], 0.24, 4);
  }
  const n = Math.round(jib / 3);
  for (let i = 1; i < n; i += 1) {
    const t = i / n, a = lerp(r * 0.8, 0.35, t), zz = z + dir * lerp(r * 1.2, jib, t);
    k.bar('paint', hex, [x - a, lerp(y0, y1, t), zz], [x + a, lerp(y0, y1, t), zz], 0.1, 3);
  }
  k.bar('paint', DARK, [x, y + h + r * 2.4, z], [x, y1, z + dir * jib], 0.06, 3);
}

export function winch(k, x, y, z, s = 1, hex = 0x4d6b5a) {
  k.box('paint', hex, 3.2 * s, 0.35 * s, 1.6 * s, x, y, z);
  for (const o of [-0.75, 0.55]) {
    k.cyl('paint', 0xc2b79d, 0.5 * s, 0.5 * s, 0.9 * s, x + (o + 0.45) * s, y + 0.85 * s, z, { rz: Math.PI / 2, seg: 10 });
  }
  k.box('paint', hex, 0.5 * s, 1.1 * s, 1.1 * s, x - 1.4 * s, y + 0.3 * s, z);
}

export function bitts(k, x, y, z, s = 1) {
  k.box('paint', DARK, 0.6 * s, 0.12 * s, 1.7 * s, x, y, z);
  for (const o of [-0.5, 0.5]) k.cyl('paint', DARK, 0.2 * s, 0.24 * s, 0.75 * s, x, y, z + o * s, { seg: 8 });
}

/** Mooring decks, anchors, foremast and rails that nearly every merchant ship carries. */
export function mooring(k, hull, { s = 1, foremast = true, rails = true, aftZ = null, foreZ = null, hex = WHITE, anchorH = null } = {}) {
  const { L, half } = hull;
  const fz = foreZ ?? -L / 2 + L * 0.055, az = aftZ ?? L / 2 - 4 * s;
  const fy = hull.deckY(fz), ay = hull.deckY(az), hb = half(fz, fy);
  for (const o of [-1, 1]) {
    winch(k, o * hb * 0.42, fy, fz + 3 * s, s);
    bitts(k, o * hb * 0.8, fy, fz + 6 * s, s);
    bitts(k, o * half(az, ay) * 0.86, ay, az, s);
    const ah = anchorH ?? hull.topY(fz) * 0.7, zA = fz + 1.5 * s, xa = half(zA, ah);
    k.box('paint', 0x1b1d1f, 0.25 * s, 1.9 * s, 0.4 * s, o * (xa + 0.05), ah - 1.6 * s, zA);
    k.box('paint', 0x1b1d1f, 0.35 * s, 0.6 * s, 1.9 * s, o * (xa + 0.1), ah - 1.9 * s, zA);
  }
  winch(k, 0, ay, az - 1.5 * s, s);
  if (foremast) {
    const y = hull.deckY(fz);
    k.cyl('paint', hex, 0.32 * s, 0.18 * s, 9 * s, 0, y, fz + 1.2 * s, { seg: 8 });
    k.box('paint', hex, 2.2 * s, 0.12, 0.8 * s, 0, y + 6.6 * s, fz + 0.8 * s, { bottom: true });
    k.lamp(0xfff3d0, 0, y + 8.2 * s, fz + 0.8 * s, 0.2 * s);
  }
  if (rails) {
    for (const o of [-1, 1]) k.rail(hull.edge(o, L / 2 - 0.4, -L / 2 + L * 0.1, { steps: 26 }), 1.1);
    const y = hull.topY(L / 2), b = half(hull.zStern(y), y) - 0.25;
    k.rail([[-b, y, L / 2 - 0.4], [b, y, L / 2 - 0.4]], 1.1);
  }
}

/** Lattice girder between two points in the same x plane. */
export function truss(k, hex, a, b, w, d, r = 0.12, step = d * 1.3) {
  const n = Math.max(2, Math.round(Math.hypot(b[1] - a[1], b[2] - a[2]) / step));
  const p = (t, sx, top) => [lerp(a[0], b[0], t) + sx * w / 2, lerp(a[1], b[1], t) + (top ? d : 0), lerp(a[2], b[2], t)];
  for (const sx of [-1, 1]) for (const top of [0, 1]) k.bar('paint', hex, p(0, sx, top), p(1, sx, top), r, 4);
  for (let i = 0; i < n; i += 1) {
    const t0 = i / n, t1 = (i + 1) / n;
    for (const sx of [-1, 1]) k.bar('paint', hex, p(t0, sx, i % 2), p(t1, sx, (i + 1) % 2), r * 0.65, 3);
    if (k.lite) continue;
    k.bar('paint', hex, p(t0, -1, 1), p(t0, 1, 1), r * 0.6, 3);
  }
}

export function rib(k, x, y, z, len = 6, hex = 0x33383c, top = 0xd9541e) {
  k.box('gloss', 0xdfe3e4, len * 0.3, len * 0.09, len * 0.88, x, y, z, { shade: 1 });
  for (const s of [-1, 1]) {
    k.bar('gloss', hex, [x + s * len * 0.17, y + len * 0.13, z + len * 0.46], [x + s * len * 0.17, y + len * 0.13, z - len * 0.24], len * 0.055, 10);
    k.bar('gloss', hex, [x + s * len * 0.17, y + len * 0.13, z - len * 0.24], [x, y + len * 0.18, z - len * 0.5], len * 0.055, 10);
  }
  k.box('paint', top, len * 0.13, len * 0.14, len * 0.2, x, y + len * 0.09, z + len * 0.05);
  k.box('paint', BLACK, len * 0.12, len * 0.2, len * 0.1, x, y + len * 0.08, z + len * 0.5);
}

export function tyres(k, hull, side, zs, y, r = 0.55) {
  zs.forEach((z) => {
    const x = side * (hull.half(z, y) + 0.12);
    k.sheet('paint', 0x17191a, (u, v) => {
      const a = u * Math.PI * 2, b = v * Math.PI * 2, R = r * 0.7 + Math.cos(b) * r * 0.3;
      return [x + Math.sin(b) * r * 0.32, y + Math.sin(a) * R, z + Math.cos(a) * R];
    }, k.lite ? 7 : 14, 6);
  });
}
