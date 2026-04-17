import{test, expect, Locator} from "@playwright/test";
import { match } from "node:assert";

test("Pagination Tables", async({page})=>{

    await page.goto("https://datatables.net/");

    await page.locator("//ul//a[normalize-space()='Examples']").click();

    await page.locator("//ul//a[normalize-space()='Basic initialisation']").click();

    await page.locator(".toc-group ul li a").nth(0).click();
    await page.waitForTimeout(3000);

    ////*[normalize-space()='›']
    let hasMorePages:Boolean=true;

    while(hasMorePages){

        const rows =await (page.locator("table#example tbody").all());

        for(let row of rows){
            console.log(await (row.innerText()));
        }
        await page.waitForTimeout(3000);

        const nextButton:Locator= page.locator("//*[normalize-space()='›']");
        const isDiasabled= await nextButton.getAttribute("class");

        if((isDiasabled)?.toLocaleLowerCase().includes("disabled")){
        hasMorePages=false;
        }else
        {   await expect(nextButton).toBeEnabled();
            await nextButton.click();
        }

    }
})

test("Verify the no. of rows", async({page})=>{
    await page.goto("https://datatables.net/", {waitUntil:"domcontentloaded"});

    await page.locator("//ul//a[normalize-space()='Examples']").click();

    await page.locator("//ul//a[normalize-space()='Basic initialisation']").click();

    await page.locator(".toc-group ul li a").nth(0).click();
    await page.waitForTimeout(3000);

    //Dropdown
    const dropDown:Locator=page.locator("select[aria-controls='example']");
    await dropDown.selectOption("25");
    await dropDown.selectOption({label:"100"});

    //Approach1
    const rows:Locator []=await page.locator("table#example tbody tr").all();
    expect(rows.length).toBe(57);

    //Approach2
    const row2:Locator= page.locator("table#example tbody tr");
    expect(row2).toHaveCount(57);


    for(let row of rows){
        console.log(await row.innerText());
    }
})

test("Search for a specific elment in a table in search box",async({page})=>{
        await page.goto("https://datatables.net/", {waitUntil:"domcontentloaded"});

    await page.locator("//ul//a[normalize-space()='Examples']").click();

    await page.locator("//ul//a[normalize-space()='Basic initialisation']").click();

    await page.locator(".toc-group ul li a").nth(0).click();
    await page.waitForTimeout(3000);


    const searchBox:Locator=page.locator('input.dt-input');
    await searchBox.fill('London');
    await page.waitForTimeout(3000);

    //Dropdown
    const dropDown:Locator=page.locator("select[aria-controls='example']");
    await dropDown.selectOption({label:"100"});
    await page.waitForTimeout(3000);

    const rows:Locator[]=await page.locator("table#example tbody tr").all();

    if((rows.length)>0){

        let matchFound = false;
        for(let row of rows){
            const text=await row.innerText();
            if(text.includes("London")){

                matchFound=true;
                console.log ("Match found");
                break;
            }
        }
        //assertion
        expect(matchFound).toBe(true);
        expect(matchFound).toBeTruthy;
    }else{
        console.log("No Rows found with the search text")
    }

})

//retrive the data from the rows
test.only("retrive the data from the rows",async({page})=>{
    await page.goto("https://datatables.net/", {waitUntil:"domcontentloaded"});

    await page.locator("//ul//a[normalize-space()='Examples']").click();

    await page.locator("//ul//a[normalize-space()='Basic initialisation']").click();

    await page.locator(".toc-group ul li a").nth(0).click();
    await page.waitForTimeout(3000);


    const searchBox:Locator=page.locator('input.dt-input');
    await searchBox.fill('London');
    await page.waitForTimeout(3000);

    //Dropdown
    const dropDown:Locator=page.locator("select[aria-controls='example']");
    await dropDown.selectOption({label:"100"});
    await page.waitForTimeout(3000);

    const rows= page.locator("table#example tbody tr");

    const data:string[]=await rows.locator("td").allInnerTexts();
    console.log(data.length);
    // for(let text of data){
    //     console.log(await text.innerText());
    // }

    console.log(data);

})