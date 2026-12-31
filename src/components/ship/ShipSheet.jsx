import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Bookmark, Box, Check, ChevronUp, Copy, LocateFixed } from 'lucide-react';
import CompassDial from './CompassDial';
import HullPlan from './HullPlan';
import Route from './Route';
import Tides from './Tides';
import ShipSightings from '../logbook/ShipSightings';
import { HAS_LOGBOOK } from '../../services/logbook';
import { getExternalPhotoLinks, lookupVerifiedShipPhoto } from '../../utils/vesselPhotos';
import { cargoOf } from '../../utils/cargo';
import { isGreatLakesVessel, isMooredVessel } from '../../utils/vesselFilters';
import {
  ageMs, areaOf, buildReport, courseOf, destinationOf, etaOf, flagOf, formatAge, formatAngle, formatPosition,
  headingOf, imoOf, kindColor, shipKind, speedOf, statusOf,
} from '../../utils/ship';

function Photo({ vessel, onMissing }) {
  const [photo, setPhoto] = useState(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const ctl = new AbortController();
    lookupVerifiedShipPhoto(vessel, ctl.signal)
      .then((res) => { if (!ctl.signal.aborted) (res ? setPhoto(res) : onMissing()); })
      .catch(() => { if (!ctl.signal.aborted) onMissing(); });
    return () => ctl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="photo" data-shown={shown || undefined}>
      <div>
        {photo && (
          <>
            <img src={photo.photoUrl} alt={vessel.name} onLoad={() => setShown(true)} onError={() => { setPhoto(null); onMissing(); }} />
            <a href={photo.pageUrl} target="_blank" rel="noreferrer">Photo: {photo.source}</a>
          </>
        )}
      </div>
    </div>
  );
}

function Fact({ name, children }) {
  return children ? <div><dt>{name}</dt><dd>{children}</dd></div> : null;
}

