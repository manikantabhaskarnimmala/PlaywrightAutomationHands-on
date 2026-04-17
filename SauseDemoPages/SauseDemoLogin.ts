import { Page, Locator } from "@playwright/test";

export class SauseDemoLogin {

    //Locator
    private readonly page: Page;
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    //construtor to inistalize locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = this.page.locator('#user-name');
        this.passwordInput = this.page.locator('#password');
        this.loginButton = this.page.locator('#login-button');

    }


    //action methods
    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.clear();
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.clear();
        await this.passwordInput.fill(password);
    }

    async clickLoginButton(): Promise<void> {
        await this.loginButton.click()
    }




}