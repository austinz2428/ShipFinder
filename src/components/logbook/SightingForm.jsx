import React, { useEffect, useId, useRef, useState } from 'react';
import { fetchVesselTrack } from '../../utils/vesselTracks';
import { canPlay, createPlayer } from '../../utils/playback';
import { logbook } from '../../services/logbook';

const MIN = 60000, HOUR = 60 * MIN;
const pad = (n) => String(n).padStart(2, '0');
/** A moment as the date and time field writes it, in local time. */
const toField = (ts) => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

/** The ship as it was at a moment. Where it was then comes from its track, and is left out if nobody heard it. */
async function shipAt(vessel, seen) {
  const { track: _t, _focusTs: _f, ...now } = vessel;
  if (Date.now() - seen < 10 * MIN) return now;
  const { lat: _a, lon: _o, sog: _s, cog: _c, heading: _h, destination: _d, nav_status: _n, last_updated: _l, ...ship } = now;
  const range = { from: seen - 6 * HOUR, to: Math.min(Date.now(), seen + 6 * HOUR) };
  const track = await fetchVesselTrack(vessel.mmsi, undefined, range).catch(() => null);
  if (!canPlay(track?.path)) return ship;
  const player = createPlayer(track.path);
  if (seen < player.start - 10 * MIN || seen > player.end + 10 * MIN) return ship;
  const at = player.sample(Math.max(player.start, Math.min(player.end, seen)));
  return at.gap ? ship : { ...ship, lat: at.lat, lon: ((((at.lon + 180) % 360) + 360) % 360) - 180, ...(at.sog === null ? {} : { sog: at.sog }) };
}

/** Logs a ship, or changes a sighting already logged. `places` are the last few used, offered again. */
export default function SightingForm({ vessel, sighting, places, onDone, onCancel, onDelete }) {
  const [opened] = useState(() => Date.now());
  const [when, setWhen] = useState(() => toField(sighting?.seen ?? opened));
  const [place, setPlace] = useState(sighting?.place || '');
  const [note, setNote] = useState(sighting?.note || '');
  const [busy, setBusy] = useState(false);
  const [fault, setFault] = useState(null);
  const placeField = useRef(null);
  const whenField = useRef(null);
  const id = useId();
  useEffect(() => { placeField.current.focus({ preventScroll: true }); }, []);

  const save = async (e) => {
    e.preventDefault();
    const typed = new Date(when).getTime();
    if (!when || !Number.isFinite(typed) || typed > Date.now()) {
      setFault({ when: true, text: when ? 'Choose a time that has already passed.' : 'Choose when you saw it.' });
      whenField.current.focus();
      return;
    }
    // The field holds minutes; an untouched time keeps its seconds
    const before = sighting?.seen ?? opened;
    const seen = when === toField(before) ? before : typed;
    setBusy(true);
    setFault(null);
    try {
      const ship = sighting && seen === sighting.seen ? sighting.ship : await shipAt(sighting ? { ...vessel, ...sighting.ship } : vessel, seen);
      onDone(await logbook.putSighting({ id: sighting?.id, mmsi: Number(vessel.mmsi), seen, place, note, ship }));
    } catch (err) {
      setFault({ text: err.message });
      setBusy(false);
    }
  };

  return (
    <form className="sighting-form" noValidate onSubmit={save} aria-label={sighting ? 'Change sighting' : 'Log a sighting'}>
      <label className="field">
        <span>When</span>
        <input ref={whenField} type="datetime-local" value={when} max={toField(Date.now())} onChange={(e) => setWhen(e.target.value)} aria-invalid={fault?.when || undefined} aria-describedby={`${id}-fault`} />
      </label>
      <label className="field">
        <span>Where you were</span>
        <input ref={placeField} type="text" value={place} maxLength={80} placeholder="Canal Park, Duluth" onChange={(e) => setPlace(e.target.value)} />
      </label>
      {!place && places.length > 0 && (
        <div className="places-used" role="group" aria-label="Places you’ve used">
          {places.map((p) => <button key={p} type="button" onClick={() => { setPlace(p); placeField.current.focus(); }}>{p}</button>)}
        </div>
      )}
      <label className="field">
        <span>Notes</span>
        <textarea value={note} maxLength={1000} rows={3} onChange={(e) => setNote(e.target.value)} />
      </label>
      <p id={`${id}-fault`} className="fault" role="alert">{fault?.text}</p>
      <div className="form-actions">
        <button type="submit" className="primary" disabled={busy}>{busy ? 'Saving' : sighting ? 'Save changes' : 'Save sighting'}</button>
        <button type="button" className="text-button" onClick={onCancel}>Cancel</button>
        {onDelete && <button type="button" className="text-button danger" onClick={onDelete}>Delete</button>}
      </div>
    </form>
  );
}
