import { expect, test } from './app';
import { track } from './fleet';

const cors = { 'access-control-allow-origin': '*' };

/** Answers for any stretch of the past and notes what was asked for. */
function past(app) {
  const asked = [];
  app.answer(/316001001\/track\?/, (route) => {
    const q = new URL(route.request().url()).searchParams;
    asked.push([Date.parse(q.get('from')), Date.parse(q.get('to'))]);
    const body = { ...track(asked[asked.length - 1][1]), attribution: { aishub: 'Open Waters AIS (https://openwaters.io/ais/). AISHub (https://www.aishub.net)' } };
    return { status: 200, contentType: 'application/json', headers: cors, body: JSON.stringify(body) };
  });
  return asked;
}

test('steps back a day at a time and returns to now', async ({ app, page }) => {
  const asked = past(app);
  await app.open();
  await app.find('TEST ALGOMA');
  await expect(page.getByRole('heading', { name: 'Last 24 hours' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Day after' })).toBeDisabled();
  await page.getByRole('button', { name: 'Day before' }).click();
  const yesterday = await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() - 1); d.setHours(0, 0, 0, 0); return [d.getTime(), new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric' }).format(d)]; });
  await expect(page.locator('.route h2')).toContainText(yesterday[1]);
  await expect(page.locator('.chart')).toHaveAttribute('data-active', 'true');
  await expect(page.getByText('Heard by AISHub, through Open Waters AIS.')).toBeVisible();
  expect(asked[0][0]).toBe(yesterday[0]);
  await page.getByRole('button', { name: 'Day before' }).click();
  await expect.poll(() => asked.some(([, to]) => to === yesterday[0])).toBe(true);
  await page.getByRole('button', { name: 'Day after' }).click();
  await page.getByRole('button', { name: 'Day after' }).click();
  await expect(page.getByRole('heading', { name: 'Last 24 hours' })).toBeVisible();
});

test('shows and plays a month, and stops a year back', async ({ app, page }) => {
  const asked = past(app);
  await app.open();
  await app.onChart('TEST ALGOMA');
  await page.getByRole('radio', { name: 'Month' }).click();
  await expect(page.getByRole('heading', { name: 'Last 30 days' })).toBeVisible();
  await expect.poll(() => asked.length).toBeGreaterThan(0);
  expect(Math.round((asked[0][1] - asked[0][0]) / 864e5)).toBe(30);
  await page.getByRole('button', { name: 'Play route' }).click();
  await expect(page.getByRole('region', { name: 'Last 30 days of TEST ALGOMA' })).toBeVisible();
  await page.keyboard.press('Escape');
  const back = page.getByRole('button', { name: 'Month before' });
  for (let i = 0; i < 14 && await back.isEnabled(); i += 1) await back.click();
  await expect(back).toBeDisabled();
  await page.waitForTimeout(300);
  const oldest = Math.min(...asked.map(([from]) => from));
  expect((Date.now() - oldest) / 864e5).toBeGreaterThan(330);
  expect((Date.now() - oldest) / 864e5).toBeLessThan(366);
});

test('another ship starts from its last day', async ({ app, page }) => {
  past(app);
  await app.open();
  await app.onChart('TEST ALGOMA');
  await page.getByRole('radio', { name: 'Week' }).click();
  await expect(page.getByRole('heading', { name: 'Last 7 days' })).toBeVisible();
  await app.find('SWIFT FERRY');
  await expect(page.getByRole('heading', { name: 'Last 24 hours' })).toBeVisible();
});

test('a day that fails to load can be tried again', async ({ app, page }) => {
  past(app);
  let down = true;
  app.expectFault(/429/);
  const good = track();
  app.answer(/316001001\/track\?/, () => (down ? { status: 429, headers: cors, body: '' } : { status: 200, contentType: 'application/json', headers: cors, body: JSON.stringify(good) }));
  await app.open();
  await app.onChart('TEST ALGOMA');
  await page.getByRole('button', { name: 'Day before' }).click();
  await expect(page.getByText("The track couldn't be loaded")).toBeVisible();
  down = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('button', { name: 'Play route' })).toBeVisible();
});
