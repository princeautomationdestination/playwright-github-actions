import { test  } from '@playwright/test';


test('has title', async ({ page}) => {
 await page.goto('https://petstore.swagger.io/');
 await page.getByText('Authorize').click();
 await page.locator('#api_key_value').fill('special-key')
 await page.locator('button').filter({ hasText: 'Close' }).first().click();
await page.locator("//div[@id='operations-pet-updatePet']//span[@class='opblock-summary-method'][normalize-space()='PUT']").click();
await page.getByText('Try it out').click();
await page.locator('textarea.body-param__text').fill('{"id": 6511,"category": {"id": 0,"name": "string"},"name": "cat123","photoUrls": ["string"],"tags": [{"id": 0,"name": "string"}],"status": "available"}');
await page.waitForTimeout(3000)
await page.getByRole('button', { name: 'Execute' }).click();
const response = await page.request.get("https://petstore.swagger.io/v2/pet/6511");
const data = await response.json();
console.log(data);
});

