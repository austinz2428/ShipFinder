import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SpeedTrace from './SpeedTrace';
import { Segmented } from '../ui/controls';
import { SPANS, earlier, isDefault, later, nameOf } from '../../utils/periods';

/** Where the ship has been: the last day to begin with, or any day, week or month of the past year. */
export default function Route({ state, period, onPeriod, onRetry, onScrub, player, onPlay }) {
  const back = earlier(period), on = later(period);
  const credits = !isDefault(period) && state.data?.credits;
  return (
    <section className="route">
      <div className="route-head">
        <h2 aria-live="polite">{nameOf(period)}</h2>
        <button type="button" className="icon-button" aria-label={`${SPANS.find((s) => s.value === period.span).label} before`} title="Earlier" disabled={!back} onClick={() => onPeriod(back)}><ChevronLeft size={18} /></button>
        <button type="button" className="icon-button" aria-label={`${SPANS.find((s) => s.value === period.span).label} after`} title="Later" disabled={!on} onClick={() => onPeriod(on)}><ChevronRight size={18} /></button>
      </div>
      <Segmented label="How much of its route to show" options={SPANS} value={period.span} onChange={(span) => onPeriod({ ...period, span })} />
      <SpeedTrace state={state} latest={isDefault(period)} onRetry={onRetry} onScrub={onScrub} player={player} onPlay={onPlay} />
      {credits?.length > 0 && <p className="fine">Heard by {credits.join('; ')}, through Open Waters AIS.</p>}
    </section>
  );
}
