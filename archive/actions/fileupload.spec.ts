import {test,Request} from '@playwright/test'
import { request } from 'http'
import path from 'path'

test('File Upload 1', async ({page,request})=>{
    await page.goto("https://the-internet.herokuapp.com/upload")
    const fileUpload=await page.locator("//input[@id='file-upload']")
    const filePath=path.join(__dirname,"../../files","PrinceAutomationYT.jpg")
    await fileUpload.setInputFiles(filePath)

})


test('File Upload 2', async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/upload")
    const fileUpload=await page.locator("//input[@id='file-upload']")
    const filePath=path.join(__dirname,"../../files","PrinceAutomationYT.jpg")
    const fileChooserEvent= page.waitForEvent('filechooser')
    await fileUpload.click()
    const fileChooserPromise=await fileChooserEvent;
    await fileChooserPromise.setFiles(filePath)

})


test('Multiple File Upload', async ({page})=>{
    await page.goto("https://blueimp.github.io/jQuery-File-Upload/")
    const fileUpload=await page.locator("//input[@type='file']")
    const filePath=path.join(__dirname,"../../files","PrinceAutomationYT.jpg")
    const filePath1=path.join(__dirname,"../../files","PrinceAutomationYT1.jpg")
    await fileUpload.setInputFiles([filePath,filePath1])

})


test('Memory Upload', async ({page})=>{
    await page.goto("https://blueimp.github.io/jQuery-File-Upload/")
    const fileUpload=await page.locator("//input[@type='file']")
    
    await fileUpload.setInputFiles({
        name:"prince.text",
        mimeType: "plain/text",
        buffer: Buffer.from("Welcome to Prince Automation")
    })

    

})

test("amazon", async ({page})=>{
page.on('request', request => console.log(`Request sent: ${request.url()}`));
const listener = (request:Request) => console.log(`Request finished: ${request.url()}`);
page.on('requestfinished', listener);
await page.goto('https://www.amazon.in/');

page.off('requestfinished', listener);
await page.goto('https://www.amazon.in/');

})