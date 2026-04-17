import {test, expect} from "@playwright/test";
import fs from "fs";

// Step 1: Define the file path
const jsonPath = 'test-data/testdata.json';
// Step 2: Read the file content as a string
const rawJsonData: string= fs.readFileSync(jsonPath, 'utf-8');
// Step 3: Convert JSON string into JavaScript object
const loginTestData:any[] = JSON.parse(rawJsonData);

const url = "https://demowebshop.tricentis.com/login";

test.describe("testing login with different data", async() => {

    for (const {uname, pass, validity} of loginTestData) {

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