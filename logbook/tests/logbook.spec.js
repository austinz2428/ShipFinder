import { expect, test } from './book';

test('a first sighting starts the logbook and is still there after a reload', async ({ app, book, page }) => {
  await app.open();
  await app.find('TEST ALGOMA');
  await page.getByRole('button', { name: 'Log a sighting' }).click();
  await page.getByRole('button', { name: 'Start a logbook' }).click();
  await expect(page.getByRole('alert')).toHaveText('Enter a name for the logbook.');
  await page.getByLabel('Your name').fill('Ada');
  await page.getByRole('button', { name: 'Start a logbook' }).click();
  await page.getByLabel('Where you were').fill('Canal Park, Duluth');
  await page.getByLabel('Notes').fill('Two long, one short');
  await page.getByRole('button', { name: 'Save sighting' }).click();
  await expect(page.getByRole('heading', { name: 'Seen once' })).toBeVisible();
  await expect(page.locator('.sightings li')).toContainText('Two long, one short');

  await page.reload();
  await expect(app.count()).toHaveText('10 ships');
  await book.tab();
  await book.show('Sightings');
  const row = page.getByRole('button', { name: /TEST ALGOMA.*Canal Park, Duluth/ });
  await expect(row).toBeVisible();
  await row.click();
  await expect(page.getByRole('heading', { name: 'TEST ALGOMA' })).toBeVisible();
  await expect(page.locator('.chart')).toHaveAttribute('data-active', 'true');
  await expect(page.getByRole('button', { name: 'Logbook', exact: true })).toBeVisible();
});

test('a sighting can be changed, deleted and brought back', async ({ app, book, page }) => {
  await app.open();
  await book.start();
  await app.find('SWIFT FERRY');
  await book.log('Horseshoe Bay');
  await page.getByRole('button', { name: /^Change sighting/ }).click();
  await page.getByLabel('Where you were').fill('Lions Gate Bridge');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.locator('.sightings li')).toContainText('Lions Gate Bridge');
  await page.getByRole('button', { name: /^Change sighting/ }).click();
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.locator('.sightings li')).toHaveCount(0);
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.locator('.sightings li')).toContainText('Lions Gate Bridge');
  // The place is offered again next time
  await page.getByRole('button', { name: 'Log a sighting' }).click();
  await page.getByRole('button', { name: 'Lions Gate Bridge' }).click();
  await expect(page.getByLabel('Where you were')).toHaveValue('Lions Gate Bridge');
  await page.getByLabel('When').fill('2099-01-01T10:00');
  await page.getByRole('button', { name: 'Save sighting' }).click();
  await expect(page.getByRole('alert')).toHaveText('Choose a time that has already passed.');
});

test('an earlier sighting is placed where the ship was then', async ({ app, book, page }) => {
  await app.open();
  await book.start();
  await app.find('TEST ALGOMA');
  // Fourteen hours ago it lay stopped at 45.3, -82.5
  const when = await page.evaluate(() => { const d = new Date(Date.now() - 14 * 36e5); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); });
  await page.getByRole('button', { name: 'Log a sighting' }).click();
  await page.getByLabel('When').fill(when);
  await page.getByLabel('Where you were').fill('Thunder Bay Island');
  await page.getByRole('button', { name: 'Save sighting' }).click();
  await expect(page.locator('.sightings li')).toContainText('Thunder Bay Island');
  const { body } = await book.send('GET', '');
  expect(body.sightings[0].ship.lat).toBeCloseTo(45.3, 1);
  expect(body.sightings[0].ship.lon).toBeCloseTo(-82.5, 1);
  expect(body.sightings[0].ship.destination).toBeUndefined();
});

