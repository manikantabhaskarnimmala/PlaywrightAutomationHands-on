import {test, expect} from "@playwright/test";
import { trace } from "node:console";

test("Tracing", async({page, context})=>{

    await context.tracing.start({screenshots: true, snapshots:true});

    await page.goto("https://www.demoblaze.com/");

    await page.getByRole('link', {name:"Log in"}).click();
    await page.locator('#loginusername').fill("Playwrightsessions");
    await page.locator('#loginpassword').fill("Playwright");
    await page.getByRole('button', {name:'Log in'}).click();
    await expect(page.getByText("PRODUCT STORE").nth(0)).toBeVisible();    

    await page.waitForTimeout(3000);

    await context.tracing.stop({path: 'trace.zip'});


});