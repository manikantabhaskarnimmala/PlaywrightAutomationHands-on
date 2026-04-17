import {test, expect, Locator} from "@playwright/test";

test("Compare Methods", async({page})=>{

    const URL:string="https://demowebshop.tricentis.com/";

    await page.goto(URL);

    const products:Locator=page.locator("h2.product-title a");

    const productsCount=await products.count();

    //To Retrive all the elements using innerText() vs textContent();

    for(let i=0; i<productsCount;i++){
        const text:string=await products.nth(i).innerText(); //return always the visible text and returns a string always
        console.log(text);

        const textContents:string | null  = await products.nth(i).textContent(); //returns always
        //const texts:string[]=((await products.allTextContents()).map(text=>text.trim()));
        console.log(textContents);
    }
    

    // allInnerText() vs allTextCOntent()

    const allinnertext:string[]=await products.allInnerTexts();
    console.log(allinnertext);

    console.log("*****allTextContent()")
    const alltext:any[]=await products.allTextContents();
    console.log(alltext);


    // all()

    const productLocators:Locator[]=await products.all();
    console.log(productLocators) //This will print all the locators of the products

    console.log("To print all the element's text")


    //using for...of loop
    for(let proloc of productLocators){
        console.log(proloc.innerText());
    }

    //using for...in loop
    for(let i in productLocators){
        console.log(await productLocators[i].innerText());
    }
 

    
})