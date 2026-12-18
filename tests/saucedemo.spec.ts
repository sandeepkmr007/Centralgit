import { test, expect } from '@playwright/test';
import { CartPage } from './pages/cart.page';
import { CheckoutPage } from './pages/checkout.page';
import { InventoryPage } from './pages/inventory.page';
import { LoginPage } from './pages/login.page';
import { checkoutInformation, standardUser } from './test-data';

test('user can log in, complete a purchase, and log out', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(standardUser.username, standardUser.password);

  const inventoryPage = new InventoryPage(page);
  await expect(inventoryPage.productsTitle).toBeVisible();
  await inventoryPage.addProductToCart('Sauce Labs Backpack');
  await inventoryPage.openCart();

  const cartPage = new CartPage(page);
  await expect(cartPage.product('Sauce Labs Backpack')).toBeVisible();
  await cartPage.checkout();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.enterInformation(checkoutInformation);
  await checkoutPage.continue();
  await expect(checkoutPage.total).toHaveText('Total: $32.39');
  await checkoutPage.finish();
  await expect(checkoutPage.confirmation).toBeVisible();

  await checkoutPage.backHome();
  await inventoryPage.logout();
  await expect(loginPage.usernameInput).toBeVisible();
});

test('shows an error for invalid login credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('invalid_user', 'wrong_password');

  await expect(loginPage.errorMessage).toHaveText(
    'Epic sadface: Username and password do not match any user in this service',
  );
});

test('user can remove an item from the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(standardUser.username, standardUser.password);

  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addProductToCart('Sauce Labs Backpack');
  await inventoryPage.openCart();

  const cartPage = new CartPage(page);
  await cartPage.removeProduct('Sauce Labs Backpack');
  await expect(cartPage.items).toHaveCount(0);
});