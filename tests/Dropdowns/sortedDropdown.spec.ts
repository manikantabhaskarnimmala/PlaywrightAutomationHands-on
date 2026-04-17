import {test, expect, Locator} from "@playwright/test"

test("Sorted DropDown", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator('#animals').selectOption([{label:'Cheetah'},{label:'Dog'}, {label:'Lion'}]);

    await page.waitForTimeout(5000);

    
    const selectedLabels = await page.locator('#animals option:checked').allTextContents();
    console.log(selectedLabels); // ['Cheetah', 'Dog', 'Lion']


    const sortedDDoptions:Locator=page.locator('#animals>option');

    const options:string []= ((await sortedDDoptions.allTextContents()).map(text=>text.trim()));

    console.log("No. of options: ", options.length);
    expect(options.length).toBe(10);

    


    //We need to check whether the dorpdown is sorted or not
    const originalDropdown:string[]=[...options];
    console.log("Options of the original Dropdown :", originalDropdown);
    const sortedDropdown:string[]=[...options].sort();
    console.log("Options of the sorted Dropdown :", sortedDDoptions);



    //checking by assertion

    expect(originalDropdown).toEqual(sortedDropdown);

})
