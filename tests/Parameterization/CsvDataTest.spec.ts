import {test, expect} from '@playwright/test';
 
import fs from 'fs';
import {parse} from 'csv-parse/sync';

//reading data fromcsv file

const csvPath ='test-data/csvData.csv';
const fileContent =fs.readFileSync(csvPath, 'utf-8');


type LoginData = {
  uname: string;
  pass: string;
  validity: string;
};


const records:LoginData[]= parse(fileContent, 
    {   columns:true, 
        skip_empty_lines:true, 
        trim: true
    }); 
//here records returns data is not of array format 

const url = "https://demowebshop.tricentis.com/login";

test.describe("login testing with different data", () => {

    for (const data of records) {

        test(`Login Test for email:"${data.uname}" and password:"${data.pass}"`, async ({ page }) => {

            await page.goto(url);
            //await page.getByRole('link', { name: 'Log in' }).click();
            await page.locator("#Email").fill(data.uname);
            await page.locator("#Password").fill(data.pass);
            await page.locator("input[value='Log in']").click();

            if (data.validity.toLowerCase() === 'valid') {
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