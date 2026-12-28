/** Lays ship and terminal names over the scene each frame: the largest and nearest first, none covering another. */
export function createTagger({ tags, limit, onShown, skip = () => false, top = 100, left = () => 6 }) {
  let listed = '';
  return ({ size, ships, places }) => {
    const near = ships.filter((s) => s.p && s.L > 20 && s.d < 1200 + s.L * 14 && !skip(s.v)).sort((a, b) => b.L / b.d - a.L / a.d).slice(0, limit);
    const key = near.map((s) => s.id).sort().join();
    if (key !== listed) {
      listed = key;
      onShown(near.map((s) => s.v));
    }
    const taken = [], edge = left(size.w);
    const put = (id, p, show) => {
      const el = tags.current.get(id);
      if (!el) return;
      const w = el.offsetWidth || Number(el.dataset.w) || 120, h = 40;
      if (el.offsetWidth) el.dataset.w = el.offsetWidth;
      const ok = show && p && p.x > w / 2 + edge && p.x < size.w - w / 2 - 6 && p.y > top && p.y < size.h - 20
        && !taken.some((t) => Math.abs(t.x - p.x) < (t.w + w) / 2 + 4 && Math.abs(t.y - p.y) < h * 0.8);
      el.style.visibility = ok ? 'visible' : 'hidden';
      if (!ok) return;
      taken.push({ x: p.x, y: p.y, w });
      el.style.left = `${p.x.toFixed(1)}px`;
      el.style.top = `${p.y.toFixed(1)}px`;
    };
    places.slice().sort((a, b) => a.d - b.d).forEach((s) => put(s.id, s.p, s.d < 7500));
    near.forEach((s) => put(s.id, s.p, true));
  };
}
