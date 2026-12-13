import {test, expect} from '@playwright/test'

test.describe("Main Module",()=>{
test('Validate checkboxes link',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/")
    const checkBoxesLink=await page.getByText("Checkboxes")
    await expect(checkBoxesLink).toBeVisible()
    console.log("Checkboxes link is visible")
    console.log("Context is "+page.context())   
})
})





