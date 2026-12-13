import test, { Page } from '@playwright/test'

test('window handling', async ({page})=>{
    const popupPromise=page.waitForEvent('popup')
    await page.goto("https://www.amazon.com/ap/signin?openid.return_to=https%3A%2F%2Fwww.amazon.com%2F%3Fref_%3Dnav_signin&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.assoc_handle=usflex&openid.mode=checkid_setup&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0")
    await page.getByRole("button", {name: "Need help?"}).click()
    const popup=await popupPromise
    await popup.waitForLoadState()
    await popup.locator("//input[@type='submit' and @data-action-type='DISMISS']").click()
    await page.getByRole("textbox", {name: "Enter mobile number or email"}).fill("1234567890")

})

test('window handling1', async ({page})=>{


    const popupPromise=new Promise<Page>(resolve =>{
        page.on('popup', async newPage =>{
        resolve(newPage)

    })

    })

    
    
    await page.goto("https://www.amazon.com/ap/signin?openid.return_to=https%3A%2F%2Fwww.amazon.com%2F%3Fref_%3Dnav_signin&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.assoc_handle=usflex&openid.mode=checkid_setup&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0")
    await page.getByRole("button", {name: "Need help?"}).click()
    const popup=await popupPromise

    
    await popup.locator("//input[@type='submit' and @data-action-type='DISMISS']").click()
    await page.getByRole("textbox", {name: "Enter mobile number or email"}).fill("1234567890")

})




