import { ageMs, courseOf, dimensionsOf, antennaOf, headingOf, kindColor, shipKind, speedOf } from '../../utils/ship';
import { passes } from '../../utils/filters';
import { pastTime } from '../../utils/playback';
import { isMooredVessel } from '../../utils/vesselFilters';

const FONT = 'Archivo, system-ui, sans-serif';

export const INK = {
  day: { paper: '#fbfcfb', ink: '#10222e', soft: '#50626d', halo: 'rgba(255,255,255,.92)', edge: 'rgba(255,255,255,.95)', accent: '#7accf7', casing: '#10222e' },
  night: { paper: '#0e1a25', ink: '#dce7ed', soft: '#93a7b3', halo: 'rgba(8,19,29,.92)', edge: 'rgba(8,19,29,.95)', accent: '#7accf7', casing: '#08131d' },
};

const HOUR = 3600000;

/** Web Mercator, inlined: Leaflet's own projection is too slow for 50,000 points a frame. */
export function projector(map) {
  const world = 256 * 2 ** map.getZoom();
  const origin = map.containerPointToLayerPoint([0, 0]).add(map.getPixelOrigin());
  return (lat, lon) => {
    const s = Math.sin((Math.max(-85.05, Math.min(85.05, lat)) * Math.PI) / 180);
    return [
      ((lon + 180) / 360) * world - origin.x,
      (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * world - origin.y,
    ];
  };
}

function hullPath(ctx, w, bow, stern) {
  const shoulder = Math.min(bow, w * 2.4);
  ctx.beginPath();
  ctx.moveTo(0, -bow);
  ctx.quadraticCurveTo(w * 0.92, -bow + shoulder * 0.45, w, -bow + shoulder);
  ctx.lineTo(w, stern - w * 0.3);
  ctx.quadraticCurveTo(w, stern, w * 0.7, stern);
  ctx.lineTo(-w * 0.7, stern);
  ctx.quadraticCurveTo(-w, stern, -w, stern - w * 0.3);
  ctx.lineTo(-w, -bow + shoulder);
  ctx.quadraticCurveTo(-w * 0.92, -bow + shoulder * 0.45, 0, -bow);
  ctx.closePath();
}

function label(ctx, text, x, y, c, { size = 11, weight = 560, color = c.ink } = {}) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = c.halo;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function drawTrack(ctx, project, segments, ship, at, c, past) {
  const trace = () => segments.forEach((seg, i) => {
    if (!Array.isArray(seg) || seg.length < 1) return;
    ctx.beginPath();
    seg.forEach((p, j) => {
      const [x, y] = project(p[0], p[1]);
      if (j) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
    const end = seg[seg.length - 1];
    if (!past && i === segments.length - 1 && Math.abs(end[0] - ship.lat) < 0.25 && Math.abs(end[1] - ship.lon) < 0.35) ctx.lineTo(at[0], at[1]);
    ctx.stroke();
  });
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  // Light blue on blue water needs a dark casing to hold its shape
  ctx.strokeStyle = c.casing;
  ctx.lineWidth = 5;
  trace();
  ctx.strokeStyle = c.accent;
  ctx.lineWidth = 2.6;
  trace();
  const first = segments[0]?.[0];
  if (first) {
    const [x, y] = project(first[0], first[1]);
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, 7);
    ctx.fillStyle = c.accent;
    ctx.fill();
    ctx.strokeStyle = c.casing;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.restore();
}

const day = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });

/** Where the ship was each time it was logged. */
function drawSightings(ctx, project, sightings, c) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  sightings.forEach(({ seen, ship }) => {
    if (!Number.isFinite(ship.lat) || !Number.isFinite(ship.lon)) return;
    const [x, y] = project(ship.lat, ship.lon);
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 8, y);
    ctx.lineTo(x, y + 8);
    ctx.lineTo(x - 8, y);
    ctx.closePath();
    ctx.fillStyle = c.paper;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = c.ink;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 2.4, 0, 7);
    ctx.fillStyle = c.ink;
    ctx.fill();
    label(ctx, `Seen ${day.format(seen)}`, x + 13, y, c, { size: 12, weight: 680 });
  });
}

