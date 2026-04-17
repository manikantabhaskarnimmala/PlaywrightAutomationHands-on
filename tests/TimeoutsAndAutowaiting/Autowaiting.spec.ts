/*
* For every action in playwright, it will checks actionabilities like VISIBLE, STABLE, RECEIVER EVENT, ENABLED, EDITABLE.
* Auto Wait will works for both actions and assertions
* Here for the actions the default timout will be 30 seconds and for expect (assertion) it is 5 seconds.
* If we want to execute the action methods without the actionability checks, then we need to mention forcing action option while performing the actions

*/

import { test, expect} from "@playwright/test";

test("AUto Wait", async({page})=>{

await page.goto("https://demowebshop.tricentis.com/");

test.setTimeout(60000); // This is the timeout for this particular test

//assertion - Auto Wait works
await expect(page).toHaveURL('https://demowebshop.tricentis.com/', {timeout:10000}); //This is the time out for this particular assertion
await expect(page.getByText("Welcome to our store")).toBeVisible({timeout:10000}); //This is the time out for this particular assertion

//Actions - Auto wait works
await page.locator("input#small-searchterms").fill("AUtomation", {force:true});
await page.getByRole("button", {name:"Search"}).click({force:true});

});