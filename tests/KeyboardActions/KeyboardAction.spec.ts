/*

We can perform the actions like 
    - Inserting the text
    - Down ( Click + Hold )
    - Press (Clicking action)
    - Up (Releasing the key) after Down method
*/


import {test, expect, chromium} from "@playwright/test";

test("Keyboard Actions", async({})=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();


    await page.goto("https://testautomationpractice.blogspot.com/");

    const input1 = page.locator("input#input1");
    await input1.focus();

    // Inserting the text
    await page.keyboard.insertText("Hello World");

    // Selecting the text
    // await page.keyboard.down('Control'); //click and hold Ctrl
    // await page.keyboard.press("A"); //clicks A
    // await page.keyboard.up("Control"); //releasing the control button

    await page.keyboard.press("Control+A");


    //Copying the Text
    // await page.keyboard.down("Control");
    // await page.keyboard.press("C");
    // await page.keyboard.up("Control");
    await page.keyboard.press("Control+C");

    //Pressing the TAB key
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");

    //Pasting the value
    // await page.keyboard.down("Control");
    // await page.keyboard.press("V");
    // await page.keyboard.up("Control");
    await page.keyboard.press("Control+V");

    //Pressing the TAB key
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");

    //Pasting the value
    // await page.keyboard.down("Control");
    // await page.keyboard.press("V");
    // await page.keyboard.up("Control");
    await page.keyboard.press("Control+V");

    //Pressing the TAB key
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");

     //Pasting the value
    // await page.keyboard.down("Control");
    // await page.keyboard.press("V");
    // await page.keyboard.up("Control");

    await page.keyboard.press("Control+V");




    await page.waitForTimeout(3000);
});