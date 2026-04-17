import {test, expect,Locator} from "@playwright/test"

test("Single Select DropDown", async({page})=>{


    await page.goto("https://testautomationpractice.blogspot.com/");

    // # Selecting dropdown in ways

    await page.locator('#country').selectOption('India'); //By Visible Text
    await page.locator('#country').selectOption({value:'germany'}); //By Value Attribute
    await page.waitForTimeout(5000);
    await page.locator('#country').selectOption({label:'Japan'}); //By Label (it is also Visible text)
    await page.locator('#country').selectOption({index:4}); //By index value

    // # To get the count of all the option

    const DropDownCount:Locator=page.locator('#country>option');
    console.log("No. of Options :", DropDownCount);
    await expect(DropDownCount).toHaveCount(10);


    // To check the specific option is available or not

    const optionsText:Array<string>=await DropDownCount.allTextContents();
    console.log(optionsText);// This will print all the values with extra spaces, to resolve this issue we need use map() method 

    console.log("\n after triming")
    const newOptionText:Array<string> = ((await DropDownCount.allTextContents()).map(text=> text.trim()));
    console.log(newOptionText);


    //Assertion to check wether a specific element is available or not
    expect(newOptionText).toContain("India");
    await page.waitForTimeout(5000);

    //To print all the available options

    for(const option of optionsText){
        console.log(option);
    }
})