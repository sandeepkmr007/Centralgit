import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/inventory.page';
import { LoginPage } from './pages/login.page';
import { standardUser } from './test-data';

test('sorts products from lowest to highest price', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(standardUser.username, standardUser.password);

  const inventoryPage = new InventoryPage(page);
  await expect(inventoryPage.productsTitle).toBeVisible();
  await inventoryPage.sortByPriceAscending();

  await expect(inventoryPage.productNames).toHaveText([
    'Sauce Labs Onesie',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Test.allTheThings() T-Shirt (Red)',
    'Sauce Labs Backpack',
    'Sauce Labs Fleece Jacket',
  ]);
});
