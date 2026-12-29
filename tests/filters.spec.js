import { expect, test } from './app';

const row = (page, name) => page.locator('.filter-panel').getByRole('button', { name });
const country = (page, name) => page.locator('.filter-panel').getByRole('option', { name });

test.beforeEach(async ({ app }) => {
  await app.open();
  await expect(app.count()).toHaveText('10 ships');
});

test('ship type', async ({ app, page }) => {
  await page.getByRole('button', { name: /^Tanker/ }).click();
  await expect(app.count()).toHaveText('2 ships');
  await page.getByRole('button', { name: /^Passenger/ }).click();
  await expect(app.count()).toHaveText('4 ships');
  await page.getByRole('button', { name: 'Show all' }).click();
  await expect(app.count()).toHaveText('10 ships');
});

test('speed', async ({ app, page }) => {
  await page.getByRole('button', { name: /^Speed/ }).click();
  await expect(row(page, /^Stopped/)).toContainText('2');
  await row(page, /^Over 20 kn/).click();
  await expect(app.count()).toHaveText('2 ships');
  await expect(page.getByRole('option', { name: /SWIFT FERRY/ })).toBeVisible();
  await row(page, /^Stopped/).click();
  await expect(app.count()).toHaveText('4 ships');
  await expect(page.getByRole('button', { name: /^Speed/ })).toContainText('2 ranges');
  await page.getByRole('button', { name: 'Any speed' }).click();
  await expect(app.count()).toHaveText('10 ships');
});

test('flag, found by typing and chosen from the keyboard', async ({ app, page }) => {
  await page.getByRole('button', { name: /^Flag/ }).click();
  // Read from the MMSI where the feed only says "International"
  await expect(country(page, /Portugal/)).toBeVisible();
  await page.getByRole('combobox', { name: 'Find a country' }).fill('can');
  await expect(page.locator('.flag-list [role=option]')).toHaveCount(1);
  await page.keyboard.press('Enter');
  await expect(app.count()).toHaveText('2 ships');
  await expect(country(page, /Canada/)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Escape');
  await expect(page.locator('.filter-panel')).toHaveCount(0);
  const line = page.getByRole('button', { name: /^Flag/ });
  await expect(line).toBeFocused();
  await expect(line).toContainText('Canada');
});

test('countries with ships elsewhere are offered, and say none are here', async ({ app, page }) => {
  await page.getByRole('button', { name: /^Flag/ }).click();
  await expect(country(page, /Japan/)).toContainText('0');
  await country(page, /Japan/).click();
  await expect(app.count()).toHaveText('0 ships');
  await expect(page.getByText('The filters are hiding every ship here')).toBeVisible();
  await page.getByRole('button', { name: 'Show all ships' }).click();
  await expect(app.count()).toHaveText('10 ships');
});

test('filters narrow one another, and counts show what each choice would give', async ({ app, page }) => {
  await page.getByRole('button', { name: /^Flag/ }).click();
  await country(page, /United States/).click();
  await page.keyboard.press('Escape');
  await expect(app.count()).toHaveText('5 ships');
  await expect(page.getByRole('button', { name: /^Tug and pilot/ })).toContainText('2');
  await expect(page.getByRole('button', { name: /^Tanker/ })).toContainText('0');
  await page.getByRole('button', { name: /^Tug and pilot/ }).click();
  await page.getByRole('button', { name: /^Speed/ }).click();
  await expect(row(page, /^Under 10 kn/)).toContainText('1');
  await row(page, /^Under 10 kn/).click();
  await expect(app.count()).toHaveText('1 ship');
  await expect(page.getByRole('option', { name: /SLOW TOW/ })).toBeVisible();
});

test('hidden ships leave the chart too', async ({ app, page }) => {
  await app.onChart('TEST ALGOMA');
  // At this zoom the neighbour, a tenth of a degree east, lies 146 px to the right of the chosen ship
  const card = page.locator('.hover-card');
  const point = async () => {
    await page.mouse.move(700, 300);
    await page.mouse.move(392 + (1280 - 392) / 2 + 146, 400);
    await page.waitForTimeout(250);
  };
  const shown = () => expect(async () => {
    await point();
    await expect(card).toContainText('NEAR NEIGHBOR', { timeout: 300 });
  }).toPass();
  const hidden = async () => {
    await page.keyboard.press('Escape');
    await point();
    await expect(card).toHaveCount(0);
    await page.getByRole('button', { name: 'Show all' }).click();
  };

  await shown();
  await page.getByRole('button', { name: /^Speed/ }).click();
  await row(page, /^10 to 20 kn/).click();
  await hidden();
  await shown();
  await page.getByRole('button', { name: /^Flag/ }).click();
  await country(page, /Canada/).click();
  await hidden();
  await shown();
  await page.getByRole('button', { name: /^Tanker/ }).click();
  await page.locator('.chart-map').focus();
  await point();
  await expect(card).toHaveCount(0);
});
