import {test, expect,chromium} from "@playwright/test";

test("popup test", async({})=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();


    await page.goto("https://testautomationpractice.blogspot.com/");


    // page.waitForEvent('popup');
    // await page.locator("#PopUp").click();

    await Promise.all([page.waitForEvent("popup"), page.locator("#PopUp").click()]);
    await Promise.all([page.waitForEvent("popup"), page.locator("#PopUp").click()]);
    const allPopupWindows = context.pages();
    console.log("No. of popup windows :", allPopupWindows.length);
    await page.waitForTimeout(3000);

    for(const pw of allPopupWindows){

        const title:string =await pw.title();
        const url:string =  pw.url();
        console.log(title, " ", url);
        await page.waitForTimeout(5000);

    }
    
    for(let pw of allPopupWindows){
        const title=await pw.title();
        if(title.toLowerCase().includes("playwright")){
            await page.waitForTimeout(2000);
            await pw.locator("a.getStarted_Sjon").click();
            break;
        }
    }
    
})