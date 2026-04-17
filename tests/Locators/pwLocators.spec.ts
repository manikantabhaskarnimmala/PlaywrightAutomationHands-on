// locators: Used to identify the web elements on the page.
/* DOM- Document Object Model and it is an API interface provided by browser only at runtime.


*/

import {test , expect, Locator} from "@playwright/test";

test("Locators in Playwright", async({page})=>{
    await page.goto("https://demo.nopcommerce.com/");

    //1. page.getByAltText()- identifies images (and similar images) based on the alt attribute. 
    // This locator is used when your element support alt text such as img and area elements.

    const imgLogo:Locator=page.getByAltText("nopCommerce demo store");
    await imgLogo.click();

    await expect(imgLogo).toBeVisible();

   

    //2. page.getByText() - FInd an element by the text it contains. You can match by a substring , exact string.
    // Locate by visible text 
    // Use this locator for non interactive elements like div, span, p etc.
    // for interactive elements like button, a, input, ect use role locators.

    //const text:Locator=page.getByText("Welcome to our store"); //full string
    //await expect(text).toBeVisible();

    //await expect(page.getByText("Welcome to")).toBeVisible(); //sub string/partial string
    
    await expect(page.getByText(/welcome\s+to\s+our\s+store/i)).toBeVisible();


    //3.getByRole() - To locate the element by implicit and explicit accessibility attributes.
    // Locating by role
    // Role locators include buttons, checkboxes, headings, links, lists, tables and many more and follows W3C specifications for ARIA role (Accessible Role Internet Application)

    await page.getByRole("link",{name:'register'}).click();

    let registerText=page.getByRole("heading",{name:'Register'});
    await expect(registerText).toBeVisible();
    

    //4. getByLabel() - to locate form control by label's text and used for dorm fields with visible label's
    await page.getByLabel('First name:').fill("manikant");
    await page.getByLabel('Last name:').fill("Manikanta");
    await page.getByLabel('Email:').fill("abc123@gmail.com");

    await page.waitForTimeout(5000);

    //5. getByPlaceholder() - to find the element with given placeholder text. Best for iputs without a label but haviung a placeholder

    

    await page.getByPlaceholder("Search store").fill("Iphone 15");

    await page.waitForTimeout(2000);


    await page.goto("file://c:/Users/pavan/OneDrive/Desttop/playwrightlocators.html");





})
