import { defineConfig } from 'playwright';

export default defineConfig({
  timeout: 45_000,
  expect: { timeout: 8_000 },
  use: { headless: true, actionTimeout: 10_000, navigationTimeout: 30_000 },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }]
});
