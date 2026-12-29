import { expect, test } from './app';

// Runs on both a desktop and a phone.

test('opens on the live fleet', async ({ app, page }) => {
  await app.open();
  await expect(app.count()).toHaveText('10 ships');
  await expect(page.getByRole('button', { name: 'Connection: Live' })).toBeVisible();
  await page.getByRole('radio', { name: 'Great Lakes' }).click();
  await expect(app.count()).toHaveText('5 ships');
});

test('every control has a name, and nothing makes the page scroll', async ({ app, page }) => {
  await app.open();
  const unnamed = () => page.evaluate(() => [...document.querySelectorAll('button, a[href], input, [role=slider]')]
    .filter((e) => e.checkVisibility() && !(e.getAttribute('aria-label') || e.textContent.trim() || e.title))
    .map((e) => e.outerHTML.slice(0, 120)));
  const spill = () => page.evaluate(() => [document.scrollingElement.scrollWidth - innerWidth, document.scrollingElement.scrollHeight - innerHeight]);
  expect(await unnamed()).toEqual([]);
  expect(await spill()).toEqual([0, 0]);
  await app.find('TEST ALGOMA');
  await expect(page.locator('.fairway-name h1')).toBeVisible();
  expect(await unnamed()).toEqual([]);
  expect(await spill()).toEqual([0, 0]);
});

test('a port lists who is in and who is coming', async ({ app, page }) => {
  await app.open();
  await page.getByRole('radio', { name: 'Ports' }).click();
  await page.locator('.port-row', { hasText: 'Duluth' }).first().click();
  if (app.phone) return expect(page.getByText('Duluth–Superior').first()).toBeVisible();
  await page.getByRole('button', { name: 'Chart', exact: true }).click();
  await expect(page.locator('.port-count')).toHaveText(/^2\s*2 stopped, 0 moving$/);
  await expect(page.getByRole('heading', { name: 'On the way, 1' })).toBeVisible();
  return expect(page.getByRole('button', { name: /NEAR NEIGHBOR.* nm/ })).toBeVisible();
});

test('saved positions stand in when the live feed is down', async ({ app, page }) => {
  app.expectFault(/ERR_|Failed to load/);
  app.answer(/relay\.test/, () => 'abort');
  app.answer(/\/vessels\.json/, async () => {
    const { fleet } = await import('./fleet.js');
    return { status: 200, contentType: 'application/json', body: JSON.stringify({ vessels: fleet().slice(0, 4) }) };
  });
  await page.addInitScript(() => { window.__noFeed = true; });
  await app.open();
  await expect(app.count()).toHaveText('4 ships');
  await expect(page.getByRole('button', { name: 'Connection: Connecting' })).toBeVisible();
});
