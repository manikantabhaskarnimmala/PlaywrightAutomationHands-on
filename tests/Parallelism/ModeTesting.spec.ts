/* If we want to run the tests in serial or parallel mode for test level
    test.describe.config({mode:'serial'}); // --This is for serial mode
    test.describe.config({mode:'Parallel'}); // --This is for Parallel mode

*/

import {test, expect} from "@playwright/test";
//test.describe.configure({mode:'serial'}); // --This is for serial mode
//test.describe.configure({mode: 'parallel'}); // --This is for Parallel mode

test('test1', async({page})=>{
    await page.goto("Https://www.google.com");
    await console.log("Test 1");
    await expect(page).toHaveTitle("Google");
    
});

test('test2', async({page})=>{
    await page.goto("Https://www.google.com");
    await console.log("Test 2");
    await expect(page).toHaveTitle("Google");
});

test('test3', async({page})=>{
    await page.goto("Https://www.google.com");
    await console.log("Test 3");
    await expect(page).toHaveTitle("Google");
});

test('test4', async({page})=>{
    await page.goto("Https://www.google.com");
    await console.log("Test 4");
    await expect(page).toHaveTitle("Google");
});

test('test5', async({page})=>{
    await page.goto("Https://www.google.com");
    await console.log("Test 5");
    await expect(page).toHaveTitle("Google");
});
