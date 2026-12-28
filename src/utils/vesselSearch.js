const normalize = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

const index = new WeakMap();
function entry(v) {
  let e = index.get(v);
  if (!e) {
    const name = normalize(v.name);
    e = { name, words: name.split(' '), rest: normalize([v.mmsi, v.imo, v.call_sign, v.type, v.flag, v.lake, v.strait, v.destination].filter(Boolean).join(' ')) };
    index.set(v, e);
  }
  return e;
}

// Edit distance with early exit; only small typos matter here.
function withinDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      row[j] = a[i - 1] === b[j - 1] ? prev[j - 1] : 1 + Math.min(prev[j - 1], prev[j], row[j - 1]);
      if (row[j] < best) best = row[j];
    }
    if (best > max) return false;
    prev = row;
  }
  return prev[b.length] <= max;
}

function score(e, q) {
  if (e.name === q) return 1000;
  if (e.name.startsWith(q)) return 700 - e.name.length;
  if (e.words.some((w) => w.startsWith(q))) return 500 - e.name.length;
  if (e.name.includes(q)) return 300 - e.name.length;
  if (e.rest.split(' ').includes(q)) return 250;
  return 100;
}

/** Exact and partial matches first; typo-tolerant matching only when those come up short. */
export function searchVessels(vessels, rawQuery, limit = 400) {
  const q = normalize(rawQuery);
  if (!q) return [];
  const tokens = q.split(' ');
  const hits = [];
  for (const v of vessels) {
    const e = entry(v);
    if (tokens.every((t) => e.name.includes(t) || (t.length > 2 && e.rest.includes(t)))) hits.push([score(e, q), v]);
  }
  if (hits.length < 5 && q.length >= 4) {
    const seen = new Set(hits.map((h) => h[1].mmsi));
    for (const v of vessels) {
      if (seen.has(v.mmsi)) continue;
      const e = entry(v);
      const ok = tokens.every((t) => t.length >= 4
        ? e.words.some((w) => w.length >= 4 && withinDistance(t, w, t.length >= 6 ? 2 : 1))
        : e.name.includes(t));
      if (ok) hits.push([50, v]);
    }
  }
  return hits.sort((a, b) => b[0] - a[0]).slice(0, limit).map((h) => h[1]);
}
