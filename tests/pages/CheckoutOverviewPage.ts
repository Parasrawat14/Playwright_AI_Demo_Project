import type { Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly heading: Locator;
  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByText('Checkout: Overview', { exact: true });
    this.paymentInformation = page.getByText('Payment Information:', { exact: true });
    this.shippingInformation = page.getByText('Shipping Information:', { exact: true });
    this.itemTotal = page.getByText(/^Item total:/);
    this.tax = page.getByText(/^Tax:/);
    this.total = page.getByText(/^Total:/);
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  productRow(name: string): Locator {
    const productLink = this.page.getByRole('button', {
      name: `View details for ${name}`,
      exact: true,
    });
    return this.page.locator('.cart_item').filter({ has: productLink });
  }

  async moneyValue(locator: Locator): Promise<number> {
    const text = await locator.innerText();
    const amount = text.match(/\$([\d,]+(?:\.\d{2})?)/);
    if (!amount) {
      throw new Error(`Could not read a currency amount from: ${text}`);
    }
    return Number(amount[1].replaceAll(',', ''));
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}