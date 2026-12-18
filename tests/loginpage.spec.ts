/*import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';*/
import {test, expect} from '../tests/fixtures'

test.describe('autheticated application tests',()=>{
    test.use({storageState: 'auth.json'})

test('test shopping functionality', async ({ page, loginPage, homePage, cartPage }) => {
await page.goto('https://www.saucedemo.com/inventory.html')
await expect(page).toHaveURL
('https://www.saucedemo.com/inventory.html');
    
/*//const loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');*/

    //const homePage = new HomePage(page);
    await homePage.addproductToCart('Sauce Labs Backpack');
    await expect(homePage.cartButton).toHaveText('1');
    await homePage.goToCartPage();


   // const cartPage = new CartPage(page);
    await cartPage.verifyCartPage('Sauce Labs Backpack');
    await cartPage.fillCheckoutInformation('John', 'Doe', '12345');
    
    await expect(cartPage.verifySuccessMessage).toBeVisible();
    const successMessageText = await cartPage.verifySuccessMessage.textContent();
    console.log(`Success message text: ${successMessageText}`);
    expect(successMessageText).toBe('Thank you for your order!');
});
});