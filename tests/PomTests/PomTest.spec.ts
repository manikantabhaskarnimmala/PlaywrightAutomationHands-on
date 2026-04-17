import { test, expect } from "@playwright/test";

//importing classes
import { LoginPage } from "../../Pages/loginPage";
import { Homepage } from "../../Pages/Homepage";
import { CartPage } from "../../Pages/Cartpage";

test("User Logs in and adds a product to cart", async ({ page }) => {

    const timestamp = Date.now(); //gives the current time with seconds
    console.log(timestamp);
    await page.goto("https://www.demoblaze.com/index.html");

    //Login Page
    const lp = new LoginPage(page);
    await lp.clickLoginLink();
    await lp.enterUsername("Playwrightsessions");
    await lp.enterPassword("Playwright");
    await lp.clickLoginButton();

    //assertion
    await expect(page.getByText('Welcome')).toBeVisible();

    //Home Page
    const hp = new Homepage(page);
    await hp.addProductToCart("Samsung galaxy s6");
    await hp.clickCartlink();

    //assertion that page to have title
    await expect(page).toHaveURL(/cart.html/);

    

    //CartPage
    const cp = new CartPage(page);
    const isProductExist = await cp.verifyProducts("Samsung galaxy s6");

    //assertion
    expect(isProductExist).toBeTruthy();
    
    
    await cp.clickDeleteLink();
    await cp.clickLogoutLink();
});
