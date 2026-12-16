import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly productsHeading: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly cartButton: Locator;
  readonly sortControl: Locator;

  constructor(private readonly page: Page) {
    this.productsHeading = page.getByText('Products', { exact: true });
    this.productCards = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.cartButton = page.getByRole('button', { name: /^Cart,/ });
    this.sortControl = page.getByRole('combobox', { name: 'Sort products' });
  }

  productNameAt(index: number): Locator {
    return this.productNames.nth(index);
  }

  private productCard(name: string): Locator {
    const detailButton = this.page.getByRole('button', {
      name: `View details for ${name}`,
      exact: true,
    }).last();
    return this.productCards.filter({ has: detailButton });
  }

  async openProduct(name: string): Promise<void> {
    await this.page.getByRole('button', {
      name: `View details for ${name}`,
      exact: true,
    }).last().click();
  }

  async addProductToCart(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  removeButtonFor(name: string): Locator {
    return this.productCard(name).getByRole('button', { name: 'Remove' });
  }

  async sortBy(label: string): Promise<void> {
    await this.sortControl.selectOption({ label });
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }
}