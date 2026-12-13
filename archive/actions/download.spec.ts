import test from '@playwright/test'
import path from 'path'

test('Download file 1', async ({page})=>{
const downloadEvent=page.waitForEvent("download")
await page.goto("https://the-internet.herokuapp.com/download")
await page.getByRole('link', { name: 'download.jpg' }).click()
const downloadedFile=await downloadEvent
await downloadedFile.saveAs(path.join(__dirname,"../../","downloads",downloadedFile.suggestedFilename()))
})


test('Download file 2', async ({page})=>{

    const downloaded=new Promise(resolve=>{
    page.on("download",async (download)=>{
    await download.saveAs(path.join(__dirname,"../../","downloads",download.suggestedFilename()))
    resolve(true)
})
    })

await page.goto("https://the-internet.herokuapp.com/download")
await page.getByRole('link', { name: 'download.jpg' }).click()
await downloaded


})