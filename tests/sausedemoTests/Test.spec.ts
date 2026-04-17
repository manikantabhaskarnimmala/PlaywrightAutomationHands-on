import {test, expect} from "@playwright/test";

import fs from "fs";


import { SauseDemoLogin } from "../../SauseDemoPages/SauseDemoLogin";
import { Products } from "../../SauseDemoPages/Products";
import {Cart} from "../../SauseDemoPages/Cart"

// Step 1: Define the file path
const jsonPath = 'test-data/testdata.json';
// Step 2: Read the file content as a string
const rawJsonData: string= fs.readFileSync(jsonPath, 'utf-8');
// Step 3: Convert JSON string into JavaScript object
const loginTestData= JSON.parse(rawJsonData);


test("User Story", async({page})=>{
    

    await page.goto("https://www.saucedemo.com/");


    const sdl=new SauseDemoLogin(page);
    await sdl.enterUsername(loginTestData.username);
    await sdl.enterPassword(loginTestData.password);

})