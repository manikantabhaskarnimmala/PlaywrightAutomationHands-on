import {test, expect, chromium} from "@playwright/test";

test("switch Tabs", async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    // context.waitForEvent("page"); //catches the event
    // page.locator("button:has-text('New Tab')").click(); // this is event we need to catch this before it get's trigger
    /*
    Here both the event and catching the event need to be execute simultaneously. 
    For that we need to use a call called promise.all()
    here we need to pass the 2 statements as array of parameters  
    the promise.all() class need to be store as childpage
    */

    const [childPage] =await Promise.all([context.waitForEvent("page"),page.locator("button:has-text('New Tab')").click()]);

    //APproach 1: to get the no. of pages

    const pages = context.pages();
    console.log("No. of pages: "+ pages.length);

    //to get the pages title
    console.log("Title of 1st page "+ await pages[0].title());
    console.log("Title of 2nd page: "+ await pages[1].title());

    await page.waitForTimeout(3000);
    //Approach 2: 
    console.log("Title of 1st page "+ await page.title());
    console.log("Title of 2nd page: "+ await childPage.title());





})