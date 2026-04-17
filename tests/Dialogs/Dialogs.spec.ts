//Handling alerts in playwright
/*
alert(), confirm(), prompt() are the different types of alerts.

By default dialos will be auto-dismissed by Playwright.
However we can register a event handler before the action is executed i.e. we can accept() or dismiss() it.
*/

import{test, expect, Locator} from "@playwright/test";

test("simple alerts", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    //register an event handler before event
    page.on("dialog", async(dialog)=>{
        console.log("Type of alert: ", dialog.type()); //Returns type of alert
        expect(dialog.type()).toContain('alert'); //assertion

        console.log("Dialog text", dialog.message()); //returns type of message it holds
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept();
    })

    await page.locator("div.widget-content button#alertBtn").click();

    await page.waitForTimeout(2000);

})


test("confirmation dialog", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    //Register the event handler before the event

    page.on("dialog", async(dialog)=>{

        console.log("Type of alert: ", dialog.type()); //Returns type of alert
        expect(dialog.type()).toContain('confirm'); //assertion
        console.log("Dialog text", dialog.message()); //returns type of message it holds
        expect(dialog.message()).toContain("Press a button!");
        await dialog.accept();
        
    })

    await page.locator("div.widget-content button#confirmBtn").click();

    const message:string=await page.locator("p#demo").innerText();
    console.log("Accepted the message: ", message);
    expect(page.locator("p#demo")).toHaveText("You pressed OK!")
    await page.waitForTimeout(3000);

})

test.only("prompt dialog", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    //Register the event handler before the event

    page.on("dialog", async(dialog)=>{

        console.log("Type of alert: ", dialog.type()); //Returns type of alert
        expect(dialog.type()).toContain('prompt'); //assertion
        console.log("Dialog text", dialog.message()); //returns type of message it holds
        expect(dialog.message()).toContain("Please enter your name:"); //assertion the prompt 
        expect(dialog.defaultValue()).toContain("Harry Potter"); //assertion the prompt value
        await dialog.accept("Manikanta"); //passing the value while accepting the dialogs
        
    })

    await page.locator("div #promptBtn").click();  //clicking the prompt button

    const message:string=await page.locator("p#demo").innerText();
    console.log("Accepted the message: ", message);
    expect(page.locator("p#demo")).toHaveText("Hello Manikanta! How are you today?")
    await page.waitForTimeout(3000);

})
