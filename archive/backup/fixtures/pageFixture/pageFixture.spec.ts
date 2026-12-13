import {test, expect} from '@playwright/test'

test('Validate checkboxes link',async({page})=>{
    await page.goto("/")
    const checkBoxesLink=await page.getByText("Checkboxes")
    await expect(checkBoxesLink).toBeVisible()
    console.log("Checkboxes link is visible")
})

