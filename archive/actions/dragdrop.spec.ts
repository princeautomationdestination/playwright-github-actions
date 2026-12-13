import {test} from '@playwright/test'

test("Drag and Drop1", async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/drag_and_drop")
    await page.getByText('A', { exact: true }).dragTo(await page.getByText('B', { exact: true }))
    
})


test("Drag and Drop2", async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/drag_and_drop")
    await page.getByText('A', { exact: true }).hover()
    await page.mouse.down()
    await page.getByText('B', { exact: true }).hover()
    await page.mouse.up()
    
})