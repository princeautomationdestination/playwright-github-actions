import { test } from '@playwright/test';

test('browserName fixture example', async ({ browserName, page }) => {
  await page.goto('https://the-internet.herokuapp.com/');
  console.log(`Running in browser: ${browserName}`);
});