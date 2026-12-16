import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly heading: Locator;
  readonly productRows: Locator;
  readonly cartButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByText('Your Cart', { exact: true });
    this.productRows = page.locator('.cart_item');
    this.cartButton = page.getByRole('button', { name: /^Cart,/ });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  productRow(name: string): Locator {
    const productLink = this.page.getByRole('button', {
      name: `View details for ${name}`,
      exact: true,
    });
    return this.productRows.filter({ has: productLink });
  }

  async removeProduct(name: string): Promise<void> {
    await this.productRow(name).getByRole('button', { name: 'Remove' }).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}