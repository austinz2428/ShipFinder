import React, { useId, useRef, useState } from 'react';
import { logbook } from '../../services/logbook';

/** Starts a logbook or opens one that exists. `onEntered` gets the ships saved in it. */
export default function Gate({ title, saved, onEntered, onCancel }) {
  const [busy, setBusy] = useState('');
  const [fault, setFault] = useState(null);
  const [withCode, setWithCode] = useState(false);
  const name = useRef(null);
  const code = useRef(null);
  const id = useId();

  const run = async (what, job) => {
    setBusy(what);
    setFault(null);
    try {
      const ships = await job();
      onEntered(ships);
    } catch (err) {
      setFault({ what, text: err.message });
      setBusy('');
    }
  };
  const create = (e) => {
    e.preventDefault();
    const typed = name.current.value.trim();
    if (!typed) {
      setFault({ what: 'create', text: 'Enter a name for the logbook.' });
      name.current.focus();
      return;
    }
    run('create', () => logbook.create(typed, saved));
  };
  const useCode = (e) => {
    e.preventDefault();
    run('code', () => logbook.openWithCode(code.current.value, saved));
  };
  const field = withCode ? 'code' : 'create';

  return (
    <div className="gate">
      <h3>{title}</h3>
      {withCode ? (
        <form onSubmit={useCode}>
          <label className="field">
            <span>Backup code</span>
            <input ref={code} type="text" className="code" autoComplete="off" autoCapitalize="characters" spellCheck="false" autoFocus placeholder="XXXXX-XXXXX-XXXXX-XXXXX" aria-invalid={fault?.what === field || undefined} aria-describedby={`${id}-fault`} />
          </label>
          <div className="form-actions">
            <button type="submit" className="primary" disabled={Boolean(busy)}>{busy === 'code' ? 'Opening' : 'Open logbook'}</button>
            <button type="button" className="text-button" onClick={() => { setWithCode(false); setFault(null); }}>Back</button>
          </div>
        </form>
      ) : (
        <>
          <p className="quiet">You open it with a passkey: your fingerprint, face or screen lock. There’s no email or password, and only you can see what’s in it.</p>
          <form onSubmit={create}>
            <label className="field">
              <span>Your name</span>
              <input ref={name} type="text" maxLength={40} autoComplete="nickname" aria-invalid={(fault?.what === field && !busy) || undefined} aria-describedby={`${id}-fault`} />
            </label>
            <div className="form-actions">
              <button type="submit" className="primary" disabled={Boolean(busy)}>{busy === 'create' ? 'Waiting for your passkey' : 'Start a logbook'}</button>
              {onCancel && <button type="button" className="text-button" onClick={onCancel}>Cancel</button>}
            </div>
          </form>
        </>
      )}
      <p id={`${id}-fault`} className="fault" role="alert">{fault?.text}</p>
      {!withCode && (
        <div className="gate-other">
          <span>Already have one?</span>
          <button type="button" className="text-button" disabled={Boolean(busy)} onClick={() => run('open', () => logbook.open(saved))}>{busy === 'open' ? 'Waiting' : 'Open it'}</button>
          <button type="button" className="text-button" disabled={Boolean(busy)} onClick={() => { setWithCode(true); setFault(null); }}>Use a backup code</button>
        </div>
      )}
    </div>
  );
}
