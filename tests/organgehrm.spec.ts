import { test,expect} from '@playwright/test';

// Non-POM example: locators are declared directly inside the test body.

test('Sample Login Flow', { tag: "@sample" }, async ({ page }) => {
    
    // Navigate to Application
    await page.goto("https://opensource-demo.orangehrmlive.com/");
   
    // using page.locator() method to locate the username input field and fill it
    let txtUserName = page.getByRole("textbox", { name: "Username" })
    await txtUserName.fill("Admin");

    // using page.fill() method to locate the password input field and fill it
    let txtPassword = page.locator("input[placeholder='Password']")
    await txtPassword.fill("admin123");

    let btnLogin = page.locator("button[type='submit']")
    await btnLogin.click();
    // verify login successful
    await expect(page.locator("h6")).toHaveText("Dashboard");

    // click on PIM link
    let lnkPIM = page.getByRole("link", { name: "PIM" }).describe("PIM Link")
    await lnkPIM.click();

    // click on Add Employee link
    let lnkAddEmployee = page.getByRole("link", { name: "Add Employee" })
    await lnkAddEmployee.click();

    // Enter First Name
    let txtFirstName = page.getByPlaceholder("First Name")   
    await txtFirstName.fill("Prince");

    // Enter Last Name
    let txtLastName = page.getByPlaceholder("Last Name")
    await txtLastName.fill("Automation");

    // Enter Employee ID
    let txtEmployeeId = page.getByText("Employee Id").locator("xpath=../..").getByRole("textbox")

    //create a random number between 10000 and 99999
    let randomNumber = Math.floor(Math.random() * (99999 - 10000 + 1)) + 10000;
    await txtEmployeeId.fill(randomNumber.toString());

    // Click on Save button
    let btnSave = page.getByRole("button", { name: "Save" })
    await btnSave.click();
})

test('Invalid Login Flow', { tag: "@sample" }, async ({ page }) => {
    
    // Navigate to Application
    await page.goto("https://opensource-demo.orangehrmlive.com/");
   
    // using page.locator() method to locate the username input field and fill it
    let txtUserName = page.getByRole("textbox", { name: "Username" })
    await txtUserName.fill("Admin123");

    // using page.fill() method to locate the password input field and fill it
    let txtPassword = page.locator("input[placeholder='Password']")
    await txtPassword.fill("admin123456");

    let btnLogin = page.locator("button[type='submit']")
    await btnLogin.click();
    // verify login successful
    await expect(page.locator("h6")).toHaveText("Dashboard");

    // click on PIM link
    let lnkPIM = page.getByRole("link", { name: "PIM" }).describe("PIM Link")
    await lnkPIM.click();

    
})
