import { Page, Locator } from "@playwright/test";

export class Products {

    //Locator
    private readonly page: Page;
    private readonly productNames: Promise<Array<Locator>>;
    private readonly addtocartButton: Locator;
    private readonly backtoproductsButton: Locator;
    private readonly cartIcon: Locator;


    //constrctor

    constructor(page: Page) {
        this.page = page;
        this.productNames = this.page.getByTestId("inventory-item-name").all();
        this.addtocartButton = this.page.getByRole('button', { name: "Add to cart", exact: true });
        this.backtoproductsButton = this.page.getByText("Back to products");
        this.cartIcon = this.page.getByTestId("shopping-cart-link");
    }


    //action methods
    async addingItemToCart(itemName: string) {
        const productlist = this.productNames;
        for (const names of await productlist) {
            const name = await names.innerText();
            if (name.toLowerCase() === itemName) {
                await names.click();
                break;
            }
        }
    }

    async clickAddToCartButton(): Promise<void> {
        await this.addtocartButton.click();
    }


    async clickBackToProductButton(): Promise<void> {
        await this.backtoproductsButton.click();
    }

    async clickCartIcon(): Promise<void> {
        await this.cartIcon.click();
    }
}