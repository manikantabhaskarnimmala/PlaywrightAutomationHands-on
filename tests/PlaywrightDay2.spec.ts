import { chromium, test } from "@playwright/test";

test('Locator - Filtering', async()=>{

    const browser =await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.locator('[name="username"]').fill("Admin");
    await page.locator('[type="password"]').fill("admin123");
    await page.locator('[type="submit"]').click();

    //Filter by text
    //await page.getByRole('listitem').filter({hasText:'Leave'}).click();
    
    //Filtering with nth()
    //await page.getByRole('listitem').nth(2).click();

    //await page.waitForTimeout(10000);

    //Filter By Child/descendant
    await page.getByRole('listitem').filter({has:page.getByRole('link',{name:'Leave'})}).click();

})