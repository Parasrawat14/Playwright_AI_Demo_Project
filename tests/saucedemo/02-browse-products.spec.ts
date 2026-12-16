import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';

test.describe('Browse products', () => {
  test('Inspect product details and sort the catalog by price', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const details = new ProductDetailPage(page);

    // 1. Start from a fresh browser session, log in with standard_user / secret_sauce, and open the inventory page.
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await expect(inventory.productsHeading).toBeVisible();
    await expect(inventory.productCards).toHaveCount(6);

    // 2. Open the Sauce Labs Onesie product from its name or image.
    await inventory.openProduct('Sauce Labs Onesie');
    await expect(details.productName).toHaveText('Sauce Labs Onesie');
    await expect(details.productPrice).toHaveText('$7.99');
    await expect(details.addToCartButton).toBeVisible();
    await expect(details.backToProductsButton).toBeVisible();

    // 3. Select Back to products, then sort Price (low to high).
    await details.backToProducts();
    await inventory.sortBy('Price (low to high)');
    await expect(inventory.productNameAt(0)).toHaveText('Sauce Labs Onesie');
    await expect(inventory.productNameAt(1)).toHaveText('Sauce Labs Bike Light');

    // 4. Sort Price (high to low).
    await inventory.sortBy('Price (high to low)');
    await expect(inventory.productNameAt(0)).toHaveText('Sauce Labs Fleece Jacket');
    await expect(inventory.productNameAt(1)).toHaveText('Sauce Labs Backpack');

    // 5. Sort Name (A to Z) and verify alphabetical order.
    await inventory.sortBy('Name (A to Z)');
    await expect(inventory.productNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ]);
  });
});