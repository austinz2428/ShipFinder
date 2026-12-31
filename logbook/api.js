import { Refusal, hash, random, text } from './common';
import { askKnown, askNew, checkCode, checkKnown, newCode, saveNew } from './passkeys';

// The logbook's server side: who someone is, the ships they saved and the ships they saw. Everything here belongs to
// one person and is only ever sent back to them.

const DAY = 86400000;
const SESSION = 180 * DAY;
const MOST_SHIPS = 500;
const MOST_SIGHTINGS = 5000;
const LARGEST_BODY = 400000;

/* ---------- What may be stored ---------- */

const SHIP_TEXT = { name: 60, type: 40, flag: 40, destination: 60, nav_status: 60, call_sign: 12, lake: 40, strait: 40 };
const SHIP_NUMBERS = ['lat', 'lon', 'sog', 'cog', 'heading', 'length', 'width', 'draft', 'imo', 'last_updated'];

function mmsiOf(value) {
  const mmsi = Number(value);
  if (!Number.isInteger(mmsi) || mmsi < 1 || mmsi > 999999999) throw new Refusal(400, 'That ship has no valid MMSI.');
  return mmsi;
}

/** The known fields of a ship and nothing else, whatever the browser sent. */
function shipOf(value, mmsi) {
  const ship = { mmsi };
  if (!value || typeof value !== 'object') return ship;
  Object.entries(SHIP_TEXT).forEach(([key, max]) => { const t = text(value[key], max); if (t) ship[key] = t; });
  SHIP_NUMBERS.forEach((key) => { if (typeof value[key] === 'number' && Number.isFinite(value[key])) ship[key] = value[key]; });
  if (!(Math.abs(ship.lat) <= 90 && Math.abs(ship.lon) <= 180)) {
    delete ship.lat;
    delete ship.lon;
  }
  return ship;
}

/* ---------- Sessions ---------- */

// The prefix has browsers refuse this cookie from anywhere but this exact site, over HTTPS. A local server has no HTTPS.
const cookieName = (url) => (url.protocol === 'https:' ? '__Host-logbook' : 'logbook');
const cookie = (url, value, seconds) => `${cookieName(url)}=${value}; Path=/; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Lax`;

async function openSession(db, url, userId) {
  const token = random(32), now = Date.now();
  await db.batch([
    db.prepare('DELETE FROM sessions WHERE expires < ?').bind(now),
    db.prepare('INSERT INTO sessions (id, user_id, expires) VALUES (?, ?, ?)').bind(await hash(token), userId, now + SESSION),
  ]);
  return cookie(url, token, SESSION / 1000);
}

async function whoIs(db, url, request) {
  const name = `${cookieName(url)}=`;
  const token = (request.headers.get('Cookie') || '').split(/;\s*/).find((c) => c.startsWith(name))?.slice(name.length);
  if (!token) return null;
  const session = await hash(token);
  const row = await db.prepare('SELECT u.id, u.name, u.code_hash, s.expires FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.id = ? AND s.expires > ?').bind(session, Date.now()).first();
  return row && { id: row.id, name: row.name, hasCode: Boolean(row.code_hash), session, token, expires: row.expires };
}

/* ---------- The book ---------- */

async function book(db, userId) {
  const [user, ships, sightings] = await db.batch([
    db.prepare('SELECT name, code_hash IS NOT NULL AS has_code FROM users WHERE id = ?').bind(userId),
    db.prepare('SELECT ship FROM ships WHERE user_id = ? ORDER BY saved DESC').bind(userId),
    db.prepare('SELECT id, mmsi, seen, place, note, ship FROM sightings WHERE user_id = ? ORDER BY seen DESC').bind(userId),
  ]);
  return {
    name: user.results[0].name,
    hasCode: Boolean(user.results[0].has_code),
    ships: ships.results.map((r) => JSON.parse(r.ship)),
    sightings: sightings.results.map((r) => ({ ...r, ship: JSON.parse(r.ship) })),
  };
}

async function putShips(db, user, body) {
  const list = Array.isArray(body.ships) ? body.ships : [];
  if (!list.length || list.length > MOST_SHIPS) throw new Refusal(400, `Send between 1 and ${MOST_SHIPS} ships.`);
  const now = Date.now();
  // Earlier in the list is more recently saved
  const done = await db.batch(list.map((v, i) => {
    const mmsi = mmsiOf(v?.mmsi);
    return db.prepare(`INSERT INTO ships (user_id, mmsi, ship, saved) SELECT ?1, ?2, ?3, ?4
      WHERE (SELECT COUNT(*) FROM ships WHERE user_id = ?1) < ?5 OR EXISTS (SELECT 1 FROM ships WHERE user_id = ?1 AND mmsi = ?2)
      ON CONFLICT (user_id, mmsi) DO UPDATE SET ship = excluded.ship`).bind(user.id, mmsi, JSON.stringify(shipOf(v, mmsi)), now - i, MOST_SHIPS);
  }));
  if (done.some((r) => !r.meta.changes)) throw new Refusal(409, `A logbook holds up to ${MOST_SHIPS} saved ships. Remove one to save another.`);
  return { ok: true };
}

