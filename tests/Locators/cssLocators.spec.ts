/* 
CSS locator: With Tag Name and attribute, we can create CSS locator

tag with Id   -> tag#id
tag with class  -> tag.class
tag with anyother attribute  ->tag[attribute=value]
tag with class & attribute  -> tag.class[attribute=value]

Note: in all the locators tagname is optional.

To use the CSS locators or Xpath in Playwright

syntax: page.Locator(CSS/Xpath)

*/

import {test,expect, Locator} from "@playwright/test"

test("CSS Locator", async({page})=>{


    await page.goto("https://demowebshop.tricentis.com/");


    //tag with ID
    //let searchBox:Locator=page.locator("#small-searchterms");
    //await expect(searchBox).toBeVisible();

    //await 
    
    
    //tag with class
    await page.locator("input.search-box-text").fill("T-shirts");

    await page.waitForTimeout(2000);

    

    //tage with any other attribute
    await page.locator("input.button-1[value='Search']").click();
    await page.waitForTimeout(2000);












})