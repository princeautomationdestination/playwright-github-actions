import test from '@playwright/test'

test("Select drop down", async ({page})=>{
    await page.goto("https://www.amazon.com/")
    // await page.getByLabel("Select the department you want to search in").selectOption("search-alias=baby-products-intl-ship")
    // await page.getByLabel("Select the department you want to search in").selectOption({label:"Automotive"})
    await page.getByLabel("Select the department you want to search in").selectOption({index:6})
})

test("Custom drop down", async ({page})=>{
    await page.goto("https://www.amazon.com/")
    await page.getByRole('searchbox', { name: 'Search Amazon' }).fill("iPhone 17")
    await page.getByLabel('iphone 17 pro max', { exact: true }).click()
})

test("Multiple drop down", async ({page})=>{
    await page.goto("https://demoqa.com/select-menu")
    await page.locator("//select[@id='cars']").selectOption(["Volvo","Audi"])
})