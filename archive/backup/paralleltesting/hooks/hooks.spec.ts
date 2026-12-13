import {test, expect} from '@playwright/test'



test('Validate clicking on PIM',async({page}, testInfo)=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await page.getByText('PIM').click()
    await page.locator('i.oxd-icon.bi-caret-down-fill.oxd-userdropdown-icon').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
    console.log(`Running "${testInfo.title}" in worker #${testInfo.workerIndex}`);
   
});


test('Validate clicking on Admin',async({page}, testInfo)=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await page.getByRole('link', { name: 'Admin' }).click()
    await page.locator('i.oxd-icon.bi-caret-down-fill.oxd-userdropdown-icon').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
    
    console.log(`Running "${testInfo.title}" in worker #${testInfo.workerIndex}`);

});