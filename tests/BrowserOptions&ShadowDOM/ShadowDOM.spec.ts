/*
to locate the element in Shadow DOM only playwright in built locators and CSS Selector is used.
* xpath cannot traverse through Shadow DOM.
*/


import {test, expect, chromium} from "@playwright/test";

// test ("SHadow DOM", async({})=>{

//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page = await context.newPage();

//     await page.goto("https://books-pwakit.appspot.com/explore?q=automation");

//     await page.locator("input#input").fill("Automation");
//     await page.keyboard.press("Enter");
//     await page.waitForTimeout(3000);

//     const booksFound= await page.locator("h2.title").all();

//     const bookName=await Promise.all(booksFound.map(async(book)=>{
//         const name=await book.innerText();
//         return name;

//     })
//     );

//     console.log("Book Names :", bookName);

//     // for(let books of booksFound){
//     //     const name = await books.innerText();
//     //     console.log(name);
//     // }
//     //assertion
//     expect(booksFound.length).toBe(20);

    
// });

//https://shop.polymer-project.org/

test.only("Shadow DOM 2", async({})=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://shop.polymer-project.org/");

    const shopNowBTN =page.getByRole("link", {name:"Men's Outerwear Shop Now"});
    await shopNowBTN.click();

    await page.waitForTimeout(3000);

    const itemsPrices=await page.locator("span.price").all();

    const Prices=await Promise.all(itemsPrices.map(async (item)=>{
        const value =await item.innerText();
        const cleaned = value.replace(/[^0-9.]/g, "");
        const price = Number(cleaned);
        return price;
    })
    );
    console.log(Prices);

    const minPrice =Math.min(...Prices);// using spread operator

    const minPriceItem=page.locator("span.price").filter({hasText: minPrice.toString()});
    await minPriceItem.hover();
    await minPriceItem.click();


    
    await page.waitForTimeout(3000);
    
});