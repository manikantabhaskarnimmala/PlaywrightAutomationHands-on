import {test, expect} from "@playwright/test";

const items:Array<string>=['Cell Phone', 'Camera', 'Gift Card', "Books"];


//Approach 1: using direct for...of loop
for(let item of items){
test.skip(`Search Test 1 ${item}`, async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator('input#small-searchterms').fill(item);
    await page.locator("input[value='Search']").click();
    const items= page.locator("h2>a");
    await expect(items.nth(0)).toContainText(item, {ignoreCase:true});
    await page.waitForTimeout(2000);
});
}


//Approach 2: using forEach method;
items.forEach(item =>{
    test(`Search Test 2 ${item}`, async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator('input#small-searchterms').fill(item);
    await page.locator("input[value='Search']").click();
    const items= page.locator("h2>a");
    await expect(items.nth(0)).toContainText(item, {ignoreCase:true});
    await page.waitForTimeout(2000);
});
})
