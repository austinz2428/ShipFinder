import { clamp, lerp, smooth } from './kit';

/** Piecewise profile through [position, value] stops, eased between them. */
export function profile(stops) {
  return (s) => {
    if (s <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i += 1) {
      if (s <= stops[i][0]) return lerp(stops[i - 1][1], stops[i][1], smooth(stops[i - 1][0], stops[i][0], s));
    }
    return stops[stops.length - 1][1];
  };
}

/**
 * Lofts a ship's hull from a handful of form parameters.
 *
 * L, B, T     length overall, beam, draught
 * deck        deck height above water along the ship: a number or [[s, y], ...], s = 0 stern to 1 bow
 * bulwark     height of plating above the deck, same format
 * rake        how far the stem leans forward between waterline and deck
 * entry       [waterline, deck] length of the tapering bow as a share of L
 * nose        [waterline, deck] roundness of the bow in plan: 1 = knife edge, 2 = half circle
 * run         share of L over which the stern narrows
 * transom     [waterline, deck] stern width as a share of B
 * counter     height at which the stern reaches full length
 */
export function makeHull(k, o) {
  const {
    L, B, T, deck, bulwark = 0, rake = L * 0.03, rakePow = 1.2, entry = [0.3, 0.16], nose = [1.15, 1.9],
    run = 0.22, transom = [0.5, 0.86], counter = 1.2, sternRake = 0, tumble = 0,
    topside, boot = null, bottom = 0x7c2a22, bootTop = 0.6, stripe = null, mat = 'hull',
    deckHex = 0x6d2f27, deckMat = 'deck', trim = null, offset = 0, holeless = true,
  } = o;
  const H = B / 2;
  const deckAt = typeof deck === 'number' ? () => deck : profile(deck);
  const bulAt = typeof bulwark === 'number' ? () => bulwark : profile(bulwark);
  const D = Math.max(deckAt(1) + bulAt(1), deckAt(0.5) + bulAt(0.5));

  const zBow = (h) => -L / 2 + rake * (h >= 0 ? (1 - clamp(h / D, 0, 1)) ** rakePow : 1 + 0.15 * (-h / T));
  const zStern = (h) => {
    const low = h < counter ? L * 0.055 * ((counter - h) / (counter + T)) ** 0.8 : 0;
    return L / 2 - low - sternRake * clamp(h / D, 0, 1);
  };
  const half = (z, h) => {
    const up = clamp(h / D, 0, 1), e = up ** 1.25;
    const u = clamp((z - zBow(h)) / (L * lerp(entry[0], entry[1], e)), 0, 1);
    const q = lerp(nose[0], nose[1], e);
    const fore = (1 - (1 - u) ** 2) ** (1 / q);
    const w = clamp((zStern(h) - z) / (L * run), 0, 1);
    const tr = h >= 0 ? lerp(transom[0], transom[1], smooth(0, Math.max(0.5, counter * 1.6), h)) : transom[0] * (1 - (-h / T) * 0.8);
    const aft = tr + (1 - tr) * (1 - (1 - w) ** 2.2);
    const bilge = Math.min(T * 0.4, H * 0.4);
    const under = h + T < bilge ? 1 - 0.35 * (1 - Math.sqrt(1 - Math.min(1, (bilge - h - T) / bilge) ** 2)) : 1;
    return H * fore * aft * under * (1 - tumble * up);
  };

  // More stations at the ends, where the shape changes, and either side of every deck step
  const n = k.lite ? 22 : 56;
  const ts = new Set();
  for (let i = 0; i <= n; i += 1) {
    const t = i / n;
    ts.add(lerp(t, 0.5 - 0.5 * Math.cos(Math.PI * t), 0.75));
  }
  [deck, bulwark].forEach((p) => Array.isArray(p) && p.forEach(([s]) => s > 0 && s < 1 && ts.add(s)));
  const stops = [...ts].sort((a, b) => a - b);

  const topAt = (s) => deckAt(s) + bulAt(s);
  const point = (side, s, h) => {
    const z = lerp(zStern(h), zBow(h), s);
    return [side * (half(z, h) + offset), h, z];
  };
  const band = (hex, lo, hi, rows) => {
    for (const side of [-1, 1]) {
      k.sheet(mat, hex, (s, v) => point(side, s, lerp(lo(s), hi(s), v)), stops, rows, {
        flip: side < 0,
        uv: (q) => [q[2] + side * 7, q[1]],
        shade: mat === 'hull' ? (q) => 0.86 + 0.14 * smooth(0, 3, q[1]) : null,
      });
    }
    // Transom
    k.sheet(mat, hex, (u, v) => {
      const h = lerp(lo(0), hi(0), v);
      return [lerp(-1, 1, u) * (half(zStern(h), h) + offset), h, zStern(h)];
    }, 6, rows, { uv: (q) => [q[0], q[1]] });
  };
  const c = (y) => () => y;
  band(bottom, c(-T), c(boot ? bootTop * 0.35 : bootTop), 4);
  if (boot) band(boot, c(bootTop * 0.35), c(bootTop), 1);
  if (stripe) {
    band(topside, c(bootTop), (s) => topAt(s) - stripe.drop - stripe.h, k.lite ? 4 : 8);
    band(stripe.hex, (s) => topAt(s) - stripe.drop - stripe.h, (s) => topAt(s) - stripe.drop, 1);
    band(topside, (s) => topAt(s) - stripe.drop, topAt, 2);
  } else band(topside, c(bootTop), topAt, k.lite ? 5 : 10);

  const zAt = (s, h) => lerp(zStern(h), zBow(h), s);
  if (holeless) {
    k.sheet(deckMat, deckHex, (s, u) => {
      const h = deckAt(s), z = zAt(s, h);
      return [lerp(-1, 1, u) * half(z, h) * 0.998, h, z];
    }, stops, [0, 0.5, 1], { flip: true, uv: (q) => [q[0], q[2]] });
  }
  // Rail cap along the top edge of the shell gives the bulwark a visible thickness
  const w = trim?.w ?? 0.22;
  for (const side of [-1, 1]) {
    k.sheet('paint', trim?.hex ?? topside, (s, u) => {
      const h = topAt(s), z = zAt(s, h);
      return [side * Math.max(0, half(z, h) + offset + lerp(0.06, -w, u)), h + 0.03, z];
    }, stops, 1, { flip: side < 0 });
  }

  /** Lays paint over the shell: `at(u, v)` gives [share of length from the stern, height above water]. */
  let coats = 0;
  const paint = (hex, at, nu = 10, nv = 6) => {
    const off = 0.05 + 0.03 * coats;
    coats += 1; // each coat lies just over the one before
    for (const side of [-1, 1]) {
      k.sheet('paint', hex, (u, v) => {
        const [s, h] = at(u, v), z = lerp(zStern(h), zBow(h), s);
        return [side * (half(z, h) + offset + off), h, z - (s > 0.97 ? off : 0)];
      }, nu, nv, { flip: side < 0 });
    }
  };

  const sAt = (z) => clamp((L / 2 - z) / L, 0, 1);
  return {
    L, B, T, D, half, zBow, zStern, paint, topAt,
    deckY: (z) => deckAt(sAt(z)),
    topY: (z) => topAt(sAt(z)),
    /** Points along the deck edge between two z positions, for rails. */
    edge(side, z0, z1, { inset = 0.25, lift = 0, steps = 14 } = {}) {
      return Array.from({ length: steps + 1 }, (_, i) => {
        const z = lerp(z0, z1, i / steps), y = topAt(sAt(z));
        return [side * Math.max(0.02, half(z, y) - inset), y + lift, z];
      });
    },
  };
}
