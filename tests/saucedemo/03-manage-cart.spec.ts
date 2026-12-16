import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Manage the cart', () => {
  test('Add, review, remove, and restore cart items', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    // 1. Start fresh, log in with standard_user / secret_sauce, and confirm the cart is empty.
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await expect(inventory.productsHeading).toBeVisible();
    await expect(inventory.cartButton).toHaveAccessibleName('Cart, empty');

    // 2. Add Sauce Labs Onesie and Sauce Labs Bike Light; verify count two and Remove controls.
    await inventory.addProductToCart('Sauce Labs Onesie');
    await inventory.addProductToCart('Sauce Labs Bike Light');
    await expect(inventory.cartButton).toHaveAccessibleName('Cart, 2 items');
    await expect(inventory.removeButtonFor('Sauce Labs Onesie')).toBeVisible();
    await expect(inventory.removeButtonFor('Sauce Labs Bike Light')).toBeVisible();

    // 3. Open cart and verify product names, quantities and prices.
    await inventory.openCart();
    await expect(cart.productRow('Sauce Labs Onesie')).toContainText('$7.99');
    await expect(cart.productRow('Sauce Labs Onesie')).toContainText('1');
    await expect(cart.productRow('Sauce Labs Bike Light')).toContainText('$9.99');
    await expect(cart.productRow('Sauce Labs Bike Light')).toContainText('1');

    // 4. Remove Onesie and verify Bike Light remains/count one.
    await cart.removeProduct('Sauce Labs Onesie');
    await expect(cart.productRow('Sauce Labs Onesie')).toHaveCount(0);
    await expect(cart.productRow('Sauce Labs Bike Light')).toBeVisible();
    await expect(cart.cartButton).toHaveAccessibleName('Cart, 1 items');

    // 5. Continue shopping, add Onesie again, and reopen cart; verify both items/count two.
    await cart.continueShopping();
    await inventory.addProductToCart('Sauce Labs Onesie');
    await inventory.openCart();
    await expect(cart.productRow('Sauce Labs Onesie')).toBeVisible();
    await expect(cart.productRow('Sauce Labs Bike Light')).toBeVisible();
    await expect(cart.cartButton).toHaveAccessibleName('Cart, 2 items');

    // 6. Remove both and verify cart is empty.
    await cart.removeProduct('Sauce Labs Onesie');
    await cart.removeProduct('Sauce Labs Bike Light');
    await expect(cart.productRows).toHaveCount(0);
    await expect(cart.cartButton).toHaveAccessibleName('Cart, empty');
  });
});