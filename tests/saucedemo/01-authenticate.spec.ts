import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Authenticate', () => {
  test('Log in with valid credentials and reject an empty login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Start a fresh browser session and navigate to https://www.saucedemo.com.
    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // 2. Submit the login form without entering a username or password.
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage).toContainText('Username is required');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);

    // 3. Enter standard_user / secret_sauce and select Login.
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html$/);

    // 4. Inspect the resulting page and cart indicator.
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});