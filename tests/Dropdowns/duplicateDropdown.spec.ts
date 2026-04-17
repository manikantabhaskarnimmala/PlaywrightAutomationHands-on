import {test, expect, Locator} from "@playwright/test";

test('Duplicated Dropdown', async({page})=>{


    await page.goto("https://testautomationpractice.blogspot.com/");

   const dropDownOptions:Locator=page.locator('#colors>option');
    //const dropDownOptions:Locator=page.locator('#animals>option');
    const optionsText:Array<string>=((await dropDownOptions.allTextContents()).map(text=>text.trim()));

    console.log("No. of the Dropdown :",optionsText.length);
    console.log("Options of the Dropdown :",optionsText);

    const duplicatedArray:string[]=[];      // Duplicates allowed
    const withoutDuplicates =new Set<string>(); //Duplicates not allowed


    for(const text of optionsText){
        if(withoutDuplicates.has(text)){
            duplicatedArray.push(text);
        }else{
            withoutDuplicates.add(text);
        }
    }
    console.log("Duplicated dropdown : ", duplicatedArray)
    await page.waitForTimeout(2000);

    console.log("withoutDupliates :", withoutDuplicates);

    if(duplicatedArray.length>0){
        console.log("Dorpdown is having duplicates");
    }else{
        console.log("dorpdoen is not having duplicates");
    }

    //assertion
    expect(duplicatedArray.length).toBe(0);


})