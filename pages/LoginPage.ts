import type { Page } from '@playwright/test';
export class LoginPage {

    readonly page: Page;
    readonly usernameInput;
    readonly passwordInput;
    readonly loginButton;


    constructor(page: Page) {
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.page = page;
    }
    async gotoLoginPage(){
        await this.page.goto('https://www.saucedemo.com/');
    }
    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}