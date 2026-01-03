import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,
  // workers: 1,
  
  /* Reporter HTML */
  reporter: 'html',

 use: {
    /* Define base URL*/
    baseURL: 'https://opensource-demo.orangehrmlive.com',

    /* Collect trace only on retries to minimize CI overhead */
    trace: 'on-first-retry',
    
    /* Capture screenshot automatically upon test failure */
    screenshot: 'only-on-failure',
  
    /* Retain video recording only when a test fails*/
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit', 
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});