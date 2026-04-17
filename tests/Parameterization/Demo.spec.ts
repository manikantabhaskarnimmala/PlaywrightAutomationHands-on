import { test, expect } from '@playwright/test';

const url = "https://demowebshop.tricentis.com/login";

const loginTestData = [
    ["testing.playwright@gamil.com", "Testing#", "valid"],
    ["Hello@gmail.com", "hello", "invalid"],
    ["world@gmail.com", "world", "invalid"],
];

test.describe("testing login with different data", async() => {

    for (const [uname, pass, validity] of loginTestData) {

        test(`Login Test for ${uname} and ${pass}`, async ({ page }) => {

            await page.goto(url);
            //await page.getByRole('link', { name: 'Log in' }).click();
            await page.locator("#Email").fill(uname);
            await page.locator("#Password").fill(pass);
            await page.locator("input[value='Log in']").click();

            if (validity.toLowerCase() === 'valid') {
                const logoutLink=page.getByRole('link', { name: 'Log out' });
                await expect(logoutLink).toBeVisible({timeout:5000});
                await logoutLink.click();
                await console.log("Login was Successful");
            } else {
                const message =page.locator("div.validation-summary-errors");
                await expect(message).toBeVisible({timeout:5000});
                await console.log("Login was unsuccessful");
            }

        });

    }
});
