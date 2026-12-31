import { useSyncExternalStore } from 'react';

// Plays a ship's recorded track back. The clock lives outside React so the chart can redraw every frame without
// the rest of the page following along.

export const RATES = [1, 2, 4];
const PACE = 1800; // At 1x, half an hour passes each second and a full day takes 48 s
const LONGEST = 60; // Weeks and months go by faster, so none takes more than this many seconds
const GAP_SECONDS = 0.6; // However long a ship went unheard, playback is past it in this long
const TURN = 180000; // Course changes are eased over three minutes either side
const RAD = Math.PI / 180;

const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
const mix = (a, b, k) => a + (b - a) * k;
const metres = (a, b) => Math.hypot((b.lon - a.lon) * Math.cos(a.lat * RAD), b.lat - a.lat) * 111320;
const bearing = (a, b) => (Math.atan2((b.lon - a.lon) * Math.cos(((a.lat + b.lat) / 2) * RAD), b.lat - a.lat) / RAD + 360) % 360;

/** Timed positions in order, with longitudes carried past 180 degrees so nothing jumps round the world. */
function prepare(points) {
  const path = [];
  points.forEach((p) => {
    const last = path[path.length - 1];
    if (!Number.isFinite(p.ts) || (last && p.ts <= last.ts)) return;
    path.push({ ...p, lon: last ? last.lon + wrap(p.lon - last.lon) : p.lon });
  });
  // The course over each leg. A ship lying still keeps the one it stopped on.
  let course = null;
  path.forEach((p, i) => {
    const next = path[i + 1];
    if (next && next.segIdx === p.segIdx && metres(p, next) > 40) course = bearing(p, next);
    p.course = course;
  });
  const first = path.find((p) => p.course !== null)?.course ?? 0;
  path.forEach((p) => { if (p.course === null) p.course = first; });
  return path;
}

/** Stretches of the track as fractions of its length in time: moving, stopped, or with nothing heard. */
function stretches(path) {
  const t0 = path[0].ts, span = path[path.length - 1].ts - t0, out = [];
  for (let i = 0; i + 1 < path.length; i += 1) {
    const a = path[i], b = path[i + 1];
    const kind = a.segIdx !== b.segIdx ? 'gap' : (a.sog ?? 1) < 0.5 && (b.sog ?? 1) < 0.5 ? 'still' : 'moving';
    const last = out[out.length - 1], to = (b.ts - t0) / span;
    if (last?.kind === kind) last.to = to;
    else out.push({ kind, from: (a.ts - t0) / span, to });
  }
  return out;
}

export const canPlay = (points) => (points?.length || 0) > 1 && points[points.length - 1].ts > points[0].ts;

export function createPlayer(points) {
  const path = prepare(points), start = path[0].ts, end = path[path.length - 1].ts;
  const pace = Math.max(PACE, (end - start) / 1000 / LONGEST);
  const heard = new Set();
  let snap = { t: start, playing: false, rate: 1 }, frame = 0, before = 0;

  const set = (next) => {
    snap = { ...snap, ...next };
    heard.forEach((f) => f());
  };
  const indexAt = (t) => {
    let lo = 0, hi = path.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (path[mid].ts <= t) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  };

  /** Where the ship was at a moment, reading between its reports but never across a gap in them. */
  const sample = (t = snap.t) => {
    const i = indexAt(t), a = path[i], b = path[i + 1];
    if (!b || t <= a.ts) return { ts: t, lat: a.lat, lon: a.lon, sog: a.sog, course: a.course, gap: false, index: i };
    if (a.segIdx !== b.segIdx) return { ts: t, lat: a.lat, lon: a.lon, sog: null, course: a.course, gap: true, index: i };
    const leg = b.ts - a.ts, k = (t - a.ts) / leg, ease = Math.min(TURN, leg / 2);
    let course = a.course;
    const since = t - a.ts, left = b.ts - t, prev = path[i - 1];
    if (since < ease && prev && prev.segIdx === a.segIdx) course = a.course - wrap(a.course - prev.course) * 0.5 * (1 - since / ease);
    else if (left < ease && path[i + 2]?.segIdx === b.segIdx) course = a.course + wrap(b.course - a.course) * 0.5 * (1 - left / ease);
    const sog = a.sog === null || b.sog === null ? a.sog ?? b.sog : mix(a.sog, b.sog, k);
    return { ts: t, lat: mix(a.lat, b.lat, k), lon: mix(a.lon, b.lon, k), sog, course: (course + 360) % 360, gap: false, index: i };
  };

  const tick = (now) => {
    const dt = Math.min(100, now - before);
    before = now;
    const i = indexAt(snap.t), a = path[i], b = path[i + 1];
    let ahead = dt * pace * snap.rate;
    if (b && a.segIdx !== b.segIdx) ahead = Math.min(b.ts - snap.t, Math.max(ahead, ((b.ts - a.ts) * dt) / (GAP_SECONDS * 1000)));
    const t = Math.min(end, snap.t + ahead);
    if (t < end) frame = requestAnimationFrame(tick);
    set({ t, playing: t < end });
  };
  const pause = () => {
    cancelAnimationFrame(frame);
    if (snap.playing) set({ playing: false });
  };
  const play = () => {
    if (snap.playing) return;
    before = performance.now();
    frame = requestAnimationFrame(tick);
    set({ playing: true, t: snap.t >= end ? start : snap.t });
  };

  return {
    path, start, end, runs: stretches(path), sample, play, pause,
    toggle: () => (snap.playing ? pause() : play()),
    seek: (t) => set({ t: Math.max(start, Math.min(end, t)) }),
    setRate: (rate) => set({ rate }),
    get: () => snap,
    subscribe: (f) => {
      heard.add(f);
      return () => heard.delete(f);
    },
  };
}

const moment = new Intl.DateTimeFormat(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' });

const dated = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

/** A weekday is enough to place the last few days; anything older needs its date. */
export const pastTime = (ts) => (Date.now() - ts > 6 * 86400000 ? dated : moment).format(ts);
/** How far an arrow key moves through a track: ten minutes of a day, in proportion for longer ones. */
export const stepOf = (span) => Math.max(600000, span / 144);
/** What a ship was doing at a moment of its track, in words. */
export const pastSpeed = (at) => (at.gap ? 'No signal' : at.sog === null ? 'Speed not reported' : at.sog < 0.5 ? 'Stopped' : `${at.sog.toFixed(1)} kn`);
export const playWord = (player, clock) => (!player ? 'Play route' : clock.playing ? 'Pause' : clock.t >= player.end ? 'Play again' : 'Play');

const still = () => () => {};
const nothing = () => null;

/** The player's clock, or null when nothing is being played. */
export function usePlayer(player) {
  return useSyncExternalStore(player ? player.subscribe : still, player ? player.get : nothing);
}
