import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import FleetList from './FleetList';
import ShipSheet from '../ship/ShipSheet';
import PortList from '../port/PortList';
import PortSheet from '../port/PortSheet';
import StatusMenu from './StatusMenu';
import SooBoard from '../soo/SooBoard';
import AccountMenu from '../logbook/AccountMenu';
import Gate from '../logbook/Gate';
import SightingList from '../logbook/SightingList';
import { HAS_LOGBOOK, useLogbook } from '../../services/logbook';
import { usePersisted } from '../../hooks';
import { Segmented, Select } from '../ui/controls';
import { searchVessels } from '../../utils/vesselSearch';
import { ageMs, dimensionsOf, speedOf } from '../../utils/ship';

const SORTS = [
  { value: 'length', label: 'Largest' },
  { value: 'speed', label: 'Fastest' },
  { value: 'recent', label: 'Latest signal' },
];

const by = {
  length: (v) => dimensionsOf(v).length || 0,
  speed: (v) => speedOf(v) || 0,
  recent: (v) => -ageMs(v),
};

function sortShips(list, sort) {
  const f = by[sort];
  return list.map((v) => [f(v), v]).sort((a, b) => b[0] - a[0] || a[1].mmsi - b[1].mmsi).map((x) => x[1]);
}

/** Drag the sheet between its peek and full positions on phones. */
function useSheetDrag(ref, collapsed, setCollapsed) {
  const drag = useRef(null);
  const dragged = useRef(false);
  return {
    // A plain click covers taps, the keyboard and screen readers alike; one that ends a drag is ignored.
    onClick: () => {
      if (!dragged.current) setCollapsed(!collapsed);
      dragged.current = false;
    },
    onPointerDown: (e) => {
      dragged.current = false;
      drag.current = { y: e.clientY, last: e.clientY, at: e.timeStamp, v: 0, moved: false };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e) => {
      const d = drag.current;
      if (!d) return;
      const dy = e.clientY - d.y;
      if (Math.abs(dy) > 4) d.moved = true;
      d.v = (e.clientY - d.last) / Math.max(1, e.timeStamp - d.at);
      d.last = e.clientY;
      d.at = e.timeStamp;
      ref.current.style.setProperty('--drag', `${collapsed ? Math.min(0, dy) : Math.max(0, dy)}px`);
      ref.current.dataset.dragging = '';
    },
    onPointerUp: (e) => {
      const d = drag.current;
      drag.current = null;
      if (!d) return;
      delete ref.current.dataset.dragging;
      ref.current.style.removeProperty('--drag');
      dragged.current = d.moved;
      if (!d.moved) return;
      const dy = e.clientY - d.y;
      if (collapsed ? dy < -70 || d.v < -0.4 : dy > 110 || d.v > 0.4) setCollapsed(!collapsed);
    },
    onPointerCancel: () => {
      drag.current = null;
      delete ref.current.dataset.dragging;
      ref.current.style.removeProperty('--drag');
    },
  };
}

