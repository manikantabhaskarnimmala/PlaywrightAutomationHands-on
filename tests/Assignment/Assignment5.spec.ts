import {test, expect, Locator, chromium } from "@playwright/test";

test("Assigenmnt 5", async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();


    await page.goto("https://www.saucedemo.com/");    
    
    const usernameField =  page.getByRole("textbox", {name:"username"});
    await usernameField.fill("standard_user");    

    const passwordField =  page.getByRole("textbox", {name:"password"});
    await passwordField.fill("secret_sauce");    

    const LoginBtn = page.getByRole("button", {name:"login"});
    await LoginBtn.click();

    //Verification of "Products" text on the page
    const text = page.getByText("Products");
    await expect(text).toBeVisible();

    //Items in the page
    const items =page.getByTestId("inventory-item-name");

    //by using the filter method and having the text "Sauce Labs Backpack"
    const reqItem =items.filter({hasText:"Sauce Labs Backpack"});
    await reqItem.click();
    
    await page.waitForTimeout(2000);
    
    const addtocartBtn =page.getByRole('button', {name:"Add to cart", exact:true});
    await addtocartBtn.click();

    //Back to products
    const backtoproductBtn =page.getByTestId('back-to-products');
    await backtoproductBtn.click();

    //assertion on the cart with 1 item
    await expect(page.getByText('1', {exact: true})).toBeVisible();

    //clicking on cart 
    const cart = page.getByTestId('shopping-cart-link');
    await expect(cart).toBeVisible();
    await expect(cart).toBeEnabled();
    await cart.click();

    //Checking the repective item in available in the cart 
    const itemText=page.getByTestId("inventory-item-name");
    await expect(itemText).toHaveText("Sauce Labs Backpack");

    //removing the item from cart
    const removeBtn=page.getByRole('button', {name:'Remove', exact:true })
    await expect(removeBtn).toBeEnabled();
    await expect(removeBtn).toBeVisible();
    await removeBtn.click();

    //Clicking the menu button
    const menuBtn =page.getByRole('button', {name:'Open Menu', exact:true});
    await expect(menuBtn).toBeEnabled();
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    //click on logout button
    const logoutBtn =page.getByRole('link', {name:'Logout', exact:true});
    await expect(logoutBtn).toBeEnabled();
    await expect(logoutBtn).toBeVisible();
    await logoutBtn.click();

    await page.waitForTimeout(2000);




    

    

    

})