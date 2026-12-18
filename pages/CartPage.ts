import { expect, Page } from "@playwright/test";
export class CartPage {
    readonly page: Page;
    readonly checkoutButton;
    readonly firstNameInput;
    readonly lastNameInput;
    readonly postalCodeInput;
    readonly continueButton;
    readonly finishCheckout;
    readonly verifySuccessMessage;


    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.locator('#checkout');
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.finishCheckout = page.locator('#finish');
        this.verifySuccessMessage = page.locator('.complete-header');
    }
    async goToCheckoutPage() {
        await this.checkoutButton.click();
    }
    async fillCheckoutInformation(firstName: string, lastName: string,
        postalCode: string) {
        await this.goToCheckoutPage();
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
        await this.continueButton.click();
        await this.finishCheckout.click();
    }
    async verifyCartPage(productName: string) {

        const productincart = await
            this.page.locator('.inventory_item_name').filter({ hasText: productName });
        if (await productincart.isVisible()) {
            console.log(`Product ${productName} is present in the cart.`);
        } else {
            console.log(`Product ${productName} is NOT present in the cart.`);
        }
        await expect(this.page.getByText(productName, { exact: true })).toBeVisible();
    }
}