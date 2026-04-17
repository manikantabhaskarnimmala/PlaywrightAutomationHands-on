import {test, expect} from "@playwright/test";
import { time } from "node:console";

test("Capturing the screenshots", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    const timestamp =Date.now(); //gives the current time with seconds
    console.log(timestamp);
    //to capture the screenshots
    await page.screenshot({path:'Screenshots/Homepage'+timestamp+'.png'});


    //fullpage screenshot
    await page.screenshot({path:'Screenshots/fullscreen'+timestamp+".png", fullPage:true}); //we nned add fullpage:true
    

    //Capturing the specific area
    const image =page.getByAltText("Tricentis Demo Web Shop");
    await image.screenshot({path:'Screenshots/logo'+timestamp+".png"});
    await page.waitForTimeout(2000);
});


test.only("Screenshot from COnfig file", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    const logo=page.getByAltText("Tricentis Demo Web Shop2");
    await expect(logo).toBeVisible();

    //For this setting screenshot will be captured only when test got failed. 
    //and for the 2nd run, 1st screesnhot will be overridden by the 2nd one.

});