import { expect, test } from './book';

test('a sighting is logged and found again on a phone', async ({ app, book, page }) => {
  const spill = () => page.evaluate(() => [document.scrollingElement.scrollWidth - innerWidth, document.scrollingElement.scrollHeight - innerHeight]);
  await app.open();
  await page.getByRole('button', { name: 'Expand panel' }).click();
  await book.start();
  await app.noOverlap('.panel-head', '.panel-body .scopes', '.book-bar .segmented', '.book-bar .account', '.empty');
  await app.find('TEST ALGOMA');
  await page.getByRole('button', { name: 'Details' }).tap();
  await book.log('Mackinaw City');
  expect(await spill()).toEqual([0, 0]);
  await page.locator('.sighting-when').tap();
  await expect(page.locator('.chart')).toHaveAttribute('data-active', 'true');
  await expect(page.locator('.panel')).toHaveAttribute('data-collapsed', 'true');
});
