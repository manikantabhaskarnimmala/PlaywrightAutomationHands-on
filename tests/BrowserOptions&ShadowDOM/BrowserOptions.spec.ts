

import {test, expect, chromium} from "@playwright/test";
test("Browser Context Options", async ()=>{

    const browser = await chromium.launch({headless:false}); // executes in headed mode
    //const browser = await chromium.launch({headless:true}); //executes in headless mode


    // Diff Browser Options
    const context = await browser.newContext(
        {
            viewport:{width:1500, height:1000},
            // To change the default language of the browser to english
            locale:'en-us', //sets the language to english
            //proxy:{server: ""}

        }
    );

    context.addCookies([{name:"mycookie",value:"123456", url:"https://parabank.parasoft.com/parabank/index.htm"}])



    const page = await context.newPage();

    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    await page.waitForTimeout(5000);


    //To get all the cookies
    const allcookies = await context.cookies();
    console.log(allcookies);

    const mycookie =allcookies.find((i)=> i.name==="mycookie");
    console.log("Printing my cookie details : ", mycookie);
    //assertion on the cookie
    expect(mycookie?.value).toBe("123456");
    expect(mycookie).toBeDefined();

    //To get no. of cookies
    console.log(allcookies.length);

    //to clear all the cookies
    await context.clearCookies();

    await context.clearCookies();
    

    expect(context.cookies.length).toBe(0);
});