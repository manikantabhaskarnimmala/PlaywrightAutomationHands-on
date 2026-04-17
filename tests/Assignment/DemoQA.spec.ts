import{test, expect, chromium} from "@playwright/test";

test("DemoQA tets", async({})=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    
    //launching the URL
    await page.goto("https://demoqa.com");    

    //clicking the windows dropdow
    await page.getByText("Widgets").click();

    //click on Select Menu
    await page.getByText("Select Menu").click();

    //fill Select value place holder
    const selectValue=page.locator("input#react-select-2-input");
    
    //using keyboard functions passing the text
    await selectValue.focus();
    await page.keyboard.insertText('Group 1');

    const valueDropDown = await page.locator("div.css-1s9izoc").all();

    //selecting the value option in the dropdown
    for(let drop of valueDropDown){
        const value = await drop.innerText();
        if(value.toLowerCase().includes("option 1")){
            console.log("Selected Value : ", value);
            await drop.click();
            break;
        }
    }

    //assertion on the selected value
    await expect(page.locator('div[class$="singleValue"]')).toHaveText("Group 1, option 1");

    //fill Select One placeholder
    const selectOne=page.locator('#react-select-3-input');

    //using keyboard functions passing the text
    await selectOne.focus();
    await page.keyboard.insertText("M");
    

    //locating one dropDown
    const oneDropDown =await page.locator('div[id*=react-select-3-option]').all();
    

    //selecting the Mr. from the dropdown
    for(let drop of oneDropDown){
        const value =await drop.innerText();
        if((value === "Mr.")){
            console.log("Selected Value is :",value)
            await drop.click();
            break;
        }

    }

    //locating the select dropdown
    const oldStyle = page.locator("#oldSelectMenu");
    await oldStyle.click();
    await oldStyle.selectOption("White");

    await page.waitForTimeout(2000); 


        

});