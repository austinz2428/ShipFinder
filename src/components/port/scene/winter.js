// The season outside: snow lying at the port now, from the weather service's current analysis, and harbour ice
// worked out from how cold the last two months have been. Off the network, the harbour is simply drawn without either.

const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const NONE = { snow: 0, ice: 0, bare: false, depth: 0 };
const cache = new Map();

export function winterFrom({ depth, days, fresh }) {
  // Frost piles up day by day and a thaw takes it off again. Salt water freezes colder and needs far more of it.
  const point = fresh ? 0 : -1.8;
  let frost = 0;
  days.forEach((t) => { if (Number.isFinite(t)) frost = Math.max(0, frost + point - t); });
  const recent = days.slice(-10).filter(Number.isFinite), mean = recent.reduce((s, t) => s + t, 0) / (recent.length || 1);
  return {
    depth, snow: depth >= 0.01 ? 0.45 + 0.55 * smooth(0.01, 0.1, depth) : 0,
    ice: smooth(fresh ? 30 : 180, fresh ? 260 : 600, frost), bare: recent.length > 0 && mean < 6,
  };
}

export async function loadWinter(info, fresh, signal) {
  if (cache.has(info.id)) return cache.get(info.id);
  // Nowhere this close to the equator does either happen
  if (Math.abs(info.lat) < 33) return NONE;
  const ctl = new AbortController(), stop = () => ctl.abort(), timer = setTimeout(stop, 3500);
  signal.addEventListener('abort', stop);
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${info.lat.toFixed(2)}&longitude=${info.lon.toFixed(2)}&current=snow_depth&daily=temperature_2m_mean&past_days=60&forecast_days=1&timezone=UTC`, { signal: ctl.signal });
    if (!res.ok) throw new Error(`Weather ${res.status}`);
    const d = await res.json(), out = winterFrom({ depth: Number(d.current?.snow_depth) || 0, days: d.daily?.temperature_2m_mean || [], fresh });
    cache.set(info.id, out);
    return out;
  } catch {
    return NONE;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', stop);
  }
}
