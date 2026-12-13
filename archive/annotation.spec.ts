import {test,expect} from '@playwright/test'

test("First Test case", async ({page})=>{
    
    console.log("First Test case")
    await page.waitForTimeout(32000)
    
    
})



test("Second Test case", async ({page})=>{
    console.log("Second Test case")
})



test("Third Test case", async ({page})=>{
    console.log("Third Test case")
})