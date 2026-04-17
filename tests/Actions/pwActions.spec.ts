// Playwright Actions, Input Box, Check Box & Radio Button




import {test, Locator, expect} from "@playwright/test"

//Input Box: It is used to fill the datails.

test("Input Box Assertions", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const namePH:Locator= page.getByPlaceholder("Enter Name");
    await expect(namePH).toBeVisible();
    await expect(namePH).toBeEnabled();

    await namePH.fill("Manikanta");

    await page.waitForTimeout(1000);

    const maxLength:string | null= await namePH.getAttribute("maxlength");

    console.log(`Max length of the namePH attribute: ${maxLength}`);

    expect(maxLength).toBe('15');


    const namePHValue=await namePH.inputValue(); //To capture the provided value we use inputValue() method
    console.log("Input value of the NamePH: ", namePHValue);
    expect(namePHValue).toBe("Manikanta");

    console.log("Input Box Assertion is done");

    const emailPH=page.getByPlaceholder("Enter EMail");
    await emailPH.fill("manikanta@123.com");

    const emailPHvalue:string | null= await emailPH.inputValue();
    console.log("Email PH value: ", emailPHvalue);

    const phonePH=page.getByPlaceholder("Enter Phone");
    await phonePH.fill("1231231230");

    const phonePHvalue = await phonePH.inputValue();
    console.log("PhonePH value: ", phonePHvalue);

    await page.waitForTimeout(10000);
})


//Checkboxes and Radio Buttons

test("Radio Button Actions",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const maleRadio:Locator=page.locator('#male'); //Male Radio Button

    await expect(maleRadio).toBeVisible();
    await expect(maleRadio).toBeEnabled();

    expect(await maleRadio.isChecked()).toBe(false);

    await maleRadio.check();            //Check the radio buttion
    expect( await maleRadio.isChecked()).toBe(true);

    const femaleRadio:Locator=page.locator('#female');  //Female Radio Button

    await expect(femaleRadio).toBeVisible();
    await expect(femaleRadio).toBeEnabled();

    await femaleRadio.check();
    expect( await femaleRadio.isChecked()).toBe(true);

    await maleRadio.check();

    
    await page.waitForTimeout(2000);
})



test.only("Check Option Actions", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");


    //Select specific checkbox using getLabel and assert

    /*
    const sundayCheckBox:Locator=page.getByLabel('Sunday');
    await sundayCheckBox.check();
    await expect(sundayCheckBox).toBeChecked();

    await sundayCheckBox.uncheck();

    const mondayCheckBox:Locator=page.getByLabel('Monday');
    await mondayCheckBox.check();
    await expect(mondayCheckBox).toBeChecked();

    await mondayCheckBox.uncheck();
    */

    //capture all the checkBoxes and assert the no.of checkboxes available

    const days:string[]=['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const checkBoxes:Locator[]=days.map(index =>(page.getByLabel(index)));

    expect(checkBoxes.length).toBe(7);

    //for selecting all the check boxes 
    for (const checkBox of checkBoxes){
        await checkBox.check();
        await expect(checkBox).toBeChecked();   
    }

    await page.waitForTimeout(2000);

    /*
    // for unchecking the checkBox using slice method
    for (const checkBox of checkBoxes.slice(-1)){
        await checkBox.uncheck();
        await expect(checkBox).not.toBeChecked();
    }
    await page.waitForTimeout(2000);

    // for unchecking on 1st checkBox

    for(const checkBox of checkBoxes.slice(0,1)){
        await checkBox.uncheck();
        await expect(checkBox).not.toBeChecked();
    }
    await page.waitForTimeout(3000);

    // Toggle checkBoxes: if checked, uncheck it; if unchecked then check it. Assert the state 

    for(const checkBox of checkBoxes){
        if(await checkBox.isChecked()){
            await checkBox.uncheck();
            await expect(checkBox).not.toBeChecked();
        }else{
            await checkBox.check();
            await expect(checkBox).toBeChecked();
        }
    }

    await page.waitForTimeout(2000);
    
    //Uncheck all the checkboxes
    for(const checkBox of checkBoxes){
        await checkBox.uncheck();
        await expect(checkBox).not.toBeChecked();
    }

    await page.waitForTimeout(2000);

    // Randomly select checkBoxes - select checkboxes by index(1,3,6) and assert
    const indexes:number[]=[1,3,6];
    for(const i of indexes){
        await checkBoxes[i].check();
        await expect(checkBoxes[i]).toBeChecked();
    }
    await page.waitForTimeout(2000);

    */

    //Uncheck all the checkboxes
    for(const checkBox of checkBoxes){
        await checkBox.uncheck();
        await expect(checkBox).not.toBeChecked();
    }
    await page.waitForTimeout(2000);

    //randomly select a checkBox based on the label
    const weekName="Friday";
    for(const label of days){
        if(label.toLowerCase()===weekName.toLowerCase()){
            const checkbox =page.getByLabel(label);
            checkbox.check();
            await expect(checkbox).toBeChecked();
        }
    }

    await page.waitForTimeout(2000);



})