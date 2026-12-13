import test from '@playwright/test'

test("Alert Handling 1", async ({page})=>{
    page.on('dialog', async dialog =>{
        console.log(dialog.message())
       await dialog.accept()
    })
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    await page.getByRole('button', { name: 'Click for JS Alert' }).click()

})