import {test, expect} from '@playwright/test'

test.describe.configure({mode:'parallel'})
test('Validate checking first checkbox',{tag:"@smoke"},async({page}, testInfo)=>{
    await page.goto("https://the-internet.herokuapp.com/")
    const checkBoxesLink=await page.getByText("Checkboxes")
    await checkBoxesLink.click()
    const firstCheckbox=await page.locator("//input[@type='checkbox']").nth(0)
    await firstCheckbox.check()
    await expect(firstCheckbox).toBeChecked()
    console.log("First checkbox is checked")
    console.log(`Running "${testInfo.title}" in worker #${testInfo.workerIndex}`);
})

test('Validate unchecking checkbox',{annotation:{type:'issue',description:'jira-123'}},async({page}, testInfo)=>{
    await page.goto("https://the-internet.herokuapp.com/")
    const checkBoxesLink=await page.getByText("Checkboxes")
    await checkBoxesLink.click()

    const secondCheckbox=await page.locator("//input[@type='checkbox']").nth(1)
    await secondCheckbox.uncheck()

    await expect(secondCheckbox).not.toBeChecked()
    console.log(`Running "${testInfo.title}" in worker #${testInfo.workerIndex}`);
})



