import { Page, Locator } from "@playwright/test";

export class CartPage {
    private readonly page: Page;
    private readonly productsTitle: Locator;
    private readonly logoutLink: Locator;
    private readonly deleteLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productsTitle = this.page.locator('tbody#tbodyid td:nth-child(2)');
        this.logoutLink = this.page.getByRole('link', { name: "Log out" });
        this.deleteLink = this.page.getByRole('link', { name: 'Delete' }).first();
    }

    async verifyProducts(productName: string): Promise<boolean> {
        
        await this.productsTitle.first().waitFor({ state: 'visible' });

        const count = await this.productsTitle.count();

        for (let i = 0; i < count; i++) {
            const name = (await this.productsTitle.nth(i).innerText()).trim();
            if (name === productName) {
                console.log(`Found product: ${name}`);
                return true;
            }
        }
        return false;
    }

    async clickDeleteLink() {
        await this.deleteLink.click();
    }

    async clickLogoutLink() {
        await this.logoutLink.click();
    }
}
