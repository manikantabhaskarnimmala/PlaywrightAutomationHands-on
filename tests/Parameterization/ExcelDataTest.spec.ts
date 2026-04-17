import {test, expect} from "@playwright/test";

import * as XLSX from 'xlsx';
//Prerequisits need to instal xlsx module (3rd party module)
// cmd---> npm install xlsx

//reading excel
const excelPath ="test-data/testdataExcel.xlsx";
const workbook = XLSX.readFile(excelPath);
const sheetName  = workbook.SheetNames[0];
const worksheet=workbook.Sheets[sheetName];

//convert excel ---> Json
const loginTestData:any[]=XLSX.utils.sheet_to_json(worksheet);

const url = "https://demowebshop.tricentis.com/login";
const timestamp =Date.now(); //gives the current time with seconds
    

test.describe("testing login with different data", () => {

    for (const {email, password, validity} of loginTestData) {

        test(`Login Test for ${email} and ${password} `, async ({ page }) => {

            await page.goto(url);
            //await page.getByRole('link', { name: 'Log in' }).click();
            await page.locator("#Email").fill(email);
            await page.locator("#Password").fill(password);
            await page.locator("input[value='Log in']").click();

            if (validity.toLowerCase() === 'valid') {
                const logoutLink=page.getByRole('link', { name: 'Log out' });
                await expect(logoutLink).toBeVisible({timeout:5000});
                await page.screenshot({path:`Screenshots/${email}-${timestamp}.png`});
                await logoutLink.click();
                console.log("Login was Successful");
            } else {
                const message =page.locator("div.validation-summary-errors");
                await expect(message).toBeVisible({timeout:5000});
                console.log("Login was unsuccessful");
            }

        });

    }
});