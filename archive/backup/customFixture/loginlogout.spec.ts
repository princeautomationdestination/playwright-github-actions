import {test} from '@playwright/test'

test('Validate clicking on PIM',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await page.getByText('PIM').click()
    // await page.getByRole('link', { name: 'Time' }).click()


    // Teardown: Log out after the test
    await page.locator('i.oxd-icon.bi-caret-down-fill.oxd-userdropdown-icon').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
});


test('Validate clicking on Time',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    
    await page.getByRole('link', { name: 'Time' }).click()


    // Teardown: Log out after the test
    await page.locator('i.oxd-icon.bi-caret-down-fill.oxd-userdropdown-icon').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
});