import { useSyncExternalStore } from 'react';
import { startAuthentication, startRegistration } from '@simplewebauthn/browser';

// The browser's side of the logbook. It is kept on the server and opened with a passkey, so nobody is asked for
// anything, and nothing is requested, until they start one.

/** The copy on GitHub Pages is plain files, with no server to keep a logbook. */
export const HAS_LOGBOOK = !/\.github\.io$/.test(window.location.hostname);

const FLAG = 'shipfinder_logbook_open';
const flag = {
  get: () => { try { return localStorage.getItem(FLAG) === '1'; } catch { return false; } },
  set: (on) => { try { if (on) localStorage.setItem(FLAG, '1'); else localStorage.removeItem(FLAG); } catch { /* asked again next visit */ } },
};

// Ships saved on this device that the logbook doesn't have yet. Kept until it does, so a dropped connection loses none.
const WAITING = 'shipfinder_logbook_waiting';
const waiting = {
  get: () => { try { return JSON.parse(localStorage.getItem(WAITING)) || []; } catch { return []; } },
  set: (ships) => { try { if (ships.length) localStorage.setItem(WAITING, JSON.stringify(ships)); else localStorage.removeItem(WAITING); } catch { /* nowhere to keep them */ } },
};

const CLOSED = { status: 'closed', name: '', hasCode: false, sightings: [] };
// closed: nobody signed in. loading and lost: signed in, but the logbook hasn't arrived or can't be reached. open: here.
let state = { ...CLOSED, status: HAS_LOGBOOK && flag.get() ? 'loading' : 'closed' };
const listeners = new Set();
const set = (next) => {
  state = { ...state, ...next };
  listeners.forEach((f) => f());
};
const subscribe = (f) => {
  listeners.add(f);
  return () => listeners.delete(f);
};
export const useLogbook = () => useSyncExternalStore(subscribe, () => state);

const LOST = 'The logbook can’t be reached. Check your connection and try again.';

async function ask(method, path = '', body) {
  let res, data;
  try {
    res = await fetch(`/logbook${path}`, { method, credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body && JSON.stringify(body) });
    data = await res.json();
  } catch {
    throw new Error(LOST);
  }
  if (res.ok) return data;
  if (res.status === 401) {
    flag.set(false);
    set(CLOSED);
  }
  throw Object.assign(new Error(data.error || LOST), { status: res.status });
}

/** Browsers report every passkey problem as an exception; these are the ones a person can do something about. */
async function withPasskey(run) {
  try {
    return await run();
  } catch (err) {
    const name = err?.cause?.name || err?.name;
    if (name === 'NotAllowedError' || name === 'AbortError') throw new Error('No passkey was used. Try again when you’re ready.');
    if (name === 'InvalidStateError') throw new Error('This device already has a passkey for your logbook.');
    if (name === 'NotSupportedError' || name === 'ConstraintError' || /not supported/i.test(err?.message || '')) throw new Error('This device can’t make a passkey. Try your phone, or turn on a screen lock.');
    throw err;
  }
}

const recent = (list) => [...list].sort((a, b) => b.seen - a.seen);
const opened = ({ name, hasCode, sightings }) => {
  flag.set(true);
  set({ status: 'open', name, hasCode, sightings });
};

/** Ships saved on this device join the ones in the logbook the first time it is opened here. */
async function enter(book, local) {
  const known = new Set(book.ships.map((s) => String(s.mmsi)));
  const extra = local.filter((s) => !known.has(String(s.mmsi)));
  opened(book);
  waiting.set(extra);
  if (extra.length) await ask('PUT', '/ships', { ships: extra }).then(() => waiting.set([])).catch(() => {});
  return [...extra, ...book.ships];
}

export const logbook = {
  /** Fetches a logbook opened on an earlier visit. Gives its saved ships, or null when there is none to show. */
  async load() {
    if (!HAS_LOGBOOK || !flag.get()) return null;
    set({ status: 'loading' });
    try {
      return await enter(await ask('GET'), waiting.get());
    } catch (err) {
      if (err.status !== 401) set({ status: 'lost' });
      return null;
    }
  },
  async create(name, local) {
    const optionsJSON = await ask('POST', '/passkey/new', { name });
    const made = await withPasskey(() => startRegistration({ optionsJSON }));
    return enter(await ask('POST', '/passkey/save', made), local);
  },
  async open(local) {
    const optionsJSON = await ask('POST', '/passkey/ask');
    const used = await withPasskey(() => startAuthentication({ optionsJSON }));
    return enter(await ask('POST', '/passkey/check', used), local);
  },
  async openWithCode(code, local) {
    return enter(await ask('POST', '/open', { code }), local);
  },
  async addPasskey() {
    const optionsJSON = await ask('POST', '/passkey/new', {});
    const made = await withPasskey(() => startRegistration({ optionsJSON }));
    await ask('POST', '/passkey/save', made);
  },
  async newCode() {
    const { code } = await ask('POST', '/code');
    set({ hasCode: true });
    return code;
  },
  async close() {
    await ask('POST', '/close');
    flag.set(false);
    waiting.set([]);
    set(CLOSED);
  },
  async erase() {
    await ask('DELETE');
    flag.set(false);
    waiting.set([]);
    set(CLOSED);
  },
  saveShip: (ship) => (state.status === 'closed' ? Promise.resolve() : ask('PUT', '/ships', { ships: [ship] })),
  removeShip: (mmsi) => (state.status === 'closed' ? Promise.resolve() : ask('DELETE', `/ships/${mmsi}`)),
  async putSighting({ id = crypto.randomUUID(), ...sighting }) {
    const kept = await ask('PUT', `/sightings/${id}`, sighting);
    set({ sightings: recent([kept, ...state.sightings.filter((s) => s.id !== id)]) });
    return kept;
  },
  async removeSighting(id) {
    const before = state.sightings;
    set({ sightings: before.filter((s) => s.id !== id) });
    try {
      await ask('DELETE', `/sightings/${id}`);
    } catch (err) {
      if (state.status !== 'closed') set({ sightings: before });
      throw err;
    }
  },
};
