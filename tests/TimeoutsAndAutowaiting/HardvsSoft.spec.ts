/*
* Hard Assertions: These assertions are both Auto-retrying and non-Retrying Assertion.
* And in these assertion, if one of the assertions is failed, then the execution will be terminated.
* 
* Soft Assertions: These are also both Auto-retrying and no-retrying assertion
* and in these type of assertions, if any one of the assertions is failed, then the execution won't be terminated.

*/

import {test, expect} from "@playwright/test";

test("Soft vs Hard", async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    //hard Assertions
    // await expect(page).toHaveTitle("Demo Web Shop2"); //it will fail and the execution will be terminated
    // await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    // await expect(page.getByText("Welcome to our store")).toBeVisible();

    //Soft Assertion
    await expect.soft(page).toHaveTitle("Demo Web Shop2"); //This will also fail, but execution won't be terminated
    await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");
    await expect.soft(page.getByText("Welcome to our store")).toBeVisible();

});