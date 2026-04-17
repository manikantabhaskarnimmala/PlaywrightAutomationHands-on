import {test, expect, chromium} from "@playwright/test";

// test('infinite scrolling', async({})=>{

//     test.slow(); // this will set autowait for a single test and will triple the default timeout setting (30sec to 90sec)
//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page = await context.newPage();

//     await page.goto("https://www.booksbykilo.in/");

//     const newBooksElement = page.locator('ul li').filter({hasText:"New Books"});
//     await newBooksElement.click();

//     const filter =page.locator(('ul>li')).filter({hasText:" 200 - 500gm"});
//     await filter.click();

    

//     let previousHeight =0;

//     while(true){

//         await page.evaluate(()=>{
//             window.scrollTo(0, document.body.scrollHeight);
//         })

//         await page.waitForTimeout(3000);
//         const currentHeight =await page.evaluate( ()=>{
//             return document.body.scrollHeight;
//         });
//         console.log("previuos height : ", previousHeight);
//         console.log("current height: ", currentHeight);

//         if( currentHeight === previousHeight){
//             break;
//         }
//         else{
//             previousHeight=currentHeight;
//         }
//     }
//     console.log("\n reached end of the page");
// });


test.only('infinite scrolling', async({})=>{

    test.slow(); // this will set autowait for a single test and will triple the default timeout setting (30sec to 90sec)
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.booksbykilo.in/");

    const newBooksElement = page.locator('ul>li').filter({hasText:"New Books"});
    await newBooksElement.click();

    const filter =page.locator(('ul>li')).filter({hasText:" 200 - 500gm"});
    await filter.click();

    

    let previousHeight =0;
    let bookfound : boolean=false;
    
    

    while(true){    
        
           
        await page.evaluate(()=>{ //scroll the page
            window.scrollTo(0, document.body.scrollHeight);
        })

        await page.waitForTimeout(3000);

        const currentHeight =await page.evaluate( ()=>{
            return document.body.scrollHeight;
        });
        console.log("previuos height : ", previousHeight);
        console.log("current height: ", currentHeight);

        if( currentHeight === previousHeight){
            break;
        }
        else{
            previousHeight=currentHeight;
        }
    }
    console.log("\n reached end of the page");

    const booksName =await page.locator("#divItemCard h3").allInnerTexts();
    const booksCount=booksName.length;
    console.log("Total no. of books", booksCount);
    await page.waitForTimeout(3000);
});


