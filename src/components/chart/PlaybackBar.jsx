import React, { useEffect, useRef } from 'react';
import { Pause, Play, RotateCcw, X } from 'lucide-react';
import { Segmented } from '../ui/controls';
import { RATES, pastSpeed, pastTime, playWord, stepOf, usePlayer } from '../../utils/playback';

const MIN = 60000;

export function PlayIcon({ player, clock, size = 17 }) {
  if (clock?.playing) return <Pause size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" />;
  if (player && clock.t >= player.end) return <RotateCcw size={size} aria-hidden="true" />;
  return <Play size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" />;
}

/** Transport for a ship's past, laid over the chart it plays on. */
export default function PlaybackBar({ player, name, period, left, onClose }) {
  const clock = usePlayer(player);
  const line = useRef(null);
  const button = useRef(null);
  const at = player.sample(), span = player.end - player.start, done = (clock.t - player.start) / span;

  // The chart first turns to show the whole route, then the ship sets off. Touching anything sooner cancels that.
  useEffect(() => {
    button.current.focus({ preventScroll: true });
    const first = player.get();
    const t = setTimeout(() => { if (player.get() === first) player.play(); }, 900);
    return () => clearTimeout(t);
  }, [player]);

  const drag = (e) => {
    const r = line.current.getBoundingClientRect();
    player.seek(player.start + ((e.clientX - r.left) / r.width) * span);
  };
  const onKeyDown = (e) => {
    const step = stepOf(span);
    const moves = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step, PageDown: -6 * step, PageUp: 6 * step, Home: -span, End: span };
    if (!(e.key in moves)) return;
    e.preventDefault();
    player.seek(clock.t + moves[e.key]);
  };
  const runs = player.runs.map((r) => <i key={r.from} data-kind={r.kind} style={{ left: `${r.from * 100}%`, width: `${(r.to - r.from) * 100}%` }} />);

  return (
    <section className="playback surface" style={{ '--left': `${left}px` }} aria-label={`${period} of ${name}`}>
      <button ref={button} type="button" className="playback-play" aria-label={playWord(player, clock)} title={playWord(player, clock)} onClick={player.toggle}><PlayIcon player={player} clock={clock} size={18} /></button>
      <p className="playback-now"><b>{pastTime(at.ts)}</b><span data-gap={at.gap || undefined}>{pastSpeed(at)}</span></p>
      <Segmented label="Playback speed" options={RATES.map((r) => ({ value: r, label: `${r}×` }))} value={clock.rate} onChange={player.setRate} />
      <button type="button" className="icon-button" aria-label="Close playback" title="Close playback" onClick={onClose}><X size={17} /></button>
      <div
        ref={line}
        className="playback-line"
        role="slider"
        tabIndex={0}
        aria-label="Time"
        aria-valuemin={0}
        aria-valuemax={Math.round(span / MIN)}
        aria-valuenow={Math.round((clock.t - player.start) / MIN)}
        aria-valuetext={`${pastTime(at.ts)}, ${pastSpeed(at)}`}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); player.pause(); drag(e); }}
        onPointerMove={(e) => { if (e.buttons) drag(e); }}
        onKeyDown={onKeyDown}
      >
        <span className="playback-runs">{runs}</span>
        <span className="playback-runs" data-done style={{ clipPath: `inset(-4px ${(1 - done) * 100}% -4px -4px)` }}>{runs}</span>
        <span className="playback-knob" style={{ left: `${done * 100}%` }} />
      </div>
    </section>
  );
}
