import { expect, test } from './app';

const bar = (page) => page.getByRole('region', { name: 'Last 24 hours of TEST ALGOMA' });
const time = (page) => page.getByRole('slider', { name: 'Time' });
const minute = async (page) => Number(await time(page).getAttribute('aria-valuenow'));

test('plays from the 3D view onto the chart, pauses and closes', async ({ app, page }) => {
  await app.open();
  await app.find('TEST ALGOMA');
  await page.getByRole('button', { name: 'Play route' }).click();
  await expect(bar(page)).toBeVisible();
  await expect(page.locator('.chart')).toHaveAttribute('data-active', 'true');
  await expect(bar(page).getByRole('button', { name: 'Pause' })).toBeFocused();
  await expect.poll(() => minute(page)).toBeGreaterThan(30);
  await page.keyboard.press('Space');
  const held = await minute(page);
  await page.waitForTimeout(500);
  expect(await minute(page)).toBe(held);
  await page.keyboard.press('Escape');
  await expect(bar(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'TEST ALGOMA' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Key and filters' })).toBeVisible();
});

test('4x runs faster, stops at the end and starts over', async ({ app, page }) => {
  await app.open();
  await app.onChart('TEST ALGOMA');
  await page.getByRole('button', { name: 'Play route' }).click();
  await page.getByRole('radio', { name: '4×' }).click();
  await time(page).focus();
  await page.keyboard.press('End');
  await expect(bar(page).getByRole('button', { name: 'Play again' })).toBeVisible();
  await bar(page).getByRole('button', { name: 'Play again' }).click();
  await expect.poll(() => minute(page)).toBeGreaterThan(60);
  expect(await minute(page)).toBeLessThan(1100);
});

test('says when the ship was stopped or unheard, and passes quickly over a gap', async ({ app, page }) => {
  await app.open();
  await app.onChart('TEST ALGOMA');
  await page.getByRole('button', { name: 'Play route' }).click();
  await bar(page).getByRole('button', { name: 'Pause' }).click();
  await time(page).focus();
  await page.keyboard.press('Home');
  await expect(bar(page)).toContainText('11.0 kn');
  for (let i = 0; i < 6; i += 1) await page.keyboard.press('PageUp');
  await expect(bar(page)).toContainText('Stopped');
  for (let i = 0; i < 3; i += 1) await page.keyboard.press('PageUp');
  await expect(bar(page)).toContainText('No signal');
  // Three silent hours would take 6 s at this pace
  const before = Date.now();
  await bar(page).getByRole('button', { name: 'Play', exact: true }).click();
  await expect(bar(page)).toContainText('kn', { timeout: 3000 });
  expect(Date.now() - before).toBeLessThan(3000);
});

test('the speed graph and the bar keep the same time', async ({ app, page }) => {
  await app.open();
  await app.onChart('TEST ALGOMA');
  await page.getByRole('button', { name: 'Play route' }).click();
  await time(page).focus();
  await page.keyboard.press('End');
  const graph = page.getByRole('slider', { name: 'Speed history' });
  await graph.scrollIntoViewIfNeeded();
  const box = await graph.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + 40);
  await expect.poll(() => minute(page)).toBeGreaterThan(580);
  expect(await minute(page)).toBeLessThan(620);
  await expect(graph).toHaveAttribute('aria-valuenow', String(await minute(page)));
});

test('choosing another ship ends playback', async ({ app, page }) => {
  await app.open();
  await app.onChart('TEST ALGOMA');
  await page.getByRole('button', { name: 'Play route' }).click();
  await expect(bar(page)).toBeVisible();
  await app.find('SWIFT FERRY');
  await expect(page.locator('.playback')).toHaveCount(0);
  await expect(page.getByText('No positions recorded for this ship')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play route' })).toHaveCount(0);
});

test('a track that fails to load says so', async ({ app, page }) => {
  app.answer(/316001001\/track/, () => ({ status: 429, headers: { 'access-control-allow-origin': '*' }, body: '' }));
  app.expectFault(/429/);
  await app.open();
  await app.find('TEST ALGOMA');
  await expect(page.getByText("The track couldn't be loaded")).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play route' })).toHaveCount(0);
});