test('ships saved before join the logbook, and a backup code opens it elsewhere', async ({ app, book, page, browser, baseURL }) => {
  await app.open();
  await app.find('GULF RUNNER');
  await page.getByRole('button', { name: 'Save ship' }).click();
  await page.getByRole('button', { name: 'Chart', exact: true }).click();
  await page.getByRole('button', { name: 'Ships', exact: true }).click();
  await book.start();
  await book.settings();
  await expect(page.getByText('losing your passkey means losing this logbook')).toBeVisible();
  await page.getByRole('button', { name: 'Get a backup code' }).click();
  const code = await page.locator('.code-box output').textContent();
  expect(code).toMatch(/^([0-9A-Z]{5}-){3}[0-9A-Z]{5}$/);

  const other = await browser.newContext({ baseURL });
  const headers = { Origin: baseURL };
  expect((await other.request.post('/logbook/open', { headers, data: { code: 'AAAAA-AAAAA-AAAAA-AAAAA' } })).status()).toBe(404);
  const opened = await other.request.post('/logbook/open', { headers, data: { code: code.toLowerCase().replace(/-/g, ' ') } });
  expect(opened.status()).toBe(200);
  expect(await opened.json()).toMatchObject({ name: 'Ada', ships: [{ mmsi: 538001006, name: 'GULF RUNNER' }] });
  await other.close();
});

test('removing a saved ship and undoing it reach the server', async ({ app, book, page }) => {
  await app.open();
  await book.start();
  await app.find('SLOW TOW');
  const held = async () => (await book.send('GET', '')).body.ships.map((s) => s.name);
  await page.getByRole('button', { name: 'Save ship' }).click();
  await expect.poll(held).toEqual(['SLOW TOW']);
  await page.getByRole('button', { name: 'Remove from saved ships' }).click();
  await expect.poll(held).toEqual([]);
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect.poll(held).toEqual(['SLOW TOW']);
});

test('closing it leaves nothing behind, the passkey opens it, and deleting it is final', async ({ app, book, page, context }) => {
  await app.open();
  await book.start();
  await app.find('SUN PARADER');
  await book.log('Port Everglades');
  await page.getByRole('button', { name: 'Chart', exact: true }).click();
  await page.getByRole('button', { name: 'Logbook', exact: true }).click();
  await book.settings();
  await page.getByRole('button', { name: 'Close logbook' }).click();
  await expect(page.getByLabel('Your name')).toBeVisible();
  await expect(page.getByText('SUN PARADER')).toHaveCount(0);
  expect((await context.cookies()).map((c) => c.name)).toEqual([]);

  await page.getByRole('button', { name: 'Open it' }).click();
  await expect(page.getByRole('button', { name: /SUN PARADER/ })).toBeVisible();
  await book.settings();
  await page.getByRole('button', { name: 'Delete logbook' }).click();
  await expect(page.getByText('Its 1 sighting will be gone for good.')).toBeVisible();
  await page.getByRole('button', { name: 'Delete logbook' }).click();
  await page.getByRole('button', { name: 'Open it' }).click();
  await expect(page.getByRole('alert')).toContainText('doesn’t open a logbook here');
});

test('one person can’t reach another’s logbook', async ({ app, book, page, browser, baseURL }) => {
  await app.open();
  await book.start();
  const sighting = { mmsi: 316001001, seen: Date.now() - 1000, place: 'Mine', note: '', ship: { name: 'TEST ALGOMA' } };
  expect((await book.send('PUT', '/sightings/shared-id-1', sighting)).status).toBe(200);

  const theirs = await browser.newPage({ baseURL });
  await theirs.goto('/favicon.svg');
  const signedOut = await theirs.request.get('/logbook');
  expect(signedOut.status()).toBe(401);
  // A second logbook, made by adding its own passkey, using the same sighting number
  const [mine] = await page.context().cookies();
  expect(mine).toMatchObject({ httpOnly: true, secure: true, sameSite: 'Lax' });
  await page.context().clearCookies();
  await page.evaluate(() => localStorage.clear());
  await app.open();
  await book.start('Grace');
  expect((await book.send('GET', '')).body.sightings).toEqual([]);
  expect((await book.send('DELETE', '/sightings/shared-id-1')).status).toBe(200);
  expect((await book.send('PUT', '/sightings/shared-id-1', { ...sighting, place: 'Theirs' })).status).toBe(200);
  await page.context().addCookies([mine]);
  expect((await book.send('GET', '')).body).toMatchObject({ name: 'Ada', sightings: [{ place: 'Mine' }] });
  await theirs.close();
});

