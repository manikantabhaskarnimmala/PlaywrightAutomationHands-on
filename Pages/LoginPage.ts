import { Page, Locator } from "@playwright/test";


export class LoginPage {
    //define the variables
    private readonly page: Page;
    private readonly loginLink: Locator;
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    //constructor
    constructor(page: Page) {
        this.page = page;
        this.loginLink = this.page.getByRole('link', { name: "Log in" });
        this.usernameInput = this.page.locator("#loginusername");
        this.passwordInput = this.page.locator("#loginpassword");
        this.loginButton = this.page.getByRole("button", { name: "Log in" });
    }

    //action methods
    async clickLoginLink(): Promise<void> {
        await this.loginLink.click();
    }

    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.clear();
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.clear();
        await this.passwordInput.fill(password);
    }

    async clickLoginButton(): Promise<void> {
        await this.loginButton.click();
    }


    //combined method
    async performLogin(username: string, password: string): Promise<void> {
        
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }


}