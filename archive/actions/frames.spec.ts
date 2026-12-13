import test from '@playwright/test'



test('frame handling', async ({page})=>{

    await page.goto("https://selectorshub.com/iframe-scenario/")
    // console.log(await page.frames().length)
    const frame=await page.frame({
        url: /iframe-and-nested-iframe/
    })
    // console.log(frame?.getByPlaceholder("First Crush"))
    if(!frame){
        throw new Error("Frame not found");
    }
    // await frame.getByPlaceholder("First Crush").fill("abc")
    
    await frame.frameLocator("#pact2").getByPlaceholder("Current Crush Name").fill("Prince")
    for(const frame of page.frames()){
        console.log(frame.name())
    }
    
})