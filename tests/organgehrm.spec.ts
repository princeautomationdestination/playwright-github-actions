import { test,expect} from '@playwright/test';

// Non-POM example: locators are declared directly inside the test body.

test('Sample Login Flow', { tag: "@sample" }, async ({ page }) => {
    
    // Navigate to Application
    await page.goto("https://opensource-demo.orangehrmlive.com/");
   
    // using page.locator() method to locate the username input field and fill it
    let txtUserName = await page.getByRole("textbox", { name: "Username" })
    await txtUserName.fill("Admin");

    // using page.fill() method to locate the password input field and fill it
    let txtPassword = await page.locator("input[placeholder='Password']")
    await txtPassword.fill("admin123");

    let btnLogin = await page.locator("button[type='submit']")
    await btnLogin.click();
    const dashboard=await page.getByRole('heading', {
    name: 'Dashboard'});
    await expect(dashboard).toContainText('Dashboard');
})

