import React, { useState } from 'react';
import { Check, Copy, UserRound } from 'lucide-react';
import { Popover } from '../ui/controls';
import { logbook } from '../../services/logbook';

function Account({ name, hasCode, sightings, ships, close, onLeave }) {
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [erasing, setErasing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [said, setSaid] = useState(null);

  const run = async (job, done) => {
    setBusy(true);
    setSaid(null);
    try {
      const got = await job();
      if (done) done(got);
    } catch (err) {
      setSaid({ bad: true, text: err.message });
    }
    setBusy(false);
  };
  const leave = (text) => () => {
    close();
    onLeave(text);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setSaid({ bad: true, text: 'Copying was blocked by the browser. Write the code down instead.' });
    }
  };
  const held = [[sightings, 'sighting'], [ships, 'saved ship']].filter(([n]) => n).map(([n, w]) => `${n.toLocaleString()} ${w}${n === 1 ? '' : 's'}`).join(' and ');

  if (erasing) {
    return (
      <>
        <h2>Delete this logbook?</h2>
        <p className="quiet">{held ? `Its ${held} will be gone for good.` : 'It can’t be brought back.'}</p>
        <div className="form-actions">
          <button type="button" className="secondary danger" disabled={busy} onClick={() => run(logbook.erase, leave('Logbook deleted'))}>{busy ? 'Deleting' : 'Delete logbook'}</button>
          <button type="button" className="text-button" autoFocus onClick={() => setErasing(false)}>Keep it</button>
        </div>
        {said && <p className="fault" role="alert">{said.text}</p>}
      </>
    );
  }
  return (
    <>
      <h2>{name}</h2>
      {code ? (
        <div className="code-box">
          <output>{code}</output>
          <button type="button" className="icon-button" aria-label="Copy backup code" title="Copy" onClick={copy}>{copied ? <Check size={17} /> : <Copy size={17} />}</button>
          <p className="fine">Keep this somewhere safe. It opens your logbook on any device, and it won’t be shown again.</p>
        </div>
      ) : (
        <p className={hasCode ? 'quiet' : 'note'} data-tone={hasCode ? undefined : 'caution'}>{hasCode ? 'You have a backup code. A new one replaces it.' : 'Without a backup code, losing your passkey means losing this logbook.'}</p>
      )}
      <div className="account-actions">
        {!code && <button type="button" className="secondary" disabled={busy} onClick={() => run(logbook.newCode, setCode)}>{hasCode ? 'Replace backup code' : 'Get a backup code'}</button>}
        <button type="button" className="secondary" disabled={busy} onClick={() => run(logbook.addPasskey, () => setSaid({ text: 'Passkey added.' }))}>Add a passkey on this device</button>
        <button type="button" className="secondary" disabled={busy} onClick={() => run(logbook.close, leave('Logbook closed on this device'))}>Close logbook</button>
        <button type="button" className="text-button danger" disabled={busy} onClick={() => setErasing(true)}>Delete logbook</button>
      </div>
      <p className={said?.bad ? 'fault' : 'fine'} role="status">{said?.text}</p>
    </>
  );
}

export default function AccountMenu({ book, ships, onLeave }) {
  return (
    <Popover label="Logbook settings" buttonClass="icon-button account" panelClass="account-panel" trigger={<><UserRound size={18} aria-hidden="true" />{!book.hasCode && <i />}</>}>
      {(close) => <Account name={book.name} hasCode={book.hasCode} sightings={book.sightings.length} ships={ships} close={close} onLeave={onLeave} />}
    </Popover>
  );
}
