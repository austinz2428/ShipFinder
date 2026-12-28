import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { useDismiss } from '../../hooks';

/** Radio group with a sliding thumb. Arrow keys move the choice, as with native radios. */
export function Segmented({ label, options, value, onChange, className = '', fit = false }) {
  const ref = useRef(null);
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  const [thumb, setThumb] = useState(null);
  // Labels of uneven length get uneven widths, so the thumb is measured
  useLayoutEffect(() => {
    if (!fit) return undefined;
    const measure = () => { const b = ref.current.querySelectorAll('[role=radio]')[index]; setThumb({ width: b.offsetWidth, transform: `translateX(${b.offsetLeft - 2}px)` }); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [fit, index]);
  const pick = (i) => {
    const next = (i + options.length) % options.length;
    onChange(options[next].value);
    ref.current?.querySelectorAll('[role=radio]')[next]?.focus();
  };
  const onKeyDown = (e) => {
    const moves = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: options.length - 1 };
    if (!(e.key in moves)) return;
    e.preventDefault();
    e.stopPropagation();
    pick(moves[e.key]);
  };
  return (
    <div
      ref={ref}
      role="radiogroup"
      aria-label={label}
      className={`segmented ${className}`}
      data-fit={fit || undefined}
      style={{ '--n': options.length, '--i': index }}
      onKeyDown={onKeyDown}
    >
      <span className="segmented-thumb" aria-hidden="true" style={fit && thumb ? thumb : undefined} />
      {options.map((o, i) => (
        <button key={o.value} type="button" role="radio" aria-checked={i === index} tabIndex={i === index ? 0 : -1} onClick={() => pick(i)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Switch({ checked, onChange, children, note }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="switch-row" onClick={() => onChange(!checked)}>
      <span className="switch-text">
        <span>{children}</span>
        {note && <span className="switch-note">{note}</span>}
      </span>
      <span className="switch" aria-hidden="true"><span /></span>
    </button>
  );
}

/** Listbox select: arrows, Home, End, typeahead, Enter, Escape. */
export function Select({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const button = useRef(null);
  const typed = useRef({ text: '', at: 0 });
  const id = useId();
  const current = options.find((o) => o.value === value) || options[0];

  const close = (refocus) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };
  useDismiss(open, close, [root]);

  const show = () => {
    setActive(Math.max(0, options.indexOf(current)));
    setOpen(true);
  };
  const choose = (i) => {
    onChange(options[i].value);
    close(true);
  };
  const onKeyDown = (e) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        show();
      }
      return;
    }
    const moves = { ArrowDown: Math.min(active + 1, options.length - 1), ArrowUp: Math.max(active - 1, 0), Home: 0, End: options.length - 1 };
    if (e.key in moves) {
      e.preventDefault();
      setActive(moves[e.key]);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Tab') {
      close(false);
    } else if (e.key.length === 1) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 600 ? typed.current.text : '') + e.key.toLowerCase(), at: now };
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) setActive(hit);
    }
  };

  return (
    <div className="select" ref={root}>
      <button
        ref={button}
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        className="select-button"
        onClick={() => (open ? close(false) : show())}
        onKeyDown={onKeyDown}
      >
        {current.label}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {open && (
        <ul role="listbox" id={`${id}-list`} aria-label={label} className="select-list pop">
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={o.value === value}
              data-active={i === active || undefined}
              onPointerMove={() => setActive(i)}
              onClick={() => choose(i)}
            >
              {o.label}
              {o.value === value && <Check size={14} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Button plus panel that opens from it. `children` receives a close function. */
export function Popover({ label, trigger, buttonClass = 'tool', panelClass = '', children }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const panel = useRef(null);
  const close = (refocus) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };
  useDismiss(open, close, [root]);
  useEffect(() => {
    if (open) panel.current?.focus({ preventScroll: true });
  }, [open]);
  return (
    <div className="popover" ref={root}>
      <button ref={button} type="button" className={buttonClass} aria-label={label} title={label} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {trigger}
      </button>
      {open && (
        <div ref={panel} tabIndex={-1} role="dialog" aria-label={label} className={`popover-panel surface pop ${panelClass}`}>
          {children(() => close(true))}
        </div>
      )}
    </div>
  );
}

export function Toast({ toast, onDone }) {
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!toast || held) return undefined;
    const t = setTimeout(onDone, 6000);
    return () => clearTimeout(t);
  }, [toast, held, onDone]);
  return (
    <div className="toast-region" role="status">
      {toast && (
        <div key={toast.id} className="toast" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
          <span>{toast.text}</span>
          {toast.undo && (
            <button type="button" onClick={() => { toast.undo(); onDone(); }}>Undo</button>
          )}
        </div>
      )}
    </div>
  );
}
