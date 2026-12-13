import {test} from '@playwright/test'


test("Actions", async ({page}) => {
await page.goto("https://demoqa.com/radio-button")

await page.getByRole('radio',{name:'Yes'}).check()

});