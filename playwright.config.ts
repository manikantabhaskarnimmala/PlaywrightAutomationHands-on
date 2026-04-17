import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({

  //timeout: 60000, // this is the global timeout for all the tests --By Mani

  //expect: {timeout:10000} , //this is the timeout for all the assertion in the tests --By Mani

  //Tagging to group the tests which I want to run -- By Mani
  // grep: /@sanity/, // include these tests
  // grepInvert :/@regression/, //exclude these tests

  testDir: './tests',

  /* Run tests in files in parallel */
  fullyParallel: true, // --By Mani

  /* Opt out of parallel tests on CI. */
  //workers: process.env.CI ? 1 : undefined,

  //Workers --By Mani
  //workers: 2,

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  //retries: process.env.CI ? 2 : 0,

  //Retry locally ---By Mani 
  //retries:3,


  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  //reporter: 'html',
  // reports By Mani
  //if we want to change the location
  reporter: [['html', { open: 'on-failure', 'outputFolder': 'html-report' },],
  // ['list'],
  // ['line']
  // ['dot']
  // [['json', { outputFile: 'results-json' }]],
  // [['junit', { outputFile: 'results-xml' }]],
  ['allure-playwright']

  ], // reports ---By Mani


  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    //Gobal Screenshot - By Mani
    screenshot: 'only-on-failure', //takes the screenshot only on failure only

    //Video
    video: 'retain-on-failure', //---- By Mani

    //For the testIdAttribute - By Mani
    testIdAttribute: 'data-test',
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      //fullyParallel: true, --By Mani
    },
    /*
       {
         name: 'firefox',
         use: { ...devices['Desktop Firefox'] },
       },
      
        
         {
           name: 'webkit',
           use: { ...devices['Desktop Safari'] },
         },
         */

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
