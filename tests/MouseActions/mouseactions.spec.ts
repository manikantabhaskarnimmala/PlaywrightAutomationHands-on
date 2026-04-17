import {test, expect, chromium} from "@playwright/test";

test("mouse hover", async({})=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page =await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    const btn =page.getByRole("button",{name:'Point Me'});
    await btn.hover(); //performs hover functions 
    

    const mobilesBTN = page.locator(".dropdown-content>a:has-text('Mobiles')");
    await mobilesBTN.hover;  //performs hover functions 
    await page.waitForTimeout(3000);



});

test("Right Click", async({})=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page =await context.newPage();

    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");

    const rightCLickBTN=page.locator(".context-menu-one.btn.btn-neutral");

    await rightCLickBTN.click({button: "right"}); //performs right click on the element

    await page.waitForTimeout(3000);

})

test("Double CLick", async({})=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page =await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    const Btncopy = page.locator("//*[normalize-space()='Copy Text']");
    await Btncopy.dblclick(); //performs right click on the element

    const field2 = page.locator("#field2");
    await expect(field2).toHaveText(await page.locator("#field1").innerText());
    
    await page.waitForTimeout(4000);

});


test.only("Drag and Drop", async() =>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page =await context.newPage();

    await page.goto("https://www.globalsqa.com/demo-site/draganddrop/");

    const frame= page.frameLocator('div[rel-title="Photo Manager"] iframe');

    const pic1=frame.locator("ul#gallery li").nth(0);
    const pic2=frame.locator("ul#gallery li").nth(1);
    const pic3=frame.locator("ul#gallery li").nth(2);
    const pic4=frame.locator("ul#gallery li").nth(3);

    const targetELe =frame.locator("div#trash");
    //approach 1 
    // await pic1.hover();
    // await page.mouse.down();
    // await targetELe.hover();
    // await page.mouse.up();

    //Approach2 
    await pic1.dragTo(frame.locator("div#trash")); // this will perform drag and drop
    await pic2.dragTo(frame.locator("div#trash")); 
    await pic3.dragTo(frame.locator("div#trash")); 
    await pic4.dragTo(frame.locator("div#trash")); 

    await page.waitForTimeout(3000);

    



});