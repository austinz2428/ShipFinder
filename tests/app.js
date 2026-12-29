import { readFileSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';
import { fleet, track } from './fleet';

// Opens the app with every outside service played by a stand-in, and fails any test in which the page logs an error,
// throws, or asks for something no stand-in covers.

const RELAY = 'http://relay.test';
const PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
// The real typeface: its widths decide what fits
const FONT = readFileSync('node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2');
const json = (body, status = 200) => ({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
const image = { status: 200, contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, body: PIXEL };

const FACE = "@font-face { font-family: Archivo; font-weight: 100 900; font-stretch: 62% 125%; src: url(https://fonts.gstatic.com/archivo.woff2) format('woff2'); }";

/** Each entry answers for one outside service. A test can put its own in front with `app.answer`. */
const STAND_INS = [
  [/^http:\/\/relay\.test\/health/, () => json({ ok: true })],
  [/^http:\/\/relay\.test\/api\/(vessels|great-lakes)/, () => json({ vessels: fleet(), last_updated: new Date().toISOString() })],
  [/\/vessels\/316001001\/track/, () => json(track())],
  [/\/vessels\/\d+\/track/, () => ({ status: 404, headers: { 'access-control-allow-origin': '*' }, body: '' })],
  [/^https:\/\/fonts\.googleapis\.com\//, () => ({ status: 200, contentType: 'text/css', headers: { 'access-control-allow-origin': '*' }, body: FACE })],
  [/^https:\/\/fonts\.gstatic\.com\//, () => ({ status: 200, contentType: 'font/woff2', headers: { 'access-control-allow-origin': '*' }, body: FONT })],
  [/^https:\/\/tiles\.openwaters\.io\/seamap\/style\.json/, () => json({ version: 8, sources: {}, layers: [{ id: 'sea', type: 'background', paint: { 'background-color': '#a9d6f0' } }] })],
  [/^https:\/\/tiles\.openfreemap\.org\/planet$/, () => json({ tiles: ['https://tiles.openfreemap.org/planet/{z}/{x}/{y}.pbf'], maxzoom: 14 })],
  [/^https:\/\/tiles\.openfreemap\.org\/.*\.pbf/, () => ({ status: 200, contentType: 'application/x-protobuf', headers: { 'access-control-allow-origin': '*' }, body: Buffer.alloc(0) })],
  [/^https:\/\/s3\.amazonaws\.com\/elevation-tiles-prod\//, () => image],
  [/^https:\/\/api\.open-meteo\.com\//, () => json({ current: { snow_depth: 0 }, daily: { temperature_2m_mean: [] } })],
  [/^https:\/\/api\.openwaters\.io\/tides\//, () => json({})],
  [/^https:\/\/(commons\.wikimedia|en\.wikipedia)\.org\//, () => json({})],
  [/^https:\/\/(flagcdn\.com|tile\.openstreetmap\.org|server\.arcgisonline\.com)\//, () => image],
];

export const test = base.extend({
  // Test machines have no graphics card, and drawing the 3D scenes on the processor takes seconds a frame. Unless a
  // test asks to see one, everything about a scene still runs except filling in its pixels.
  draws3D: [false, { option: true }],

  app: async ({ page, baseURL, draws3D }, use) => {
    // A browser logs every 404 itself, and that is how the track service says it has nothing
    const faults = [], expected = [/404 .*\/track$/], answers = [...STAND_INS];
    page.on('console', (m) => { if (m.type() === 'error') faults.push(`console: ${m.text()} ${m.location().url || ''}`); });
    page.on('pageerror', (e) => faults.push(`thrown: ${e.stack || e.message}`));

    await page.route('**/*', async (route) => {
      const url = route.request().url();
      const hit = answers.find(([re]) => re.test(url));
      if (hit) {
        const reply = await hit[1](route);
        return reply === 'abort' ? route.abort() : reply === 'live' ? route.continue() : route.fulfill(reply);
      }
      if (url.startsWith(baseURL) || url.startsWith('blob:') || url.startsWith('data:')) return route.continue();
      faults.push(`no stand-in for ${url}`);
      return route.abort();
    });

    // The live feed: opens like the relay's socket, answers pings, and sends whatever a test hands it
    await page.addInitScript(([relay]) => {
      localStorage.setItem('shipfinder_relay_url', relay);
      const open = new Set();
      window.__feed = (msg) => open.forEach((s) => s.onmessage?.({ data: JSON.stringify(msg) }));
      window.WebSocket = class {
        static OPEN = 1;
        readyState = 0;
        constructor() {
          setTimeout(() => {
            if (window.__noFeed) { this.readyState = 3; this.onclose?.({}); return; }
            this.readyState = 1;
            open.add(this);
            this.onopen?.({});
          }, 30);
        }
        send(text) { if (JSON.parse(text).type === 'PING') setTimeout(() => this.onmessage?.({ data: '{"type":"PONG"}' }), 20); }
        close() { this.readyState = 3; open.delete(this); }
      };
    }, [RELAY]);
    if (!draws3D) {
      await page.addInitScript(() => {
        ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements'].forEach((f) => { WebGL2RenderingContext.prototype[f] = () => {}; });
      });
    }

    const app = {
      page,
      phone: (page.viewportSize()?.width || 0) < 720,
      /** Answer matching requests differently from the usual stand-in. */
      answer: (re, reply) => answers.unshift([re, reply]),
      /** Errors a test sets out to cause. */
      expectFault: (re) => expected.push(re),
      count: () => page.locator('.fleet-bar h2'),
      open: async () => {
        await page.goto('/');
        await expect(app.count()).toHaveText(/^\d+ ships?$/);
      },
      find: async (name) => {
        await page.getByRole('combobox', { name: 'Find a ship' }).fill(name);
        await page.getByRole('option', { name: new RegExp(name) }).first().click();
      },
      /** Opens a ship and steps back from its 3D view to the chart. */
      onChart: async (name) => {
        await app.find(name);
        await page.getByRole('button', { name: 'Chart', exact: true }).click();
        await expect(page.locator('.chart')).toHaveAttribute('data-active', 'true');
      },
      /** Every one of these is on screen, and none covers another. */
      noOverlap: async (...selectors) => {
        const { width, height } = page.viewportSize(), boxes = [];
        for (const s of selectors) {
          const el = page.locator(s).first();
          await expect(el, s).toBeVisible();
          boxes.push([s, await el.boundingBox()]);
        }
        const wrong = [];
        boxes.forEach(([s, b], i) => {
          if (b.x < -1 || b.y < -1 || b.x + b.width > width + 1 || b.y + b.height > height + 1) wrong.push(`${s} runs off the screen`);
          boxes.slice(i + 1).forEach(([t, c]) => {
            const w = Math.min(b.x + b.width, c.x + c.width) - Math.max(b.x, c.x), h = Math.min(b.y + b.height, c.y + c.height) - Math.max(b.y, c.y);
            if (w > 1 && h > 1) wrong.push(`${s} and ${t} overlap by ${Math.round(w)} x ${Math.round(h)}`);
          });
        });
        expect(wrong).toEqual([]);
      },
    };
    await use(app);
    expect(faults.filter((f) => !expected.some((re) => re.test(f))), 'errors while the test ran').toEqual([]);
  },
});

export { expect };
