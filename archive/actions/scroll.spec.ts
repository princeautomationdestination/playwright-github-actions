import test from '@playwright/test'


test("scroll1", async ({page})=>{
    await page.goto("https://www.amazon.com/")
    await page.waitForTimeout(3000)
    
    const container=await page.locator("#desktop-1")
    await container.scrollIntoViewIfNeeded()
    const product=await container.getByAltText("Gildan Men's Crew T-Shirts, Multipack, Style G1100")
    await product.scrollIntoViewIfNeeded()
    await product.click()

})