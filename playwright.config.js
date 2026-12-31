import { defineConfig, devices } from '@playwright/test';

// The tests drive the built site, the same files that get deployed. SKIP_BUILD tests the last build as it is, for quick reruns.
const PORT = Number(process.env.TEST_PORT) || 4179; // Set it to run parts of the suite side by side
const serve = `npx vite preview --port ${PORT} --strictPort --host 127.0.0.1`;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  retries: process.env.CI ? 1 : 0,
  forbidOnly: Boolean(process.env.CI),
  timeout: process.env.CI ? 120000 : 60000,
  expect: { timeout: process.env.CI ? 20000 : 10000 },
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    locale: 'en-US',
    timezoneId: 'America/New_York',
    colorScheme: 'light',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } }, testIgnore: /phone\.spec/ },
    { name: 'phone', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } }, testMatch: /(phone|smoke)\.spec/ },
  ],
  webServer: {
    command: process.env.SKIP_BUILD ? serve : `npm run build && ${serve}`,
    url: `http://127.0.0.1:${PORT}`,
    timeout: 180000,
    reuseExistingServer: false,
  },
});