export default function ShipSheet({ vessel, alert, saved, track, route, period, onPeriod, onRetry, book, units, dark, collapsed, onBack, onToggleSave, onCenter, onOpen3D, onScrub, player, onPlay, onExpand, backTo = 'Ships' }) {
  const [copied, setCopied] = useState('');
  const [noPhoto, setNoPhoto] = useState(false);
  const title = useRef(null);
  const scroller = useRef(null);
  const kind = shipKind(vessel);
  const color = kindColor(kind, dark);
  const still = isMooredVessel(vessel);
  const speed = speedOf(vessel);
  const heading = headingOf(vessel);
  const course = courseOf(vessel);
  const dest = destinationOf(vessel);
  const eta = etaOf(vessel);
  const area = areaOf(vessel);
  const cargo = useMemo(() => cargoOf(vessel, track.data?.sogStats.series), [vessel, track.data]);
  const age = ageMs(vessel);
  const freshwater = isGreatLakesVessel(vessel) && !String(vessel.lake || '').includes('St. Lawrence');

  useEffect(() => { title.current?.focus({ preventScroll: true }); }, []);
  // The peek shows the top of the sheet, so the name must be there.
  useEffect(() => { if (collapsed) scroller.current.scrollTop = 0; }, [collapsed]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildReport(vessel, units, track.status === 'loading' ? null : cargo));
      setCopied('Copied');
    } catch {
      setCopied('Copying was blocked by the browser');
    }
    setTimeout(() => setCopied(''), 2200);
  };

  return (
    <article className="ship" aria-labelledby="ship-name">
      <header className="ship-bar">
        <button type="button" className="text-button" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" />{backTo}</button>
        <span className="spacer" />
        <span className="copy-note" role="status">{copied}</span>
        <button type="button" className="icon-button" onClick={copy} aria-label="Copy ship report" title="Copy ship report">{copied === 'Copied' ? <Check size={17} /> : <Copy size={17} />}</button>
        <button type="button" className="icon-button" onClick={onCenter} aria-label="Center on chart" title="Center on chart"><LocateFixed size={17} /></button>
        <button type="button" className="icon-button save" aria-pressed={saved} onClick={onToggleSave} aria-label={saved ? 'Remove from saved ships' : 'Save ship'} title={saved ? 'Remove from saved ships' : 'Save ship'}>
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </header>

      <div ref={scroller} className="ship-scroll">
        {!collapsed && <Photo vessel={vessel} onMissing={() => setNoPhoto(true)} />}

        <div className="ship-title" onClick={collapsed ? onExpand : undefined}>
          <h1 id="ship-name" ref={title} tabIndex={-1}>{vessel.name || vessel.mmsi}</h1>
          <p>{[vessel.type, flagOf(vessel), area].filter(Boolean).join(', ')}</p>
          {collapsed && (
            <p className="ship-peek">
              <b>{still ? 'Stopped' : `${speed?.toFixed(1) ?? '?'} kn`}</b> {dest && `to ${dest}`}
              <button type="button" className="text-button" onClick={onExpand}><ChevronUp size={16} aria-hidden="true" />Details</button>
            </p>
          )}
        </div>

        <div className="ship-details" inert={collapsed ? '' : undefined}>
          {alert && <p className="note" data-tone={alert.level === 'CRIT' ? 'danger' : alert.level === 'WARN' ? 'caution' : 'info'}>{alert.details}</p>}

          <section className="motion" aria-label="Motion">
            <CompassDial heading={heading} course={course} moving={!still} color={color} />
            <div>
              {still
                ? <p className="motion-still">{statusOf(vessel)}</p>
                : <p className="motion-speed">{speed?.toFixed(1) ?? '?'}<span>kn</span></p>}
              <dl className="facts tight">
                <Fact name="Heading">{formatAngle(heading) || 'Not reported'}</Fact>
                {!still && <Fact name="Course">{formatAngle(course)}</Fact>}
              </dl>
              <p className="signal" data-age={age < 900000 ? 'fresh' : age < 3600000 ? 'recent' : 'old'}>Heard {formatAge(age)}</p>
            </div>
          </section>

          {HAS_LOGBOOK && <ShipSightings vessel={vessel} {...book} />}

          <section>
            <h2>Voyage</h2>
            {dest ? <p className="destination">{dest}</p> : <p className="quiet">No destination reported.</p>}
            <dl className="facts">
              <Fact name="Arrives">{eta}</Fact>
              {!still && <Fact name="Status">{statusOf(vessel)}</Fact>}
              <Fact name="Position">{formatPosition(vessel.lat, vessel.lon)}</Fact>
              {cargo && <Fact name="Cargo">{track.status === 'loading' ? <span className="quiet">Checking the last day’s track</span> : cargo.text}</Fact>}
            </dl>
            {cargo && track.status !== 'loading' && <p className="fine">{cargo.basis === 'estimate' && 'Estimated. '}{cargo.why}</p>}
          </section>

          <Route state={route} period={period} onPeriod={onPeriod} onRetry={onRetry} onScrub={onScrub} player={player} onPlay={onPlay} />

          <section>
            <h2>Hull</h2>
            <HullPlan vessel={vessel} units={units} color={color} />
            <dl className="facts">
              <Fact name="MMSI">{vessel.mmsi}</Fact>
              <Fact name="IMO">{imoOf(vessel)}</Fact>
              <Fact name="Call sign">{vessel.call_sign}</Fact>
            </dl>
            {noPhoto && (
              <p className="fine">Look for photos on {getExternalPhotoLinks(vessel).map((l, i) => (
                <React.Fragment key={l.label}>{i > 0 && ' or '}<a href={l.url} target="_blank" rel="noreferrer">{l.label}</a></React.Fragment>
              ))}.</p>
            )}
          </section>

          {!freshwater && (
            <section>
              <h2>Tide</h2>
              <Tides vessel={vessel} units={units} />
            </section>
          )}
        </div>
      </div>

      <footer className="ship-foot">
        <button type="button" className="primary" onClick={onOpen3D}><Box size={17} aria-hidden="true" />View in 3D</button>
      </footer>
    </article>
  );
}
