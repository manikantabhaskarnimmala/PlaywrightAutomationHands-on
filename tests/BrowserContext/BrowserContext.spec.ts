import{test,expect, Page, chromium, firefox, Browser} from "@playwright/test";

test("Browser Context", async({browser, context, page})=>{

// const browser = await chromium.launch(); 
//const context =await browser.newContext();
//const page =await context.newPage();
await page.goto("https://testautomationpractice.blogspot.com/");

})