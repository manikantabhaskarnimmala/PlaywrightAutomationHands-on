import { Page, Locator } from "@playwright/test";

export class Homepage {

    //define varibles
    private readonly page: Page;
    private readonly productlist: Promise<Array<Locator>>;
    private readonly addToCartLink: Locator;
    private readonly finalCartLink: Locator;


    //constructor
    constructor(page: Page) {
        this.page = page;

        //CSS locator locating all the products
        this.productlist = this.page.locator("h4.card-title>a").all();

        //add to cart link locator
        this.addToCartLink = this.page.getByRole('link', { name: 'Add to cart' });

        //cart link
        this.finalCartLink = this.page.getByRole('link', { name: 'Cart', exact: true });
    }

    //actions Methods (to add specfic method to cart)
    async addProductToCart(productName: string): Promise<void> {

        for (const product of await this.productlist) {
            const name = await product.innerText();
            if (name.trim().toLowerCase() === productName.toLowerCase()) {
                await product.click();
                break;
            }
        }

        //handle the dialog before action is performed
        this.page.once('dialog', async (dialog) => {
            await dialog.accept();
        });

        //click the add to cart 
        await this.addToCartLink.click();
    }

    //click on thye cart link
    async clickCartlink() {
        await this.finalCartLink.click();
    }




}