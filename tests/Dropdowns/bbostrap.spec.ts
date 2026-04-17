import {test, expect, Locator} from "@playwright/test";

test("Bootstrap Dropdown", async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    const username:Locator =page.getByPlaceholder('Username');
    await username.fill("Admin");

    const password:Locator = page.getByPlaceholder('Password');
    await password.fill("admin123");

    const loginBtn: Locator = page.getByRole("button",{name:' Login ', exact:true});
    expect(loginBtn).toBeVisible();
    expect(loginBtn).toBeEnabled();
    
    await loginBtn.click();

    await page.waitForTimeout(2000);

    // Clicking the PIM option element
    await page.locator('.oxd-main-menu-item>span').filter({hasText:'PIM'}).click();
    
    
    // JobTitle dropdown 
    await page.locator('form i').nth(2).click();
    await page.waitForTimeout(2000);

    const options:Locator=page.locator("div[role='listbox'] span");

    const optionsText:any []=  (await options.allTextContents()).map(text=>text.trim());

    console.log("No. of options :", options.count);

    for(const text of optionsText){
        console.log(text);
    }
    for(let i=0; i<optionsText.length;i++)
    {
        if(optionsText[i]==='Account Assistant'){
            await options.nth(i).click();
        }
    }

    


    //await page.locator("//*[normalize-space()='Employee Id']/..//following-sibling::div/input").fill("123");
    
    await page.getByLabel('Employee Id').fill('12345');
    await page.waitForTimeout(5000);

})