import {test as base} from '@playwright/test'

export const test = base.extend(
    {
        page: async ({ page }, use) => {
            page.on('dialog', async dialog => {
            console.log(`Dialog: ${dialog.type()} - ${dialog.message()}`);
            await dialog.accept("PrinceAutomationDestination");
    });
    await use(page);

        }

    }
)
