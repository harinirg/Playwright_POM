import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
//import path from 'path';
const envName=process.env.ENV||'qa';
dotenv.config({path:`./env/.env.${envName}`})
//dotenv.config({ path: path.resolve(__dirname, '.env') });
//dotenv.config({path: './env/.env.qa'});
/**
 * See https://playwright.dev/docs/test-configuration.
 */

export default defineConfig({
  testDir: './tests',
  //testIgnore: ['automationexercisetest/**'],
  timeout: 70000,
  //repeatEach:3,

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1:2,

  // Add reporters here
  reporter: [
  ['html', { open: 'always' }],
  ['allure-playwright']
],//testMatch:["tests/checkbox.test.ts"],

  use: {

   // baseURL: process.env.BASE_URL,
    trace: 'retain-on-failure',
    browserName: 'chromium',
    headless: true,
    launchOptions:{slowMo:5000,},
    video: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    }
  ]
});