export default function Panel({
  all, inView, lakes, lakesAll, saved, scope, onScope, selected, onSelect, collapsed, onCollapse, mobile,
  units, dark, feed, filtered, onClearFilters, shipProps, searchRef, traffic, port, center, onPort, portProps, sooProps, bookProps,
}) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('length');
  const [active, setActive] = useState(-1);
  const [page, setPage] = usePersisted('shipfinder_logbook_page', 'ships');
  const book = useLogbook();
  const sheet = useRef(null);
  const drag = useSheetDrag(sheet, collapsed, onCollapse);
  const deferred = useDeferredValue(query);
  const searching = Boolean(query.trim());

  const results = useMemo(() => (deferred.trim() ? searchVessels(all, deferred) : []), [deferred, all]);
  const source = scope === 'view' ? inView : scope === 'lakes' ? lakes : saved;
  const listed = useMemo(() => sortShips(source, sort), [source, sort]);
  const ships = searching ? results : listed;
  const loading = !all.length;

  useEffect(() => setActive(searching ? 0 : -1), [deferred, scope, sort, searching]);

  const pick = (v) => {
    setQuery('');
    searchRef.current?.blur();
    onSelect(v);
  };

  const pickPort = (id) => {
    setQuery('');
    searchRef.current?.blur();
    onPort(id);
  };

  const onSearchKey = (e) => {
    if (scope === 'ports' && e.key !== 'Escape') {
      const row = e.currentTarget.closest('.panel').querySelector('.port-row');
      if (e.key === 'ArrowDown' && row) {
        e.preventDefault();
        row.focus();
      } else if (e.key === 'Enter' && searching) row?.click();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(0, Math.min(ships.length - 1, a + (e.key === 'ArrowDown' ? 1 : -1))));
    } else if (e.key === 'Enter' && ships.length) {
      // Search again rather than trusting a deferred list that may lag the last keystroke.
      const fresh = searching && deferred !== query ? searchVessels(all, query) : ships;
      const v = fresh[Math.max(0, active)] || fresh[0];
      if (v) pick(v);
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      if (query) setQuery('');
      else e.currentTarget.blur();
    }
  };

  const showShip = selected && !searching;
  const ports = scope === 'ports', soo = scope === 'soo';
  const portRow = ports && port && !showShip && !searching ? traffic.find((r) => r.port.id === port.id) : null;
  const count = ships.length;
  const logged = scope === 'saved' && HAS_LOGBOOK && !searching;
  const heading = searching
    ? `${count === 400 ? 'Over 400' : count.toLocaleString()} ${count === 1 ? 'match' : 'matches'}`
    : `${count.toLocaleString()} ${count === 1 ? 'ship' : 'ships'}`;

  return (
    <section className="panel" data-collapsed={collapsed || undefined} data-ship={showShip || portRow ? '' : undefined} aria-label={ports ? 'Ports' : soo ? 'Soo Locks' : 'Ships'}>
      <div className="panel-head surface">
        <div className="brand">
          <span className="brand-name">ShipFinder</span>
          <StatusMenu {...feed} />
        </div>
        <div className="search">
          <Search size={17} aria-hidden="true" />
          <input
            ref={searchRef}
            type="text"
            role={ports ? undefined : 'combobox'}
            aria-label={ports ? 'Find a port' : 'Find a ship'}
            aria-expanded={ports ? undefined : searching}
            aria-controls={ports ? undefined : 'fleet-list'}
            aria-autocomplete={ports ? undefined : 'list'}
            aria-activedescendant={!ports && searching && active >= 0 && ships[active] ? `fleet-${active}` : undefined}
            placeholder={ports ? (mobile ? 'Find a port' : 'Port, country or code') : mobile ? 'Find a ship' : 'Name, MMSI or destination'}
            autoComplete="off"
            spellCheck="false"
            enterKeyHint="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value && collapsed) onCollapse(false);
            }}
            onKeyDown={onSearchKey}
          />
          {query
            ? <button type="button" className="icon-button" aria-label="Clear search" onClick={() => { setQuery(''); searchRef.current?.focus(); }}><X size={16} /></button>
            : !mobile && <kbd title="Press / to search">/</kbd>}
          {!mobile && (
            <button type="button" className="icon-button" aria-expanded={!collapsed} aria-label={collapsed ? 'Show ships' : 'Hide ships'} title={collapsed ? 'Show ships' : 'Hide ships'} onClick={() => onCollapse(!collapsed)}>
              {collapsed ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </button>
          )}
        </div>
      </div>

      <div ref={sheet} className="panel-body surface">
        {mobile && <button type="button" className="grip" aria-label={collapsed ? 'Expand panel' : 'Collapse panel'} aria-expanded={!collapsed} {...drag}><span /></button>}
        {showShip ? (
          <ShipSheet key={selected.mmsi} vessel={selected} units={units} dark={dark} collapsed={collapsed} onExpand={() => onCollapse(false)} backTo={ports ? port?.name || 'Ports' : soo ? 'Soo Locks' : scope === 'saved' && HAS_LOGBOOK ? 'Logbook' : 'Ships'} {...shipProps} />
        ) : portRow ? (
          <PortSheet key={port.id} row={portRow} units={units} dark={dark} collapsed={collapsed} onExpand={() => onCollapse(false)} onBack={() => onPort(null)} onPick={onSelect} {...portProps} />
        ) : (
          <div className="fleet" inert={collapsed && !mobile ? '' : undefined}>
            {(!searching || ports) && (
              <Segmented
                label="What to list"
                className="scopes"
                fit
                value={scope}
                onChange={onScope}
                options={[{ value: 'view', label: 'On chart' }, { value: 'lakes', label: 'Great Lakes' }, { value: 'ports', label: 'Ports' }, { value: 'soo', label: 'Soo Locks' }, { value: 'saved', label: HAS_LOGBOOK ? 'Logbook' : 'Saved' }]}
              />
            )}
            {ports ? <PortList traffic={traffic} query={query} center={center} loading={loading} onPick={pickPort} /> : soo && !searching ? <SooBoard ships={lakesAll} loading={loading} units={units} dark={dark} onPick={pick} {...sooProps} /> : <>
            {logged && (
              <div className="book-bar">
                <Segmented label="What to show from the logbook" value={page} onChange={setPage} options={[{ value: 'ships', label: 'Saved ships' }, { value: 'sightings', label: 'Sightings' }]} />
                {book.status === 'open' && <AccountMenu book={book} ships={saved.length} onLeave={bookProps.onLeave} />}
              </div>
            )}
            {logged && page === 'sightings' ? (
              book.status === 'loading' ? <div className="fleet-skeleton" role="status" aria-label="Opening your logbook">{Array.from({ length: 5 }, (_, i) => <div key={i} className="skeleton" />)}</div>
                : book.status === 'lost' ? <div className="empty"><h3>Your logbook can’t be reached</h3><p>Check your connection. Nothing in it has been lost.</p><button type="button" className="secondary" onClick={bookProps.onLoad}>Try again</button></div>
                  : book.status === 'closed' ? <div className="empty"><Gate title="Keep a log of the ships you see" saved={bookProps.saved} onEntered={bookProps.onEntered} /></div>
                    : book.sightings.length ? <SightingList sightings={book.sightings} dark={dark} onOpen={bookProps.onOpenSighting} />
                      : <div className="empty"><h3>No sightings yet</h3><p>Open a ship you’ve seen and choose “Log a sighting”.</p></div>
            ) : <>
            <div className="fleet-bar">
              <h2 aria-live="polite">{loading ? 'Finding ships' : heading}</h2>
              {!searching && count > 1 && <Select label="Sort ships" options={SORTS} value={sort} onChange={setSort} />}
            </div>
            {loading ? (
              <div className="fleet-skeleton" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <div key={i} className="skeleton" />)}</div>
            ) : count ? (
              <FleetList
                ships={ships} active={active} onActive={setActive} query={searching ? deferred : ''} metric={searching ? 'speed' : sort}
                units={units} dark={dark} idPrefix="fleet" label={heading} onPick={pick} resetKey={`${scope}${sort}${deferred}`}
              />
            ) : (
              <div className="empty">
                {searching && deferred === query && <><h3>No ship matches “{query.trim()}”</h3><p>Try part of the name, or the nine-digit MMSI. Only ships heard recently can be found.</p></>}
                {!searching && scope === 'saved' && <><h3>No saved ships</h3><p>Open a ship and choose the bookmark to keep it here.</p></>}
                {!searching && scope !== 'saved' && (filtered
                  ? <><h3>The filters are hiding every ship here</h3><button type="button" className="secondary" onClick={onClearFilters}>Show all ships</button></>
                  : <><h3>No ships in this area</h3><p>Zoom out or drag the chart towards a coast.</p></>)}
              </div>
            )}
            </>}
            </>}
          </div>
        )}
      </div>
    </section>
  );
}
