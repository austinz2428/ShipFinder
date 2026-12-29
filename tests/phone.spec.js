import { expect, test } from './app';

test('the chart screen fits', async ({ app }) => {
  await app.open();
  await app.noOverlap('.panel-head', '.tools', '.key', '.panel-body .scopes', '.chart .scale');
});

test('filters open from the strip under the search box', async ({ app, page }) => {
  await app.open();
  await page.getByRole('button', { name: /^Flag/ }).tap();
  await app.noOverlap('.filter-panel', '.key', '.tools');
  await page.locator('.filter-panel').getByRole('option', { name: /Canada/ }).tap();
  await expect(app.count()).toHaveText('2 ships');
  await page.touchscreen.tap(195, 620); // open chart below the panel
  await expect(page.locator('.filter-panel')).toHaveCount(0);
  await page.getByRole('button', { name: 'Show all' }).tap();
  await expect(app.count()).toHaveText('10 ships');
});

test('the 3D view and its minimap fit', async ({ app, page }) => {
  await app.open();
  await app.find('TEST ALGOMA');
  await page.getByRole('button', { name: 'Show minimap' }).tap();
  await app.noOverlap('.fairway-top > button', '.view-switch', '.inset', '.fairway-name');
});

test('a route plays above the ship’s sheet', async ({ app, page }) => {
  await app.open();
  await app.find('TEST ALGOMA');
  await page.getByRole('button', { name: 'Details' }).tap();
  await page.getByRole('button', { name: 'Play route' }).tap();
  const time = page.getByRole('slider', { name: 'Time' });
  await expect.poll(async () => Number(await time.getAttribute('aria-valuenow'))).toBeGreaterThan(20);
  await page.waitForTimeout(400); // the sheet slides down
  await app.noOverlap('.playback', '.panel-body .ship-title', '.tools', '.chart .scale', '.chart .credit');
  await app.noOverlap('.playback-play', '.playback-now', '.playback .segmented', '.playback .icon-button', '.playback-line');
  await page.getByRole('button', { name: 'Close playback' }).tap();
  await expect(page.locator('.playback')).toHaveCount(0);
});