async function putSighting(db, user, id, body) {
  if (!/^[\w-]{8,40}$/.test(id)) throw new Refusal(400, 'That sighting has no valid number.');
  const mmsi = mmsiOf(body.mmsi), seen = Number(body.seen);
  if (!Number.isInteger(seen) || seen < 0 || seen > Date.now() + 5 * 60000) throw new Refusal(400, 'Choose a time that has already passed.');
  const sighting = { id, mmsi, seen, place: text(body.place, 80), note: text(body.note, 1000), ship: shipOf(body.ship, mmsi) };
  const { meta } = await db.prepare(`INSERT INTO sightings (user_id, id, mmsi, seen, place, note, ship) SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7
    WHERE (SELECT COUNT(*) FROM sightings WHERE user_id = ?1) < ?8 OR EXISTS (SELECT 1 FROM sightings WHERE user_id = ?1 AND id = ?2)
    ON CONFLICT (user_id, id) DO UPDATE SET mmsi = excluded.mmsi, seen = excluded.seen, place = excluded.place, note = excluded.note, ship = excluded.ship`)
    .bind(user.id, id, mmsi, seen, sighting.place, sighting.note, JSON.stringify(sighting.ship), MOST_SIGHTINGS).run();
  if (!meta.changes) throw new Refusal(409, `A logbook holds up to ${MOST_SIGHTINGS} sightings. Delete one to add another.`);
  return sighting;
}

/* ---------- Requests ---------- */

function reply(body, status = 200, setCookie = null) {
  const headers = new Headers({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  if (setCookie) headers.set('Set-Cookie', setCookie);
  return new Response(JSON.stringify(body), { status, headers });
}

async function read(request) {
  const raw = await request.text();
  if (raw.length > LARGEST_BODY) throw new Refusal(413, 'That is too much to save at once.');
  try {
    const body = JSON.parse(raw || '{}');
    if (body && typeof body === 'object' && !Array.isArray(body)) return body;
  } catch { /* refused below */ }
  throw new Refusal(400, 'The request couldn’t be read.');
}

async function route(request, db) {
  const url = new URL(request.url);
  const [, , part = '', item = ''] = url.pathname.replace(/\/+$/, '').split('/');
  const does = `${request.method} ${part}`;

  // A page on another site can make a browser send requests here, but can't hide where they come from
  if (request.method !== 'GET' && request.headers.get('Origin') !== url.origin) throw new Refusal(403, 'Requests have to come from ShipFinder.');

  const user = await whoIs(db, url, request);
  const enter = async (userId) => reply(await book(db, userId), 200, await openSession(db, url, userId));

  if (does === 'POST passkey') {
    if (item === 'new') return reply(await askNew(db, url, user, await read(request)));
    if (item === 'save') {
      const userId = await saveNew(db, url, user, await read(request));
      return user ? reply({ ok: true }) : enter(userId);
    }
    if (item === 'ask') return reply(await askKnown(db, url));
    if (item === 'check') return enter(await checkKnown(db, url, await read(request)));
  }
  if (does === 'POST open') return enter(await checkCode(db, (await read(request)).code));

  if (!user) throw new Refusal(401, 'Open your logbook first.');

  if (does === 'GET ') {
    // Someone who keeps coming back stays signed in
    const renew = user.expires - Date.now() < SESSION / 2;
    if (renew) await db.prepare('UPDATE sessions SET expires = ? WHERE id = ?').bind(Date.now() + SESSION, user.session).run();
    return reply(await book(db, user.id), 200, renew ? cookie(url, user.token, SESSION / 1000) : null);
  }
  if (does === 'DELETE ') {
    await db.prepare('DELETE FROM users WHERE id = ?').bind(user.id).run();
    return reply({ ok: true }, 200, cookie(url, '', 0));
  }
  if (does === 'POST close') {
    await db.prepare('DELETE FROM sessions WHERE id = ?').bind(user.session).run();
    return reply({ ok: true }, 200, cookie(url, '', 0));
  }
  if (does === 'POST code') return reply({ code: await newCode(db, user) });
  if (does === 'PUT ships') return reply(await putShips(db, user, await read(request)));
  if (does === 'DELETE ships') {
    await db.prepare('DELETE FROM ships WHERE user_id = ? AND mmsi = ?').bind(user.id, mmsiOf(item)).run();
    return reply({ ok: true });
  }
  if (does === 'PUT sightings') return reply(await putSighting(db, user, item, await read(request)));
  if (does === 'DELETE sightings') {
    await db.prepare('DELETE FROM sightings WHERE user_id = ? AND id = ?').bind(user.id, item).run();
    return reply({ ok: true });
  }
  throw new Refusal(404, 'There is nothing here.');
}

export async function answer(request, db) {
  try {
    return await route(request, db);
  } catch (err) {
    if (err instanceof Refusal) return reply({ error: err.message }, err.status);
    console.error(err);
    return reply({ error: 'The logbook can’t be reached right now. Try again in a few minutes.' }, 503);
  }
}
