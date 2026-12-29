import { expect, test } from './app';

// Nothing on screen may cover anything else, at the sizes and in the colours people use.

for (const [width, height] of [[1280, 800], [1024, 700], [1720, 960]]) {
  test(`desktop ${width} x ${height}`, async ({ app, page }) => {
    await page.setViewportSize({ width, height });
    await app.open();
    await app.noOverlap('.panel', '.tools', '.key', '.zoom');
    await page.getByRole('button', { name: /^Flag/ }).click();
    await app.noOverlap('.filter-panel', '.key', '.tools', '.panel');
    await page.keyboard.press('Escape');
    await app.find('TEST ALGOMA');
    await app.noOverlap('.view-switch', '.inset', '.panel', '.fairway-name h1');
    await page.getByRole('button', { name: 'Play route' }).click();
    await app.noOverlap('.playback', '.panel', '.tools', '.zoom', '.chart .scale');
    await app.noOverlap('.playback-play', '.playback-now', '.playback .segmented', '.playback .icon-button', '.playback-line');
  });
}

test('night colours reach every surface', async ({ app, page }) => {
  await app.open();
  await page.getByRole('button', { name: 'Use night colours' }).click();
  await page.getByRole('button', { name: /^Speed/ }).click();
  for (const s of ['.panel-body', '.key', '.filter-panel']) {
    const [r, g, b] = await page.locator(s).evaluate((e) => getComputedStyle(e).backgroundColor.match(/\d+/g).map(Number));
    expect(r + g + b, s).toBeLessThan(150);
  }
});
