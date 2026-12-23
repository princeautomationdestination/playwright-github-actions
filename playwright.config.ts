import dotenv from 'dotenv';
import path from 'path';
import { defineConfig, devices } from '@playwright/test';
import { title } from 'node:process';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries:  0,
  /* Opt out of parallel tests on CI. */
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter:[['html'],['junit', { outputFile: 'test-results/results.xml' }]],
  
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */

    headless:true
    


  },

  /* Configure projects for major browsers */
  projects: [
   
    
     {
      name: 'chromium',
      use: { ...devices['Desktop Chrome']}
      // dependencies: ['set up']
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
      // dependencies: ['set up']
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
      // dependencies: ['set up']
    }
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
  
    // }
  
    
    // {
    //   name: 'set up',
    //   testMatch: 'globalsetupteardown/global.setup.ts',
    //   teardown: 'tear down'

    // },
    // {
    //   name: 'tear down',
    //   testMatch: 'globalsetupteardown/global.teardown.ts',

    // },
  
  
  
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'], screenshot:'on'},
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
