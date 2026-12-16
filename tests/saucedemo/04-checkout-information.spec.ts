import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';

test.describe('Provide checkout information', () => {
  test('Validate required checkout fields and review the order', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutInformationPage(page);
    const overview = new CheckoutOverviewPage(page);

    // 1. Start fresh, log in, add Sauce Labs Onesie, open cart, and select Checkout.
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await inventory.addProductToCart('Sauce Labs Onesie');
    await inventory.openCart();
    await cart.checkout();
    await expect(checkout.heading).toBeVisible();
    await expect(checkout.firstNameInput).toBeVisible();
    await expect(checkout.lastNameInput).toBeVisible();
    await expect(checkout.postalCodeInput).toBeVisible();

    // 2. Select Continue while all information is blank.
    await checkout.continue();
    await expect(checkout.errorMessage).toContainText('First Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    // 3. Enter first name only and Continue.
    await checkout.fillFirstName('Taylor');
    await checkout.continue();
    await expect(checkout.errorMessage).toContainText('Last Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    // 4. Enter last name and postal code, then Continue.
    await checkout.fillLastName('Morgan');
    await checkout.fillPostalCode('10001');
    await checkout.continue();
    await expect(overview.heading).toBeVisible();
    await expect(overview.productRow('Sauce Labs Onesie')).toContainText('$7.99');
    await expect(overview.paymentInformation).toBeVisible();
    await expect(overview.shippingInformation).toBeVisible();
    await expect(overview.itemTotal).toHaveText('Item total: $7.99');
    await expect(overview.tax).toHaveText('Tax: $0.64');

    // 5. Compare the displayed total against item total plus tax.
    const itemTotal = await overview.moneyValue(overview.itemTotal);
    const tax = await overview.moneyValue(overview.tax);
    const total = await overview.moneyValue(overview.total);
    expect(total).toBeCloseTo(itemTotal + tax, 2);
    expect(total).toBe(8.63);
  });
});