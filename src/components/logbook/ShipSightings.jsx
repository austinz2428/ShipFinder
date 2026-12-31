import React, { useMemo, useRef, useState } from 'react';
import { Pencil } from 'lucide-react';
import Gate from './Gate';
import SightingForm from './SightingForm';
import { useLogbook } from '../../services/logbook';

const year = new Date().getFullYear();
const near = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const far = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
export const seenAt = (ts) => (new Date(ts).getFullYear() === year ? near : far).format(ts);

const SHOWN = 3;

/** The times this ship was logged, and the way to log it again. */
export default function ShipSightings({ vessel, saved, onEntered, onDelete, onShowDay }) {
  const { status, sightings } = useLogbook();
  const [mode, setMode] = useState(null); // null, 'gate', 'new' or the id being changed
  const [fresh, setFresh] = useState(null);
  const [all, setAll] = useState(false);
  const add = useRef(null);
  const mine = useMemo(() => sightings.filter((s) => String(s.mmsi) === String(vessel.mmsi)), [sightings, vessel.mmsi]);
  const places = useMemo(() => [...new Set(sightings.map((s) => s.place).filter(Boolean))].slice(0, 3), [sightings]);
  const finish = () => {
    setMode(null);
    requestAnimationFrame(() => add.current?.focus({ preventScroll: true }));
  };

  return (
    <section className="sightings">
      <h2>{mine.length > 1 ? `Seen ${mine.length} times` : mine.length ? 'Seen once' : 'Sightings'}</h2>
      {mode === 'gate' && status === 'closed' && <Gate title="Start a logbook to keep your sightings" saved={saved} onEntered={(ships) => { onEntered(ships); setMode('new'); }} onCancel={finish} />}
      {mode === 'new' && <SightingForm vessel={vessel} places={places} onCancel={finish} onDone={(s) => { setFresh(s.id); finish(); }} />}
      {mine.length > 0 && (
        <ul>
          {(all ? mine : mine.slice(0, SHOWN)).map((s) => (
            <li key={s.id} data-fresh={s.id === fresh || undefined}>
              {mode === s.id ? (
                <SightingForm vessel={vessel} sighting={s} places={places} onCancel={finish} onDone={finish} onDelete={() => { finish(); onDelete(s); }} />
              ) : (
                <>
                  <svg viewBox="0 0 18 18" width="18" aria-hidden="true"><path d="M9 1.5 16.5 9 9 16.5 1.5 9Z" /><circle cx="9" cy="9" r="2.2" /></svg>
                  <div>
                    <button type="button" className="sighting-when" title="Show its route that day" onClick={() => onShowDay(s)}>{seenAt(s.seen)}</button>
                    {s.place && <p>{s.place}</p>}
                    {s.note && <p className="sighting-note">{s.note}</p>}
                  </div>
                  <button type="button" className="icon-button" aria-label={`Change sighting of ${seenAt(s.seen)}`} title="Change" onClick={() => setMode(s.id)}><Pencil size={15} /></button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      {mine.length > SHOWN && !all && <button type="button" className="text-button more" onClick={() => setAll(true)}>Show all {mine.length}</button>}
      {!mode && (status === 'lost'
        ? <p className="quiet">Your logbook can’t be reached right now.</p>
        : <button ref={add} type="button" className="secondary" disabled={status === 'loading'} onClick={() => setMode(status === 'open' ? 'new' : 'gate')}>Log a sighting</button>)}
    </section>
  );
}
