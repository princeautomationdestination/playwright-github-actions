import {test} from '@playwright/test'


test.beforeAll(async()=>{
    console.log("This will run before all tests")
});

test.afterAll(async()=>{
    console.log("This will run after all tests")
});

test.beforeEach(async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
});

test.afterEach(async({page})=>{
    await page.locator('i.oxd-icon.bi-caret-down-fill.oxd-userdropdown-icon').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
});

test('Validate clicking on PIM',async({page})=>{
    await page.getByText('PIM').click()
   
});


test('Validate clicking on Time',async({page})=>{
    await page.getByRole('link', { name: 'Time' }).click()
});