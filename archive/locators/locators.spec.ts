import {test} from '@playwright/test'


test("Advanced Locators", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/")

  const listItems = await page.getByRole("listitem")
  await listItems.click()
  
});