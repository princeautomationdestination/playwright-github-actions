import test from '@playwright/test'

test("event handling 1", async ({page})=>{
    const requestevent=page.waitForEvent("requestfinished")
    await page.goto("https://www.amazon.com/")
    const requstfinished=await requestevent
    console.log(await requstfinished.allHeaders())

})

test("event handling 2", async ({page})=>{
    const requesthandler=async (requstfinished:any)=>{console.log(await requstfinished.allHeaders())}
    page.on("requestfinished",requesthandler)
    page.on("load",()=>console.log("page is loaded"))
    await page.goto("https://www.amazon.com/")
    page.off("requestfinished",requesthandler)
    console.log("======")
    await page.goto("https://www.amazon.com/")
})


test("event handling 3", async ({page})=>{
    const requesthandler=async (requstfinished:any)=>{console.log(await requstfinished.allHeaders())}
    page.once("requestfinished",requesthandler)
    await page.goto("https://www.amazon.com/")
    console.log("======")
    await page.goto("https://www.amazon.com/")
})





























