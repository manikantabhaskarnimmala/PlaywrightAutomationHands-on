import {test, expect} from "@playwright/test";
import { trace } from "node:console";

test("Flaky Test", async({page, context})=>{

    

    await page.goto("https://www.demoblaze.com/");

    await page.getByRole('link', {name:"Log in"}).click();
    await page.locator('#loginusername').fill("Playwrightsessions");
    await page.locator('#loginpassword').fill("Playwright");
    await page.getByRole('button', {name:'Log in'}).click();
    await page.waitForTimeout(10000);
    await expect(page.getByText("PRODUCT STORE").nth(0)).toBeVisible(); 
    
    await page.getByRole('link', {name: 'Log out'}).click();


});