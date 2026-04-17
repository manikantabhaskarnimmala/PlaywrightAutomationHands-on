import{test, expect, Locator} from "@playwright/test";

test("Static web Tables", async({page})=>{
    console.log("Welcome to Static Web Table concept");

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator=page.locator("table[name='BookTable'] tbody");

    //1. To get no.of rows
    const tableRows:Locator=table.locator("tr");
    const rows:number=await tableRows.count();
    console.log("\n No.of Rows : ", rows);

    //assertion
    await expect(tableRows).toHaveCount(rows); 
    expect(rows).toBe(7);

    //2. To get no.of columns
    const tableColumns:Locator = tableRows.locator('th');
    const columns:number =await tableColumns.count();
    console.log("\n No. of Columns : ", columns);

    //assertion
    await expect(tableColumns).toHaveCount(columns);
    expect(columns).toBe(4);

    //To get the data of the rows
    const columnData:string[]= await tableColumns.allInnerTexts();
    console.log("\n Headers in Columns");
    for(let data of columnData){
        console.log(data);
    }

    //3. Read all the data from the particular row
    const rowCells:Locator= tableRows.nth(2).locator("td");

    const rowCellsData: string[]=await rowCells.allInnerTexts();
    //Getting the data of the particular row
    console.log("\n Data of the particular row :")
    for(let data of rowCellsData){
        console.log(data);
    }

    //assertion
    await expect(rowCells).toHaveText(["Learn Java", "Mukesh", "Java", "500"]);

    // 4. Get the entire data from the table expect headers

    // const tablecells:Locator=tableRows.locator("td");
    // //const tableCellsData:string[]=await tablecells.allInnerTexts();

    // console.log("\n Printing all the data from the table ")
    // //Printing all the data
    // /*
    // for(let data of tableCellsData){
    //     console.log(data)
    // }
    //     */

    // const tableCellsData=await tableRows.all();

    // for(let data of tableCellsData){
    //     console.log(await data.locator("td").allInnerTexts());
    // }

    // 4. Get the entire data from the table expect headers

    console.log("Print all the data from headers");

    const allRowData:Locator[]= await tableRows.all(); //returns array of rows
    for(let row of allRowData.slice(1,7)){ //to exclude header we need to use slice method
        const data:string[]=await row.locator('td').allInnerTexts();
        console.log(data.join('\t'));
    }  
    // const tableRowData:Locator=tableRows.locator('td');
    // const tableRowDdata=await tableRowData.innerText();
    // for(let data of tableRowDdata){   
    //     console.log(data);
    // }


    //5. Print the bookname with repsctivge author
    console.log("*******Printing book name with specific author******")
    const mukeshBooks:string[]=[];

    for(let row of allRowData.slice(1,7) ){
        const col:string[]=await row.locator('td').allInnerTexts();
        //console.log(col)

        const books=col[0];
        const author=col[1];

        if(author==='Mukesh'){
            console.log(`${books} - ${author}`);
            mukeshBooks.push(books);
        }
        
    }

    //assertion
    expect(mukeshBooks).toHaveLength(2);


    //6. Add the sume of the cost of the books
    let price:number=0;
    for(let row of allRowData.slice(1,7)){
        const col:string[]=await row.locator('td').allInnerTexts();
        const prices=col[3];

        price=price+parseInt(prices);
        
    }

    console.log("Total Price : ", price);

    //assertion on the total price
    expect(price).toBe(7100); //total price is 7100
    



})