import {test, expect, Locator, Page} from "@playwright/test";

async function pickDate(expYear:string, expMonth:string, expDate:string, page:Page, isfuturedate:boolean){
    while(true){
        const year :string=await page.locator(".ui-datepicker-year").innerText();
        const month: string=await page.locator(".ui-datepicker-month").innerText();

        //Condition
        if(month === expMonth && year === expYear ){
            break;
        }

        if(isfuturedate){
        await page.locator(".ui-datepicker-next").click();
        }
        else{
            await page.locator(".ui-datepicker-prev").click();  //If date is past select the date past and boolean value is false
        }
    

    }
    const allDates=await page.locator(".ui-datepicker-calendar td").all();
    for(let dt of allDates){
        const dateText=await dt.innerText();
        if(dateText===expDate){
            await dt.click();
            break;
        }
    } 
}

test("J Query Date Picker", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const datePicker1:Locator = page.locator("input#datepicker");

    await datePicker1.click();

    // const expYear:string="2030";
    // const expMonth:string="September";
    // const expDate:string="25";
    
    pickDate("2026", "September", "25", page, true);
    const expectedDate:string="09/25/2026"; //mm/dd/yyyy

    
    await expect(datePicker1).toHaveValue(expectedDate);
    

    await page.waitForTimeout(5000);
})