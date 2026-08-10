import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { quickLogin } from '../../utils/helpers';
import testData from '../../fixtures/test-data.json';

/**
 * Shopping Cart E2E Tests
 * 
 * Validates cart functionality including:
 * - Cart page display and item verification
 * - Adding/removing items and count accuracy
 * - Cart persistence across page navigation
 * - Continue shopping flow
 * - Checkout initiation
 * 
 * @author Smit Soni
 */
test.describe('Shopping Cart', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    await quickLogin(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
  });

  /* ── Cart Display ── */

  test('TC-CART-001: Should display empty cart when no items added', async () => {
    await inventoryPage.goToCart();
    await cartPage.assertPageLoaded();
    await cartPage.assertCartEmpty();
  });

  test('TC-CART-002: Should display added item in cart with correct details', async () => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.assertPageLoaded();
    await cartPage.assertItemInCart('Sauce Labs Backpack');
    await cartPage.assertItemCount(1);
  });

  test('TC-CART-003: Should display multiple items in cart', async () => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.goToCart();
    await cartPage.assertItemCount(3);
    await cartPage.assertItemInCart('Sauce Labs Backpack');
    await cartPage.assertItemInCart('Sauce Labs Bike Light');
    await cartPage.assertItemInCart('Sauce Labs Onesie');
  });

  /* ── Cart Item Removal ── */

  test('TC-CART-004: Should remove a single item from cart', async () => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.goToCart();
    await cartPage.removeItem('Sauce Labs Backpack');
    await cartPage.assertItemCount(1);
    await cartPage.assertItemNotInCart('Sauce Labs Backpack');
    await cartPage.assertItemInCart('Sauce Labs Bike Light');
  });

  test('TC-CART-005: Should remove all items from cart', async () => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.goToCart();
    await cartPage.removeItem('Sauce Labs Backpack');
    await cartPage.removeItem('Sauce Labs Bike Light');
    await cartPage.assertCartEmpty();
  });

  /* ── Cart Persistence ── */

  test('TC-CART-006: Should persist cart items after navigating away and back', async () => {
    await inventoryPage.addToCart('Sauce Labs Fleece Jacket');
    await inventoryPage.goToCart();
    await cartPage.assertItemInCart('Sauce Labs Fleece Jacket');

    // Navigate back to shopping
    await cartPage.continueShopping();
    await inventoryPage.assertPageLoaded();

    // Return to cart — item should still be there
    await inventoryPage.goToCart();
    await cartPage.assertItemInCart('Sauce Labs Fleece Jacket');
  });

  /* ── Continue Shopping ── */

  test('TC-CART-007: Should navigate back to inventory when clicking Continue Shopping', async ({ page }) => {
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory/);
    await inventoryPage.assertPageLoaded();
  });

  /* ── Checkout Initiation ── */

  test('TC-CART-008: Should navigate to checkout when clicking Checkout button', async ({ page }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  /* ── Price Verification ── */

  test('TC-CART-009: Should display correct prices for items in cart', async () => {
    const backpack = testData.products.find(p => p.name === 'Sauce Labs Backpack')!;
    const bikeLight = testData.products.find(p => p.name === 'Sauce Labs Bike Light')!;

    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.addToCart(bikeLight.name);
    await inventoryPage.goToCart();

    const cartPrices = await cartPage.getCartItemPrices();
    expect(cartPrices).toContain(backpack.price);
    expect(cartPrices).toContain(bikeLight.price);
  });
});
