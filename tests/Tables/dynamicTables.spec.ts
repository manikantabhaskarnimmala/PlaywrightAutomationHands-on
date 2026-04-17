import {test, expect, Locator}from "@playwright/test";

test("Dynamic dropdown", async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'domcontentloaded' });
    //await page.goto("https://practice.expandtesting.com/dynamic-table", {waitUntil:'domcontentloaded'});
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('load');
    await page.waitForLoadState('networkidle');  
    
    const table:Locator=page.locator('table#taskTable tbody');
    
    //Assertion
    await expect(table).toBeVisible();
    
    //No. of Rows
    const tableRows:Locator[]=await table.locator('tr').all();
    console.log("No. of rows : ", tableRows.length);
    expect(tableRows).toHaveLength(4);

    let cpuLoad='';
    //To get the specific value from the table
    for(let row of tableRows){
        const name=await row.locator("td").nth(0).innerText();
        
         if(name==="Chrome"){
            cpuLoad=await row.locator('td:hasText:"%"').innerText(); //CSS built in method
            //cpuLoad=await row.locator('td',{hasText:'%'}).innerText(); //Playwright built-in
            console.log(cpuLoad);
        }
    }

    //assertion
    const displayContent:string=await page.locator('strong.chrome-cpu').innerText();
    if(displayContent.includes(cpuLoad)){
        console.log("Both the values are same");
    }else{
        console.log("Both the values are not same");
    }

    expect(displayContent).toContain(cpuLoad);
    









})