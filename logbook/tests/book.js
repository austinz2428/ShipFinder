import { expect, test as base } from '../../tests/app';

// Adds a device that can keep passkeys, and the few steps every logbook test starts with.

export const test = base.extend({
  book: async ({ app, page }, use) => {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('WebAuthn.enable');
    const { authenticatorId } = await cdp.send('WebAuthn.addVirtualAuthenticator', {
      options: { protocol: 'ctap2', transport: 'internal', hasResidentKey: true, hasUserVerification: true, isUserVerified: true, automaticPresenceSimulation: true },
    });
    // Tracks of days nothing was heard on, and requests the server is meant to refuse
    app.expectFault(/404 .*\/track\?/);
    app.expectFault(/4\d\d .*\/logbook/);
    const book = {
      /** Whether the person agrees when asked for their passkey. */
      agrees: (yes) => cdp.send('WebAuthn.setUserVerified', { authenticatorId, isUserVerified: yes }),
      tab: () => page.getByRole('radio', { name: 'Logbook' }).click(),
      show: (what) => page.getByRole('radio', { name: what }).click(),
      start: async (name = 'Ada') => {
        await book.tab();
        await book.show('Sightings');
        await page.getByLabel('Your name').fill(name);
        await page.getByRole('button', { name: 'Start a logbook' }).click();
        await expect(page.getByRole('heading', { name: 'No sightings yet' })).toBeVisible();
      },
      log: async (place, note = '') => {
        await page.getByRole('button', { name: 'Log a sighting' }).click();
        await page.getByLabel('Where you were').fill(place);
        if (note) await page.getByLabel('Notes').fill(note);
        await page.getByRole('button', { name: 'Save sighting' }).click();
        await expect(page.locator('.sightings li', { hasText: place })).toBeVisible();
      },
      settings: () => page.getByRole('button', { name: 'Logbook settings' }).click(),
      /** Talks to the server as this page would. */
      send: (method, path, body) => page.evaluate(async ([m, p, b]) => {
        const res = await fetch(`/logbook${p}`, { method: m, body: b === undefined ? undefined : JSON.stringify(b) });
        return { status: res.status, body: await res.json() };
      }, [method, path, body]),
    };
    await use(book);
  },
});

export { expect };
