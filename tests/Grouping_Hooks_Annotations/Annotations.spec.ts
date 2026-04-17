/*
Annotations are used to control the test

Annonations
only(), skip(), skip(....), fixme(), slow(), fail()
*/


import {test, Page, expect} from "@playwright/test";
let page:Page;

test('test1', async({browser})=>{
    page=await browser.newPage();
    await page.goto("Https://www.google.com");
    await expect(page).toHaveTitle("Google");
});

test.skip('test2', async({browser})=>{
    page=await browser.newPage();
    await page.goto("Https://www.google.com");
    await expect(page).toHaveTitle("Google");
});
test('test3', async({browser, browserName})=>{
    test.skip(browserName==="firefox", "Skips this test if firefox is the browser");
    page=await browser.newPage();
    await page.goto("Https://www.google.com");
    await expect(page).toHaveTitle("Google");
});
test.fail('test4', async({browser})=>{
    page=await browser.newPage();
    await page.goto("Https://www.google.com");
    await expect(page).toHaveTitle("Google");
});
test.fixme('test5', async({browser})=>{
    page=await browser.newPage();
    await page.goto("Https://www.google.com");
    await expect(page).toHaveTitle("Google");
});

test('test6', async({browser})=>{
    test.slow();
    page=await browser.newPage();
    await page.goto("Https://www.google.com");
    await expect(page).toHaveTitle("Google");
});