test('the server refuses what it shouldn’t keep', async ({ app, book, baseURL, page }) => {
  await app.open();
  await book.start();
  const good = { mmsi: 316001001, seen: Date.now() - 1000, place: 'Here', note: '', ship: {} };
  const put = async (change, id = 'sighting-1') => (await book.send('PUT', `/sightings/${id}`, { ...good, ...change })).status;
  expect(await put({ seen: Date.now() + 36e5 })).toBe(400);
  expect(await put({ mmsi: 'x' })).toBe(400);
  expect(await put({}, 'no')).toBe(400);
  expect((await book.send('PUT', '/ships', { ships: [] })).status).toBe(400);
  expect((await book.send('PUT', '/ships', { ships: [{ mmsi: 1, name: 'x'.repeat(500000) }] })).status).toBe(413);
  const kept = (await book.send('PUT', '/sightings/sighting-1', { ...good, place: 'x'.repeat(300), ship: { name: '<b>A</b>', lat: 500, lon: 3, extra: 'no', sog: 'fast' } })).body;
  expect(kept.place).toHaveLength(80);
  expect(kept.ship).toEqual({ mmsi: 316001001, name: '<b>A</b>' });
  // From another site, with the right cookie
  const forged = await page.request.fetch('/logbook', { method: 'DELETE', headers: { Origin: 'https://elsewhere.example' } });
  expect(forged.status()).toBe(403);
  expect((await book.send('GET', '')).status).toBe(200);
  expect(baseURL).toContain('localhost');
});

test('says so when the logbook can’t be reached, and recovers', async ({ app, book, page }) => {
  app.expectFault(/ERR_FAILED/);
  await app.open();
  await book.start();
  await app.find('TEST ALGOMA');
  let down = true;
  app.answer(/\/logbook/, () => (down ? 'abort' : 'live'));
  await page.getByRole('button', { name: 'Log a sighting' }).click();
  await page.getByLabel('Where you were').fill('Goderich');
  await page.getByRole('button', { name: 'Save sighting' }).click();
  await expect(page.getByRole('alert')).toContainText('can’t be reached');
  await expect(page.getByLabel('Where you were')).toHaveValue('Goderich');
  down = false;
  await page.getByRole('button', { name: 'Save sighting' }).click();
  await expect(page.locator('.sightings li')).toContainText('Goderich');
  down = true;
  await page.reload();
  await expect(app.count()).toHaveText('10 ships');
  await book.tab();
  await expect(page.getByRole('heading', { name: 'Your logbook can’t be reached' })).toBeVisible();
  down = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('button', { name: /TEST ALGOMA.*Goderich/ })).toBeVisible();
});

test('ships saved here reach the logbook later if the connection drops as it opens', async ({ app, book, page }) => {
  app.expectFault(/ERR_FAILED/);
  await app.open();
  await app.find('GULF RUNNER');
  await page.getByRole('button', { name: 'Save ship' }).click();
  await page.getByRole('button', { name: 'Chart', exact: true }).click();
  await page.getByRole('button', { name: 'Ships', exact: true }).click();
  let down = true;
  app.answer(/\/logbook\/ships/, () => (down ? 'abort' : 'live'));
  await book.start();
  expect((await book.send('GET', '')).body.ships).toEqual([]);
  down = false;
  await page.reload();
  await expect.poll(async () => (await book.send('GET', '')).body.ships.map((s) => s.name)).toEqual(['GULF RUNNER']);
  await book.tab();
  await book.show('Saved ships');
  await expect(page.getByRole('option', { name: /GULF RUNNER/ })).toBeVisible();
});

test('a sighting of a ship nobody can place says so', async ({ app, book, page }) => {
  await app.open();
  await book.start();
  await book.send('PUT', '/sightings/long-gone-1', { mmsi: 200000001, seen: Date.now() - 40 * 864e5, place: 'Port Huron', note: '', ship: { name: 'LONG GONE' } });
  await page.reload();
  await expect(app.count()).toHaveText('10 ships');
  await book.tab();
  await page.getByRole('button', { name: /LONG GONE/ }).click();
  await expect(page.getByText('LONG GONE isn’t in range now, and nobody heard it that day')).toBeVisible();
  await expect(page.getByRole('button', { name: /LONG GONE/ })).toBeVisible();
});
