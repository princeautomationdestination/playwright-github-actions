import {test} from '@playwright/test'

test('First Test case',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/")
    await page.getByRole('link', { name: 'Checkboxes' }).click()
    await page.locator('#checkboxes').locator('input').nth(0).check()

})


test('Frame Handling', async({page})=>{
await page.goto("https://demoqa.com/nestedframes")
    console.log(await page.frameLocator('#frame1').frameLocator('iframe').getByText('Child Iframe', { exact: true }).textContent())
})


test('Shadow Dom', async({page})=>{
await page.goto("https://selectorshub.com/xpath-practice-page/")
await page.locator('#kils').fill("Prince Automation")
await page.waitForTimeout(3000)
})



// await page.locator('#kils')