import {test, expect, Locator}from "@playwright/test";

test("examples", async({page})=>{

    await page.goto("https://www.redbus.in/");
    await page.waitForTimeout(2000);

    page.locator('ul > li>a[class="linkButton"]').filter({hasText:/singapore/i});

    await page.waitForTimeout(5000);


})