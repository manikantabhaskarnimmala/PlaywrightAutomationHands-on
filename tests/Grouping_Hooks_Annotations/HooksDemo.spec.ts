import {test, Page, expect} from '@playwright/test';
let page:Page;// page is global and no need to pass page fixture

test.beforeAll("Launch URL", async({browser})=>{
    const context=await browser.newContext();
    page=await context.newPage();
    await page.goto("https://www.demoblaze.com/");
});

test.afterAll("close", async()=>{
 await page.close();
});

test.beforeEach("Login", async()=>{

    await page.getByRole('link', {name:"Log in"}).click();
    await page.locator('#loginusername').fill("Playwrightsessions");
    await page.locator("#loginpassword").fill("Playwright");

    await page.getByRole('button', {name:'Log in'}).click();

});


test.afterEach("Logout", async()=>{

    await page.waitForTimeout(3000);
    await page.getByRole("link", {name:"Log out"}).click();

});


test("No. of products and display the names", async()=>{
    const productNames = page.locator("#tbodyid h4.card-title a.hrefch");
    const count =await productNames.count();
    
    console.log("No. of Items:", count);
    await expect(productNames).toHaveCount(9);

    const names = await productNames.allInnerTexts();
    names.forEach(name => console.log(name));
});

test.skip("Samsung galaxy s6", async()=>{
    await page.locator('text="Samsung galaxy s6"').click();

    //Need to click on the add to cart then pop up will be appear 
    // so before clicking the add to cart need to call the method page.on
    
    page.on('dialog', async(dialog)=>{
        await dialog.accept();
    })

    await page.getByText("Add to cart").click();
})