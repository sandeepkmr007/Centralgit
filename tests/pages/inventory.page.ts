import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly productsTitle: Locator;
  readonly productNames: Locator;

  constructor(private readonly page: Page) {
    this.productsTitle = page.getByText('Products', { exact: true });
    this.productNames = page.locator('.inventory_item_name');
  }

  async sortByPriceAscending() {
    await this.page.getByRole('combobox', { name: 'Sort products' }).selectOption('lohi');
  }

  async addProductToCart(name: string) {
    const product = this.page
      .locator('.inventory_item')
      .filter({ has: this.page.getByText(name, { exact: true }) });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.page.getByRole('button', { name: /Cart/ }).click();
  }

  async logout() {
    await this.page.getByRole('button', { name: 'Open Menu' }).click();
    await this.page.getByRole('button', { name: 'Logout' }).click();
  }
}
