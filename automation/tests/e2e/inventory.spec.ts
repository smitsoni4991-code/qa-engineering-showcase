import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { quickLogin } from '../../utils/helpers';
import testData from '../../fixtures/test-data.json';

/**
 * Inventory & Product Listing E2E Tests
 * 
 * Validates product browsing functionality including:
 * - Product display and count verification
 * - Sorting (A-Z, Z-A, Price Low-High, Price High-Low)
 * - Add to cart from inventory page
 * - Product detail navigation
 * 
 * @author Smit Soni
 */
test.describe('Inventory & Product Listing', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    await quickLogin(page);
    inventoryPage = new InventoryPage(page);
  });

  /* ── Page Load & Display ── */

  test('TC-INV-001: Should display inventory page with Products title', async () => {
    await inventoryPage.assertPageLoaded();
  });

  test('TC-INV-002: Should display all 6 products', async () => {
    const count = await inventoryPage.getProductCount();
    expect(count).toBe(6);
  });

  test('TC-INV-003: Should display correct product names', async () => {
    const names = await inventoryPage.getProductNames();
    for (const product of testData.products) {
      expect(names).toContain(product.name);
    }
  });

  /* ── Sorting Tests ── */

  test('TC-INV-004: Should sort products A to Z by default', async () => {
    await inventoryPage.assertSortedAZ();
  });

  test('TC-INV-005: Should sort products Z to A', async () => {
    await inventoryPage.sortProducts('za');
    await inventoryPage.assertSortedZA();
  });

  test('TC-INV-006: Should sort products by price low to high', async () => {
    await inventoryPage.sortProducts('lohi');
    await inventoryPage.assertSortedPriceLowHigh();
  });

  test('TC-INV-007: Should sort products by price high to low', async () => {
    await inventoryPage.sortProducts('hilo');
    await inventoryPage.assertSortedPriceHighLow();
  });

  /* ── Add to Cart ── */

  test('TC-INV-008: Should add a single product to cart', async () => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.assertCartCount(1);
  });

  test('TC-INV-009: Should add multiple products to cart', async () => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.addToCart('Sauce Labs Bolt T-Shirt');
    await inventoryPage.assertCartCount(3);
  });

  test('TC-INV-010: Should remove product from cart on inventory page', async () => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.assertCartCount(1);
    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await inventoryPage.assertCartCount(0);
  });

  test('TC-INV-011: Should update cart badge when adding/removing items', async () => {
    // Add two items
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.addToCart('Sauce Labs Fleece Jacket');
    await inventoryPage.assertCartCount(2);

    // Remove one
    await inventoryPage.removeFromCart('Sauce Labs Onesie');
    await inventoryPage.assertCartCount(1);
  });

  /* ── Product Detail Navigation ── */

  test('TC-INV-012: Should navigate to product detail page when clicking product name', async ({ page }) => {
    await inventoryPage.openProduct('Sauce Labs Backpack');
    await expect(page).toHaveURL(/inventory-item/);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
  });

  /* ── Cart Navigation ── */

  test('TC-INV-013: Should navigate to cart page when clicking cart icon', async ({ page }) => {
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/cart/);
  });
});
