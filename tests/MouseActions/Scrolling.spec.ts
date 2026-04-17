import{test, expect, Locator, chromium} from "@playwright/test";

test("Scrolling page ", async({})=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page =await context.newPage();

    await page.goto("https://demowebshop.tricentis.com/");

    const element =page.locator("a").filter({hasText:"nopCommerce"});
    console.log(await element.innerText());
    await expect(element).toHaveText("nopCommerce");

    await page.waitForTimeout(5000);


});

test.only("scrolling test 2 ", async({})=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page =await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    const element =page.locator("input#comboBox");

    await element.click();
    const dropdownValue = page.locator("div#dropdown>div");

    await dropdownValue.selectOption({value:"Item 100"});

    await page.waitForTimeout(2000);

})