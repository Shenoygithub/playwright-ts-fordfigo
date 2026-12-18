import type { Page } from "@playwright/test";
export class HomePage {
    readonly page: Page;
    readonly cartButton;

constructor(page: Page){
    this.page = page;
    this.cartButton = page.locator('.shopping_cart_badge')
}
    async addproductToCart(productName: string) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.getByRole('button', { name: 'Add to cart' }).click();
}
async goToCartPage() {
    await this.cartButton.click();
}
}