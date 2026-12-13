import { test as base, Page } from '@playwright/test';

type LoginFixtures = {
  loggedinpage: Page
};


export const test = base.extend<LoginFixtures>({
loggedinpage: async ({ page }, use) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await use(page);

    await page.locator('i.oxd-icon.bi-caret-down-fill.oxd-userdropdown-icon').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();

}
});

// export { expect } from '@playwright/test';