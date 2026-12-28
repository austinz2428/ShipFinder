import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { Segmented } from '../ui/controls';
import { ageMs, formatAge, formatAngle, headingOf, speedOf, statusOf } from '../../utils/ship';
import { isMooredVessel } from '../../utils/vesselFilters';
import { resolveVesselFlagCode } from '../../utils/vesselBranding';
import { MODELS, shipModelKey } from './ships';
import { unitOf } from './ships/fleet';
import { VIEWS } from './ships/camera';
import './ships/fairway.css';

function countryName(iso) {
  if (!iso) return null;
  try {
    return new Intl.DisplayNames(undefined, { type: 'region' }).of(iso.toUpperCase());
  } catch {
    return iso.toUpperCase();
  }
}

/** The controls, name and inset chart around a ship in 3D, whatever scene it stands in. */
export default function ShipChrome({ vessel, view, onView, onClose, showDrawer, onToggleDrawer, note }) {
  const model = MODELS[shipModelKey(vessel)][0];
  const barge = unitOf(vessel)?.barge;
  const country = countryName(resolveVesselFlagCode(vessel));
  const moored = isMooredVessel(vessel), speed = speedOf(vessel);
  return (
    <>
      <div className="fairway-top">
        <button type="button" className="tool" onClick={onClose}><ArrowLeft size={17} aria-hidden="true" />Chart</button>
        <div className="view-switch surface"><Segmented label="Viewing angle" options={VIEWS} value={view} onChange={onView} /></div>
        <span className="spacer" />
        <button type="button" className="tool" aria-pressed={showDrawer} onClick={onToggleDrawer}><FileText size={17} aria-hidden="true" />Details</button>
      </div>

      <div className="fairway-name" data-shift={showDrawer || undefined}>
        <h1>{vessel.name || vessel.mmsi}</h1>
        <p>
          <b>{moored ? statusOf(vessel) : `${speed?.toFixed(1) ?? '?'} kn`}</b>
          {!moored && headingOf(vessel) !== null && <span>{formatAngle(headingOf(vessel))}</span>}
          <span>Modelled as {/^[aeiou]/i.test(model) ? 'an' : 'a'} {model.replace(/^[A-Z](?=[a-z])/, (c) => (/^(Great|Coast)/.test(model) ? c : c.toLowerCase()))}{barge && ` with ${barge}, the barge it usually pushes`}{country ? `, flag of ${country}` : ', flag not reported'}</span>
          {Number.isFinite(ageMs(vessel)) && <span>Heard {formatAge(ageMs(vessel))}</span>}
          {note && <span role="status">{note}</span>}
        </p>
      </div>
    </>
  );
}
