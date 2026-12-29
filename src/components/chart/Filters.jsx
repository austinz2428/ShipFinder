import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronRight, Search } from 'lucide-react';
import { useDismiss } from '../../hooks';
import { countryName } from '../../utils/flags';
import { SPEEDS } from '../../utils/filters';

const toggled = (set, key) => {
  const next = new Set(set);
  if (!next.delete(key)) next.add(key);
  return next;
};

/**
 * A line in the key that opens its choices beside it, or below it on a phone.
 * The panel hangs off the page itself, because the key clips and scrolls what is inside it.
 */
function FilterLine({ label, value, onClear, wide, children }) {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(null);
  const button = useRef(null);
  const panel = useRef(null);
  const close = (refocus) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };
  useDismiss(open, close, [button, panel]);

  useLayoutEffect(() => {
    if (!open) return undefined;
    const place = () => {
      const b = button.current.getBoundingClientRect(), H = window.innerHeight;
      if (window.innerWidth < 720) setAt({ left: 10, right: 10, top: b.bottom + 12 });
      else setAt({ right: window.innerWidth - button.current.closest('.key').getBoundingClientRect().left + 8, top: Math.max(12, Math.min(b.top - 6, H - panel.current.offsetHeight - 12)) });
    };
    place();
    const away = () => close(false);
    window.addEventListener('resize', away);
    return () => window.removeEventListener('resize', away);
  }, [open]);
  useEffect(() => {
    // On a touch screen, focusing the search box would throw the keyboard over the list
    if (open) (window.matchMedia('(pointer: coarse)').matches ? panel.current : panel.current.querySelector('input, li button'))?.focus({ preventScroll: true });
  }, [open]);

  return (
    <>
      <button ref={button} type="button" className="key-line" aria-haspopup="dialog" aria-expanded={open} data-set={value ? '' : undefined} onClick={() => setOpen((o) => !o)}>
        <span>{label}</span>
        <b>{value || 'Any'}</b>
        <ChevronRight size={14} aria-hidden="true" />
      </button>
      {open && createPortal(
        <div ref={panel} tabIndex={-1} role="dialog" aria-label={`Filter by ${label.toLowerCase()}`} className="filter-panel surface pop" data-wide={wide || undefined} style={at || { visibility: 'hidden' }}>
          <header>
            <h2>{label}</h2>
            {value && <button type="button" className="text-button" onClick={() => { onClear(); (panel.current.querySelector('input') || panel.current).focus(); }}>Any {label.toLowerCase()}</button>}
          </header>
          {children}
        </div>,
        document.body,
      )}
    </>
  );
}

export function SpeedFilter({ speeds, counts, onChange }) {
  const chosen = SPEEDS.filter((s) => speeds.has(s.key));
  const most = Math.max(1, ...SPEEDS.map((s) => counts[s.key] || 0));
  return (
    <FilterLine label="Speed" value={chosen.length === 1 ? chosen[0].label : chosen.length ? `${chosen.length} ranges` : ''} onClear={() => onChange(new Set())}>
      <ul className="filter-list">
        {SPEEDS.map((s) => (
          <li key={s.key}>
            <button type="button" aria-pressed={speeds.has(s.key)} onClick={() => { const next = toggled(speeds, s.key); onChange(next.size === SPEEDS.length ? new Set() : next); }}>
              <span className="tick">{speeds.has(s.key) && <Check size={15} aria-hidden="true" />}</span>
              <span>{s.label}</span>
              <span className="key-count">{(counts[s.key] || 0).toLocaleString()}</span>
              <span className="key-bar" style={{ transform: `scaleX(${(counts[s.key] || 0) / most})` }} />
            </button>
          </li>
        ))}
      </ul>
    </FilterLine>
  );
}

function FlagImage({ code }) {
  const [gone, setGone] = useState(false);
  return <span className="flag">{!gone && <img src={`https://flagcdn.com/w40/${code}.png`} alt="" loading="lazy" onError={() => setGone(true)} />}</span>;
}

/** Countries on the chart first, most ships first; then those with ships elsewhere. */
function FlagList({ flags, counts, onChange }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const list = useRef(null);
  const id = useId();
  // The order is set when the list opens, so rows stay put while ships come and go
  const [order] = useState(() => Object.entries(counts).sort((a, b) => b[1].here - a[1].here || b[1].all - a[1].all).map(([code]) => code));
  const all = useMemo(() => {
    const known = new Set(order);
    return [...order, ...Object.keys(counts).filter((c) => !known.has(c)), ...[...flags].filter((c) => !known.has(c) && !counts[c])];
  }, [order, counts, flags]);
  const q = query.trim().toLowerCase();
  const rows = q ? all.filter((c) => c === q || countryName(c).toLowerCase().split(/[\s(-]+/).some((w, i, words) => words.slice(i).join(' ').startsWith(q))) : all;
  const pick = (code) => onChange(toggled(flags, code));
  const go = (i) => {
    setActive(i);
    list.current?.children[i]?.scrollIntoView({ block: 'nearest' });
  };
  const onKeyDown = (e) => {
    const last = rows.length - 1;
    const moves = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), PageDown: Math.min(last, active + 8), PageUp: Math.max(0, active - 8) };
    if (e.key in moves && last >= 0) {
      e.preventDefault();
      go(moves[e.key]);
    } else if (e.key === 'Enter' && rows[active]) {
      e.preventDefault();
      pick(rows[active]);
    }
  };
  return (
    <>
      <div className="search">
        <Search size={16} aria-hidden="true" />
        <input
          type="text" role="combobox" aria-label="Find a country" placeholder="Find a country" autoComplete="off" spellCheck="false"
          aria-expanded="true" aria-controls={id} aria-activedescendant={rows[active] ? `${id}-${rows[active]}` : undefined}
          value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} onKeyDown={onKeyDown}
        />
      </div>
      {rows.length > 0 ? (
        <ul ref={list} id={id} role="listbox" aria-multiselectable="true" aria-label="Countries" className="filter-list flag-list">
          {rows.map((code, i) => {
            const n = counts[code]?.here || 0;
            return (
              <li key={code} id={`${id}-${code}`} role="option" aria-selected={flags.has(code)} data-active={i === active || undefined} data-none={!n || undefined} onPointerMove={() => setActive(i)} onClick={() => pick(code)}>
                <span className="tick">{flags.has(code) && <Check size={15} aria-hidden="true" />}</span>
                <FlagImage code={code} />
                <span>{countryName(code)}</span>
                <span className="key-count" title={n ? undefined : 'None on this part of the chart'}>{n.toLocaleString()}</span>
              </li>
            );
          })}
        </ul>
      ) : <p className="quiet">{q ? `No ships heard from “${query.trim()}”.` : 'No ships heard yet.'}</p>}
    </>
  );
}

export function FlagFilter({ flags, counts, onChange }) {
  const [only] = flags;
  return (
    <FilterLine label="Flag" wide value={flags.size === 1 ? countryName(only) : flags.size ? `${flags.size} flags` : ''} onClear={() => onChange(new Set())}>
      <FlagList flags={flags} counts={counts} onChange={onChange} />
    </FilterLine>
  );
}
