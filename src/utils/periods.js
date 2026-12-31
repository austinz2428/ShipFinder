// The stretch of a ship's past being looked at: a length, and the midnight it ends at. No end means it runs up to now.

const DAY = 86400000;
export const SPANS = [{ value: 'day', label: 'Day', days: 1 }, { value: 'week', label: 'Week', days: 7 }, { value: 'month', label: 'Month', days: 30 }];
/** How far back the track service answers for. */
const DEEPEST = 365;

export const NOW = { span: 'day', end: null };
const daysIn = (span) => SPANS.find((s) => s.value === span).days;
const midnight = (ts, plus = 0) => {
  const d = new Date(ts);
  // Through the calendar, so a day the clocks change on still ends at midnight
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + plus).getTime();
};

export const isLatest = (p) => p.end === null;
export const isDefault = (p) => p.end === null && p.span === 'day';

export function rangeOf({ span, end }, now = Date.now()) {
  const days = daysIn(span);
  return end === null ? { from: now - days * DAY, to: now } : { from: midnight(end, -days), to: end };
}

export function earlier({ span, end }, now = Date.now()) {
  const days = daysIn(span);
  const next = end === null ? midnight(now, 1 - days) : midnight(end, -days);
  return midnight(next, -days) < now - DEEPEST * DAY ? null : { span, end: next };
}

export function later({ span, end }, now = Date.now()) {
  if (end === null) return null;
  const next = midnight(end, daysIn(span));
  return { span, end: next > midnight(now) ? null : next };
}

/** The whole day a moment fell on, or the last 24 hours for one today. */
export function dayOf(ts, now = Date.now()) {
  const end = midnight(ts, 1);
  return { span: 'day', end: end > midnight(now) ? null : end };
}

const year = new Date().getFullYear();
const full = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
const fullYear = new Intl.DateTimeFormat(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
const short = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });
const shortYear = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

export function nameOf(period) {
  if (period.end === null) return { day: 'Last 24 hours', week: 'Last 7 days', month: 'Last 30 days' }[period.span];
  const { from, to } = rangeOf(period), last = to - 1;
  const old = new Date(from).getFullYear() !== year;
  if (period.span === 'day') return (old ? fullYear : full).format(from);
  const f = old ? shortYear : short;
  return f.formatRange ? f.formatRange(from, last) : `${f.format(from)} – ${f.format(last)}`;
}
