import { test as base, expect } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { HomePage } from '../pages/HomePage'
import { CartPage } from '../pages/CartPage'

type PageFixtures = {
    loginPage: LoginPage;
    homePage: HomePage;
    cartPage: CartPage;

};
export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    }
})
export {expect};