import React from 'react';
import { AlertTriangle, Bell, Info, Layers, Moon, AlertOctagon, Sun } from 'lucide-react';
import { Popover, Segmented, Switch } from '../ui/controls';
import { CHART_KEY_ITEMS, CHART_LAYER_GROUPS } from '../../utils/seamapStyle';
import { BASE_CHARTS, previewOf } from './baseCharts';

const ALERT_ICON = { CRIT: AlertOctagon, WARN: AlertTriangle, INFO: Info };

export function ChartMenu({ base, onBase, layers, onLayers, units, onUnits }) {
  return (
    <Popover label="Chart options" panelClass="chart-panel" trigger={<Layers size={18} />}>
      {() => (
        <>
          <h2>Chart</h2>
          <div className="bases" role="group" aria-label="Chart type">
            {Object.entries(BASE_CHARTS).map(([key, b]) => (
              <button key={key} type="button" aria-pressed={base === key} onClick={() => onBase(key)}>
                <i className="preview" data-photo={key === 'satellite' || undefined}>{b.url
                  ? <img src={previewOf(key)} alt="" loading="lazy" />
                  : (
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect width="48" height="48" fill="#dff0fa" />
                      <path d="M0 30Q14 20 26 30T48 26V48H0Z" fill="#a9d6f0" />
                      <path d="M0 0H30Q24 14 12 14T0 24Z" fill="#f3dfa6" stroke="#8a7a4c" />
                      <circle cx="32" cy="32" r="7" fill="none" stroke="#0a699e" strokeWidth="1.5" />
                      <path d="M32 22V42M22 32H42" stroke="#0a699e" />
                    </svg>
                  )}</i>
                <span>{b.label}</span>
              </button>
            ))}
          </div>
          <div className="menu-row">
            <span>Depths and sizes in</span>
            <Segmented label="Units" value={units} onChange={onUnits} options={[{ value: 'ft', label: 'Feet' }, { value: 'm', label: 'Metres' }, { value: 'fa', label: 'Fathoms' }]} />
          </div>
          {base === 'seamap' && (
            <>
              {CHART_LAYER_GROUPS.map((g) => (
                <Switch key={g.key} checked={layers[g.key] !== false} onChange={(on) => onLayers({ ...layers, [g.key]: on })}>{g.label}</Switch>
              ))}
              <details className="symbols">
                <summary>What the chart symbols mean</summary>
                <ul>
                  {CHART_KEY_ITEMS.map((i) => <li key={i.label}><i className={i.swatch} /><span><b>{i.label}</b> {i.note}</span></li>)}
                </ul>
              </details>
            </>
          )}
        </>
      )}
    </Popover>
  );
}

export function AlertsMenu({ alerts, onPick }) {
  return (
    <Popover label={`Alerts (${alerts.length})`} panelClass="alerts-panel" trigger={<><Bell size={18} />{alerts.length > 0 && <span className="badge">{alerts.length}</span>}</>}>
      {(close) => (
        <>
          <h2>Alerts</h2>
          {alerts.length === 0
            ? <p className="quiet">Nothing unusual reported in the last 45 minutes.</p>
            : (
              <ul>
                {alerts.map((a) => {
                  const Icon = ALERT_ICON[a.level] || Info;
                  return (
                    <li key={a.id}>
                      <button type="button" onClick={() => { close(); onPick(a); }}>
                        <Icon size={17} data-level={a.level} aria-hidden="true" />
                        <span>
                          <b>{a.vessel}</b>
                          <span>{a.title.replace(' · ', ', ')}{a.strait && a.strait !== 'High Seas' ? `, ${a.strait}` : ''}</span>
                        </span>
                        <time>{a.time.replace(/^(\d+)m ago$/, '$1 min ago')}</time>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
        </>
      )}
    </Popover>
  );
}

export function NightButton({ dark, onToggle }) {
  const text = dark ? 'Use day colours' : 'Use night colours';
  return <button type="button" className="tool" aria-label={text} title={text} onClick={onToggle}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>;
}
