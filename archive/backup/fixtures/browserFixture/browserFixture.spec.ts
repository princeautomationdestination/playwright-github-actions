import { test, expect } from '@playwright/test';



test('browser fixture example', async ({ browser }) => {
  
  const context = await browser.newContext();
  const page = await context.newPage();
    await page.goto("https://the-internet.herokuapp.com/")
    const checkBoxesLink=await page.getByText("Checkboxes")
    await checkBoxesLink.click()


  const context1 = await browser.newContext();
  const page1 = await context1.newPage();
    await page1.goto("https://the-internet.herokuapp.com/")
    const abLink=await page1.getByText("A/B Testing")
    await abLink.click()
    await page1.waitForTimeout(3000)
  

});