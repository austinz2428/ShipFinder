import { expect, test } from './app';

// A small window, because every pixel is worked out on the processor
test.use({ draws3D: true, viewport: { width: 760, height: 420 } });

test('a ship opens in 3D, and Escape steps back out', async ({ app, page }) => {
  test.slow();
  await app.open();
  await app.find('TEST ALGOMA');
  await expect(page.locator('.fairway-name h1')).toHaveText('TEST ALGOMA');
  await expect(page.locator('.harbour-wait')).toHaveCount(0, { timeout: 90000 });
  // The scene is really drawn: a blank canvas is all one colour
  const shades = await page.locator('.harbour-canvas canvas').screenshot({ timeout: 90000 }).then((png) => page.evaluate(async (b64) => {
    const img = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
    const ctx = new OffscreenCanvas(64, 64).getContext('2d');
    ctx.drawImage(img, 0, 0, 64, 64);
    const d = ctx.getImageData(0, 0, 64, 64).data, seen = new Set();
    for (let i = 0; i < d.length; i += 4) seen.add((d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4));
    return seen.size;
  }, png.toString('base64')));
  expect(shades).toBeGreaterThan(20);
  await page.keyboard.press('Escape');
  await expect(page.locator('.fairway')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(app.count()).toBeAttached();
});
