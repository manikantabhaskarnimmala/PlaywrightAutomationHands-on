// Multi Select Dropdown : We can select multiple options

import{test, expect, Locator} from "@playwright/test"

test("Multi Select Dropdown", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Locate the Multi Select Dropdown

    const multipleSelect:Locator= page.locator('#colors');

    // selectOption we can select the options

    // await multipleSelect.selectOption(['Green','Red','Green']); //By Visible Text
    //await multipleSelect.selectOption([{value:'red'}, {value:'green'}]); //By Value Attribute
    //await multipleSelect.selectOption([{label:'White'}, {label:'Blue'}]); //By Label (it is also Visible text)
    await multipleSelect.selectOption([{index:3},{index:0}]); //By index value
    await page.waitForTimeout(5000);

    //Check the number of option

    const DropDownCount:Locator=page.locator('#colors>option');
    await expect(DropDownCount).toHaveCount(7);

    await page.waitForTimeout(2500);

    //Check an specific option is presnt or not

    const optionsText:Array<string>= ((await DropDownCount.allTextContents()).map(text=>text.trim()));
    console.log(optionsText);
    expect(optionsText).toContain('White');

    //To print all the options by (for...of) loop

    for(const text of optionsText){
        console.log(text);
    }

    

})