/** The whole route faintly, the part already sailed brightly, and the ship as it was at that moment. */
function drawPast(ctx, project, v, player, metresPerPx, c, dark) {
  const { path } = player, at = player.sample();
  const trace = (upTo) => {
    ctx.beginPath();
    for (let i = 0; i <= upTo; i++) {
      const [x, y] = project(path[i].lat, path[i].lon);
      if (i && path[i].segIdx === path[i - 1].segIdx) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
  };
  const [x, y] = project(at.lat, at.lon);
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  trace(path.length - 1);
  ctx.globalAlpha = 0.4;
  ctx.strokeStyle = c.casing;
  ctx.lineWidth = 3.4;
  ctx.stroke();
  ctx.strokeStyle = c.accent;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.globalAlpha = 1;
  trace(at.index);
  if (!at.gap) ctx.lineTo(x, y);
  ctx.strokeStyle = c.casing;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.strokeStyle = c.accent;
  ctx.lineWidth = 3.2;
  ctx.stroke();

  const { length, beam } = dimensionsOf(v);
  const long = Math.max(26, length ? length / metresPerPx : 0);
  const wide = Math.max(4.6, (beam || (length || 100) / 7) / metresPerPx / 2);
  const r = Math.min(long / 2 + 8, 90);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.strokeStyle = c.casing;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.strokeStyle = c.accent;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  // Hollow while nothing was heard: it lay somewhere past here
  ctx.translate(x, y);
  ctx.rotate((at.course * Math.PI) / 180);
  hullPath(ctx, wide, long / 2, long / 2);
  ctx.fillStyle = at.gap ? c.paper : kindColor(shipKind(v), dark);
  ctx.strokeStyle = at.gap ? c.ink : c.edge;
  ctx.lineWidth = 1.3;
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  label(ctx, pastTime(at.ts), x, y - r - 9, c, { size: 13, weight: 720 });
}

/**
 * Draws every ship and returns the ones on screen as hit targets.
 * With a `player`, the chart steps back to show one ship's past: the others, which are where they are now, only as a trace.
 * `arrive` (0..1) sweeps ships in from west to east on first load; `lock` (0..1) closes the selection ring.
 */
export function drawShips(ctx, map, W, H, o) {
  const c = o.dark ? INK.night : INK.day;
  const project = projector(map);
  const zoom = map.getZoom();
  const now = Date.now();
  const metresPerPx = (156543.03 * Math.cos((map.getCenter().lat * Math.PI) / 180)) / 2 ** zoom;
  const scale = Math.max(0.62, Math.min(1.25, zoom / 8));
  const selectedId = o.selected ? String(o.selected.mmsi) : null;
  const world = 256 * 2 ** zoom;
  const items = [];

  ctx.clearRect(0, 0, W, H);
  let selectedItem = null;
  for (const v of o.vessels) {
    const isSelected = selectedId !== null && String(v.mmsi) === selectedId;
    if (!isSelected && !passes(v, o.filter, now)) continue;
    const age = ageMs(v, now);
    let [x, y] = project(v.lat, v.lon);
    if (x < -40) x += Math.ceil((-40 - x) / world) * world;
    if (x > W + 40 || y < -40 || y > H + 40) continue;
    const item = { v, x, y, age };
    if (isSelected) selectedItem = item;
    else items.push(item);
  }
  // A selected ship can drop out of the feed; keep it on the chart at its last position.
  if (o.selected && !selectedItem) {
    const [x, y] = project(o.selected.lat, o.selected.lon);
    selectedItem = { v: o.selected, x, y, age: ageMs(o.selected, now) };
  }
  items.sort((a, b) => b.age - a.age);

  if (selectedItem && !o.player) {
    const v = selectedItem.v;
    const segs = o.track?.length ? o.track : (!o.past && v.track?.length > 1 ? [v.track] : []);
    if (segs.length) drawTrack(ctx, project, segs, v, [selectedItem.x, selectedItem.y], c, o.past);
  }

  const drawShip = ({ v, x, y, age }, alpha) => {
    const still = isMooredVessel(v);
    const heading = headingOf(v);
    const angle = ((heading ?? 0) * Math.PI) / 180;
    const { length, beam } = dimensionsOf(v);
    const trueLength = length ? length / metresPerPx : 0;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = kindColor(shipKind(v), o.dark);
    ctx.strokeStyle = c.edge;
    ctx.lineWidth = zoom < 6 ? 0.7 : 1.1;

    const speed = speedOf(v);
    if (!still && zoom >= 10 && speed) {
      // Where the ship will be in six minutes if it holds course, as on a bridge display.
      const px = (speed * 185.2) / metresPerPx;
      const course = ((courseOf(v) ?? heading ?? 0) * Math.PI) / 180;
      ctx.save();
      ctx.strokeStyle = c.ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.sin(course) * px, y - Math.cos(course) * px);
      ctx.stroke();
      ctx.restore();
    }

    if (trueLength > 20 && heading !== null) {
      // Close in, ships are drawn at their real size around their real antenna position.
      const a = antennaOf(v);
      const w = Math.max(2, (beam || length / 7) / metresPerPx / 2);
      const bow = a && Math.abs(a.bow + a.stern - length) < 3 ? a.bow / metresPerPx : trueLength / 2;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (a) ctx.translate(((a.starboard - a.port) / 2) / metresPerPx, 0);
      hullPath(ctx, w, bow, trueLength - bow);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (still) {
      ctx.beginPath();
      ctx.arc(x, y, 3.3 * scale, 0, 7);
      ctx.fill();
      ctx.stroke();
    } else {
      const l = 8.4 * scale;
      const w = 3.7 * scale;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, -l);
      ctx.lineTo(w, -l * 0.3);
      ctx.lineTo(w, l * 0.85);
      ctx.lineTo(-w, l * 0.85);
      ctx.lineTo(-w, -l * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    return Math.max(8 * scale, trueLength / 2);
  };

  for (const it of items) {
    let alpha = it.age <= HOUR ? 1 : it.age <= 6 * HOUR ? 0.7 : 0.45;
    if (o.arrive < 1) alpha *= Math.max(0, Math.min(1, (o.arrive * 1.35 - it.x / W) / 0.35));
    if (o.player) alpha *= 0.28;
    if (alpha > 0) drawShip(it, alpha);
  }
  ctx.globalAlpha = 1;
  if (o.player && selectedItem) {
    drawPast(ctx, project, selectedItem.v, o.player, metresPerPx, c, o.dark);
    return [];
  }

  // Names appear once there is room for them, skipping any that would collide.
  if (zoom >= 11 && items.length < 400) {
    const placed = [];
    if (selectedItem && !o.unnamed) {
      ctx.font = `720 13px ${FONT}`;
      const half = Math.max(24, ctx.measureText(selectedItem.v.name || '').width / 2 + 6);
      placed.push([selectedItem.x - half, selectedItem.y - 46, half * 2, 68]);
    }
    let count = 0;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `560 11px ${FONT}`;
    for (let i = items.length - 1; i >= 0 && count < 60; i--) {
      const { v, x, y } = items[i];
      if (!v.name) continue;
      const box = [x + 9, y - 7, ctx.measureText(v.name).width, 14];
      if (placed.some((p) => box[0] < p[0] + p[2] && box[0] + box[2] > p[0] && box[1] < p[1] + p[3] && box[1] + box[3] > p[1])) continue;
      placed.push(box);
      label(ctx, v.name, x + 10, y, c);
      count++;
    }
  }

  if (o.sightings?.length) drawSightings(ctx, project, o.sightings, c);

  if (o.scrub) {
    const [x, y] = project(o.scrub.lat, o.scrub.lon);
    ctx.beginPath();
    ctx.arc(x, y, 6.5, 0, 7);
    ctx.fillStyle = c.accent;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = c.casing;
    ctx.stroke();
  }

  if (selectedItem) {
    const radius = drawShip(selectedItem, 1);
    const { x, y, v } = selectedItem;
    const ease = 1 - (1 - o.lock) ** 3;
    const r = Math.max(15, Math.min(radius + 9, 90)) + (1 - ease) * 46;
    ctx.globalAlpha = 0.25 + ease * 0.75;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    for (let q = 0; q < 4; q++) {
      const a = (q * Math.PI) / 2 + (1 - ease) * 0.9;
      ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      ctx.lineTo(x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6));
    }
    ctx.lineCap = 'square';
    ctx.strokeStyle = c.casing;
    ctx.lineWidth = 5.5;
    ctx.stroke();
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 2.8;
    ctx.stroke();
    ctx.lineCap = 'butt';
    ctx.globalAlpha = 1;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    if (!o.unnamed) label(ctx, v.name || String(v.mmsi), x, y - r - 11, c, { size: 13, weight: 720 });
    items.push(selectedItem);
  }
  return items;
}

/** Port markers, sized by how many ships are in. Names appear where they fit, busiest first. */
export function drawPorts(ctx, map, W, H, { ports, port, dark }) {
  const c = dark ? INK.night : INK.day;
  const project = projector(map);
  const world = 256 * 2 ** map.getZoom();
  const out = [];
  const placed = [];
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ports.forEach(({ port: q, here }) => {
    let [x, y] = project(q.lat, q.lon);
    if (x < -20) x += Math.ceil((-20 - x) / world) * world;
    if (x > W + 20 || y < -20 || y > H + 20) return;
    const chosen = port?.id === q.id;
    const r = 6 + Math.min(7, Math.sqrt(here.length) * 0.7);
    ctx.fillStyle = chosen ? c.accent : c.ink;
    ctx.strokeStyle = chosen ? c.casing : c.paper;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - r, y - r, r * 2, r * 2, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = chosen ? c.casing : c.paper;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.36, 0, 7);
    ctx.fill();
    out.push({ id: q.id, x, y });
    placed.push([x - r, y - r, r * 2, r * 2]);
  });
  ports.forEach(({ port: q, here }) => {
    const hit = out.find((o) => o.id === q.id);
    if (!hit) return;
    const chosen = port?.id === q.id;
    ctx.font = `680 12.5px ${FONT}`;
    const x = hit.x + 9 + Math.min(7, Math.sqrt(here.length) * 0.7);
    const box = [x, hit.y - 8, ctx.measureText(q.name).width, 16];
    if (!chosen && placed.some((p) => box[0] < p[0] + p[2] && box[0] + box[2] > p[0] && box[1] < p[1] + p[3] && box[1] + box[3] > p[1])) return;
    placed.push(box);
    label(ctx, q.name, x, hit.y, c, { size: 12.5, weight: chosen ? 760 : 680 });
  });
  return out;
}
