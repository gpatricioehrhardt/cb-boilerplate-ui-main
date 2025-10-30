import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests',

  snapshotDir: './tests/snapshots',
  outputDir: './tests/test-results',

  use: {
    headless: true,
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'visual-desktop',
      use: {
        viewport: { width: 1280, height: 800 },
      },
    },
    {
      name: 'visual-tablet',
      use: {
        viewport: { width: 768, height: 1024 },
      },
    },
    {
      name: 'visual-mobile',
      use: {
        viewport: { width: 375, height: 812 },
        isMobile: true,
      },
    },
  ],

  expect: {
    toHaveScreenshot: { threshold: 0.2 },
  },

  reporter: 'html',
});