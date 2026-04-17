import {Page, Locator } from "@playwright/test";


export class Cart{
    private readonly page: Page;
    private readonly productName : Locator;
    private readonly removeButton : Locator;


    //constructor
    constructor(page:Page){
        this.page=page;
        this.productName=this.page.getByTestId("inventory-item-name");
        this.removeButton= this.page.getByRole('button', {name:"Remove", exact:true});
    }



    //actions method


    async getProductName() : Promise<string>{
        return await this.productName.innerText();
    }
    async clickRemoveButton():Promise<void>{
        await this.removeButton.click();
        
    }
}