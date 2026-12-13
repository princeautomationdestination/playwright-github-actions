import { test, expect } from '@playwright/test';

test('context fixture example', async ({ context }) => {
  const page1 = await context.newPage();
  await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page1.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page1.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page1.getByRole('button', { name: 'Login' }).click()


  const page2 = await context.newPage();
  await page2.goto('https://opensource-demo.orangehrmlive.com/web/index.php');
  await page2.waitForTimeout(10000)
  

});
