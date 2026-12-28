import { useCallback, useEffect, useRef, useState } from 'react';

export function useMediaQuery(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

/** Samples a fast-changing value, but lets the first non-empty one through immediately. */
export function useSampled(value, ms, isEmpty) {
  const [held, setHeld] = useState(value);
  const latest = useRef(value);
  latest.current = value;
  useEffect(() => {
    const id = setInterval(() => setHeld(latest.current), ms);
    return () => clearInterval(id);
  }, [ms]);
  const ready = isEmpty(held) && !isEmpty(value);
  useEffect(() => {
    if (ready) setHeld(latest.current);
  }, [ready]);
  return held;
}

export function usePersisted(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Private mode or full storage: the setting just will not outlive the visit.
    }
  }, [key, value]);
  return [value, setValue];
}

export function useDismiss(open, onClose, refs) {
  const close = useRef(onClose);
  close.current = onClose;
  const inside = useCallback((t) => refs.some((r) => r.current?.contains(t)), refs);
  useEffect(() => {
    if (!open) return undefined;
    const down = (e) => { if (!inside(e.target)) close.current(false); };
    const key = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      close.current(true);
    };
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('keydown', key, true);
    return () => {
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('keydown', key, true);
    };
  }, [open, inside]);
}
