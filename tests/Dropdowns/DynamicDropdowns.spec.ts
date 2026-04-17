
import {test, expect, Locator} from "@playwright/test";

test("Dynamic Dropdowns", async({page})=>{

    await page.goto("https://www.flipkart.com/");

    await page.waitForLoadState();
    await page.locator("input[name='q']").nth(1).fill("APple Iphone");
    await page.waitForTimeout(3000); //As this were auto suggested dropdown we need to have hard code wait
    const options:Locator= page.locator('ul>li');

    //console.log(`Count of the auto suggestions : await ${options}.Count`);
    console.log("count of the auto suggestion : ", options.count);
    await page.waitForTimeout(2000);


})