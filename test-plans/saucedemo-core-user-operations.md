# SauceDemo Core User Operations Test Plan

## Application Overview

Functional test plan for SauceDemo based on exploration of the login page, six-item product catalog and sort control, product detail, cart, checkout information and overview pages, and order confirmation. Covers five core end-user operations: authenticate, browse products, manage the cart, provide checkout information, and complete an order. Use the published demo credentials standard_user / secret_sauce. Each test starts in a fresh browser session with no authenticated user, cart, or prior order.

## Test Scenarios

### 1. 1. Authenticate

**Seed:** `tests/seed.spec.ts`

#### 1.1. Log in with valid credentials and reject an empty login

**File:** `tests/saucedemo/01-authenticate.spec.ts`

**Steps:**
  1. Start a fresh browser session and navigate to https://www.saucedemo.com.
    - expect: The Swag Labs login form is displayed with Username, Password, and Login controls.
  2. Submit the login form without entering a username or password.
    - expect: The user remains on the login page and receives visible validation feedback; the product catalog is not opened.
  3. Enter the published standard_user username and secret_sauce password, then select Login.
    - expect: The user is authenticated and taken to the Products inventory page.
  4. Inspect the resulting page and cart indicator.
    - expect: The Products heading and six catalog items are visible; the cart is initially empty.

### 2. 2. Browse products

**Seed:** `tests/seed.spec.ts`

#### 2.1. Inspect product details and sort the catalog by price

**File:** `tests/saucedemo/02-browse-products.spec.ts`

**Steps:**
  1. Start from a fresh browser session, log in with standard_user / secret_sauce, and open the inventory page.
    - expect: The product catalog displays six items with names, descriptions, prices, and Add to cart controls.
  2. Open the Sauce Labs Onesie product from its name or image.
    - expect: The product detail page shows the matching product name, image, description, and $7.99 price, with Add to cart and Back to products controls.
  3. Select Back to products, then select Price (low to high) from Sort products.
    - expect: The inventory page is shown and items are ordered from lowest to highest price; Sauce Labs Onesie ($7.99) appears before Sauce Labs Bike Light ($9.99).
  4. Select Price (high to low) from Sort products.
    - expect: The catalog is reordered from highest to lowest price, with Sauce Labs Fleece Jacket ($49.99) before Sauce Labs Backpack ($29.99).
  5. Select Name (A to Z) from Sort products.
    - expect: The product list is sorted alphabetically by product name.

### 3. 3. Manage the cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add, review, remove, and restore cart items

**File:** `tests/saucedemo/03-manage-cart.spec.ts`

**Steps:**
  1. Start from a fresh session, log in with standard_user / secret_sauce, and confirm the cart is empty.
    - expect: The catalog is displayed and the cart indicator shows no items.
  2. Add Sauce Labs Onesie and Sauce Labs Bike Light to the cart.
    - expect: Each selected product's control changes to Remove and the cart indicator shows two items.
  3. Open the cart.
    - expect: Your Cart lists both selected products with quantity 1, matching descriptions and prices, plus Continue Shopping and Checkout controls.
  4. Remove Sauce Labs Onesie from the cart.
    - expect: The Onesie is no longer listed and the cart indicator reflects one remaining item.
  5. Select Continue Shopping, add Sauce Labs Onesie again, and reopen the cart.
    - expect: The cart contains both selected products again and the item count is two.
  6. Remove both products and inspect the cart.
    - expect: The cart is empty, the cart indicator is cleared, and no removed item remains.

### 4. 4. Provide checkout information

**Seed:** `tests/seed.spec.ts`

#### 4.1. Validate required checkout fields and review the order

**File:** `tests/saucedemo/04-checkout-information.spec.ts`

**Steps:**
  1. Start from a fresh session, log in with standard_user / secret_sauce, add Sauce Labs Onesie to the cart, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed with First Name, Last Name, Zip/Postal Code, Cancel, and Continue controls.
  2. Select Continue while all information fields are blank.
    - expect: Checkout remains on the information page and displays a visible required-field error; the order does not advance.
  3. Enter a first name but leave Last Name and Zip/Postal Code blank, then select Continue.
    - expect: Checkout remains on the information page and identifies a missing required field; the order does not advance.
  4. Enter a last name and postal code, then select Continue.
    - expect: Checkout: Overview is displayed with the selected product and quantity, payment information, shipping information, item total, tax, and total.
  5. Compare the displayed total against item total plus tax.
    - expect: The total equals the displayed item total plus tax (for the observed $7.99 Onesie example, $7.99 + $0.64 = $8.63).

### 5. 5. Complete an order

**Seed:** `tests/seed.spec.ts`

#### 5.1. Finish checkout and verify order confirmation

**File:** `tests/saucedemo/05-complete-order.spec.ts`

**Steps:**
  1. Start from a fresh session, log in with standard_user / secret_sauce, add Sauce Labs Onesie to the cart, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed.
  2. Enter valid first name, last name, and postal code values, then select Continue.
    - expect: Checkout: Overview displays the selected item, its quantity and price, payment and shipping information, and a consistent total.
  3. Select Finish.
    - expect: Checkout: Complete! is displayed with the confirmation heading Thank you for your order! and an order-dispatched message.
  4. Inspect the cart indicator and select Back Home.
    - expect: The cart is empty after the completed order and Back Home returns to the product inventory page.
