import { defineConfig, devices } from '@playwright/test';

// The logbook's own tests: the built site with its real server and a real, empty database, all on this computer.
// Passkeys are tied to a site's name, and a bare address like 127.0.0.1 can't have them.
const PORT = 4180;
const serve = `node logbook/serve.mjs --fresh --port ${PORT}`;

export default defineConfig({
  testDir: 'logbook/tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  retries: process.env.CI ? 1 : 0,
  forbidOnly: Boolean(process.env.CI),
  timeout: process.env.CI ? 120000 : 60000,
  expect: { timeout: process.env.CI ? 20000 : 10000 },
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'en-US',
    timezoneId: 'America/New_York',
    colorScheme: 'light',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } }, testIgnore: /phone\.spec/ },
    { name: 'phone', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } }, testMatch: /phone\.spec/ },
  ],
  webServer: {
    command: process.env.SKIP_BUILD ? serve : `npm run build && ${serve}`,
    url: `http://localhost:${PORT}`,
    timeout: 240000,
    reuseExistingServer: false,
  },
});
