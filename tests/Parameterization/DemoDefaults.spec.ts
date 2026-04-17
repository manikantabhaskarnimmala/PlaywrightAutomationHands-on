import { test, expect, Page } from '@playwright/test';

let page: Page;
const url = "https://demowebshop.tricentis.com/";

const loginTestData: string[][] = [
    ["testing.playwright@gamil.com", "Testing", "valid"],
    ['Hello', "hello", "invalid"],
    ["world", 'world', 'invalid']
]


test.describe("testing login with different data",{tag: ["@smoke"]}, async () => {

    for (const [uname, pass, validity] of loginTestData) {

        test.beforeAll('Invoke URL', async ({ browser }) => {
            page = await browser.newPage();
            await page.goto(url);
        })

        test.afterAll("Close Browser", async () => {
            await page.close();
        })

        test.beforeEach("Login to commence", async () => {
            await page.getByRole('link', { name: 'Log in' }).click();
            await page.getByRole('textbox', { name: "Email" }).fill(uname);
            await page.getByRole('textbox', { name: 'Password' }).fill(pass);
            await page.getByRole('button', { name: 'Log in' }).click();
        });

        test(`Login Test for ${uname} and ${pass}`, async () => {
            if (validity.toLowerCase() === 'valid') {
                const logoutLink = page.getByRole('link', { name: "Log out" });
                await expect(logoutLink).toBeVisible();
            } else {
                const message = page.getByText("Login was unsuccessful. Please correct the errors and try again.");
                await expect(message).toContainText("unsuccessful");
            }
        })
    }
})




