import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('Complete an order', () => {
  test('Finish checkout and verify order confirmation', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutInformationPage(page);
    const overview = new CheckoutOverviewPage(page);
    const confirmation = new CheckoutCompletePage(page);

    // 1. Start fresh, log in, add Sauce Labs Onesie, open cart, and select Checkout.
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await inventory.addProductToCart('Sauce Labs Onesie');
    await inventory.openCart();
    await cart.checkout();
    await expect(checkout.heading).toBeVisible();

    // 2. Enter valid information and continue to the order overview.
    await checkout.fillInformation('Taylor', 'Morgan', '10001');
    await checkout.continue();
    await expect(overview.heading).toBeVisible();
    await expect(overview.productRow('Sauce Labs Onesie')).toContainText('$7.99');
    await expect(overview.total).toHaveText('Total: $8.63');

    // 3. Select Finish and verify order confirmation.
    await overview.finish();
    await expect(confirmation.heading).toHaveText('Thank you for your order!');
    await expect(confirmation.dispatchMessage).toContainText('Your order has been dispatched');

    // 4. Verify the empty cart and return to the product inventory.
    await expect(confirmation.cartButton).toHaveAccessibleName('Cart, empty');
    await confirmation.backHome();
    await expect(inventory.productsHeading).toBeVisible();
    await expect(inventory.cartButton).toHaveAccessibleName('Cart, empty');
  });
});