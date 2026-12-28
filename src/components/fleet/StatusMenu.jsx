import React from 'react';
import { Popover } from '../ui/controls';
import { aisClient } from '../../services/aisClient';
import { formatAge } from '../../utils/ship';

const COPY = {
  LIVE_RELAY: { label: 'Live', title: 'Receiving live positions', action: 'Reconnect' },
  CONNECTING: { label: 'Connecting', title: 'Connecting to the live feed', body: 'The server can take up to a minute to wake. Saved positions are shown until then.', action: 'Try again' },
  CRON_SNAPSHOT: { label: 'Offline', title: 'Showing saved positions', body: 'Live updates have stopped, so ships may have moved.', action: 'Reconnect' },
};

export default function StatusMenu({ mode, latency, lastSync, total, lakes, compact }) {
  const c = COPY[mode] || COPY.CONNECTING;
  const sync = lastSync ? (typeof lastSync === 'number' ? (lastSync > 1e11 ? lastSync : lastSync * 1000) : Date.parse(lastSync)) : NaN;
  return (
    <Popover
      label={`Connection: ${c.label}`}
      buttonClass={compact ? 'tool' : 'status'}
      panelClass="status-panel"
      trigger={<><i className="lamp" data-mode={mode} />{!compact && c.label}</>}
    >
      {(close) => (
        <>
          <h2>{c.title}</h2>
          {c.body && <p className="quiet">{c.body}</p>}
          <dl className="facts">
            <div><dt>Ships tracked</dt><dd>{total.toLocaleString()}</dd></div>
            <div><dt>On the Great Lakes</dt><dd>{lakes.toLocaleString()}</dd></div>
            {mode === 'LIVE_RELAY' && <div><dt>Response time</dt><dd>{latency} ms</dd></div>}
            {mode !== 'LIVE_RELAY' && Number.isFinite(sync) && <div><dt>Positions saved</dt><dd>{formatAge(Date.now() - sync)}</dd></div>}
          </dl>
          <button type="button" className="secondary" onClick={() => { aisClient.connectCloudRelay(); close(); }}>{c.action}</button>
          <p className="fine">Data from <a href="https://openwaters.io/ais/" target="_blank" rel="noreferrer">Open Waters AIS</a> and <a href="https://www.aishub.net" target="_blank" rel="noreferrer">AISHub</a>.</p>
        </>
      )}
    </Popover>
  );
}
