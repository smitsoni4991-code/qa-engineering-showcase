import { defineConfig, devices } from '@playwright/test';

/**
 * Enterprise Playwright Configuration
 * 
 * Features:
 * - Multi-browser testing (Chromium, Firefox, WebKit)
 * - Parallel execution for CI speed
 * - Automatic retries on CI
 * - Video & trace capture on failure
 * - HTML report generation
 * - Screenshot comparison for visual regression
 * 
 * @author Smit Soni
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ...(process.env.CI ? [['github' as const]] : []),
  ],

  use: {
    /* Base URL for SauceDemo application */
    baseURL: 'https://www.saucedemo.com',

    /* Capture trace & video on first retry for debugging */
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',

    /* Default viewport */
    viewport: { width: 1280, height: 720 },

    /* Action timeout */
    actionTimeout: 10000,

    /* Navigation timeout */
    navigationTimeout: 30000,
  },

  /* Timeout per test */
  timeout: 60000,

  /* Expect timeout */
  expect: {
    timeout: 10000,
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.05,
    },
  },

  projects: [
    /* ── Desktop Browsers ── */
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* ── Mobile Viewports ── */
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 13'] },
    },
  ],
});
