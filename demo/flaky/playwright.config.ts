import { defineConfig } from '@playwright/test';
import conduitConfig from '../../playwright.config';

export default defineConfig({
  ...conduitConfig,
  testDir: '.',
  globalSetup: undefined,
  workers: 1,
  use: {
    ...conduitConfig.use,
    trace: process.env.DEMO_TRACE === 'retry' ? 'on-first-retry' : 'retain-on-failure',
  },
});
