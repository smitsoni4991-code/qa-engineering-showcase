import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { quickLogin } from '../../utils/helpers';
import testData from '../../fixtures/test-data.json';

/**
 * Checkout Flow E2E Tests
 * 
 * Validates the complete checkout journey including:
 * - Customer information form (valid & invalid inputs)
 * - Order overview with price calculations
 * - Order completion and confirmation
 * - End-to-end purchase journey
 * 
 * @author Smit Soni
 */
test.describe('Checkout Flow', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    await quickLogin(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Add item and navigate to checkout for all tests
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
  });

  /* ── Step One: Customer Information ── */

  test('TC-CHK-001: Should display checkout step one form', async () => {
    await checkoutPage.assertStepOneVisible();
  });

  test('TC-CHK-002: Should proceed to step two with valid customer info', async () => {
    const customer = testData.checkout.validCustomer;
    await checkoutPage.completeStepOne(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.assertStepTwoVisible();
  });

  test('TC-CHK-003: Should show error when first name is missing', async () => {
    const invalidCustomer = testData.checkout.invalidCustomers[0];
    await checkoutPage.completeStepOne(
      invalidCustomer.firstName,
      invalidCustomer.lastName,
      invalidCustomer.postalCode
    );
    await checkoutPage.assertErrorMessage(invalidCustomer.expectedError);
  });

  test('TC-CHK-004: Should show error when last name is missing', async () => {
    const invalidCustomer = testData.checkout.invalidCustomers[1];
    await checkoutPage.completeStepOne(
      invalidCustomer.firstName,
      invalidCustomer.lastName,
      invalidCustomer.postalCode
    );
    await checkoutPage.assertErrorMessage(invalidCustomer.expectedError);
  });

  test('TC-CHK-005: Should show error when postal code is missing', async () => {
    const invalidCustomer = testData.checkout.invalidCustomers[2];
    await checkoutPage.completeStepOne(
      invalidCustomer.firstName,
      invalidCustomer.lastName,
      invalidCustomer.postalCode
    );
    await checkoutPage.assertErrorMessage(invalidCustomer.expectedError);
  });

  /* ── Data-Driven Checkout Validation ── */

  for (const invalidCustomer of testData.checkout.invalidCustomers) {
    test(`TC-CHK-DDT: Should validate "${invalidCustomer.expectedError}"`, async () => {
      await checkoutPage.completeStepOne(
        invalidCustomer.firstName,
        invalidCustomer.lastName,
        invalidCustomer.postalCode
      );
      await checkoutPage.assertErrorMessage(invalidCustomer.expectedError);
    });
  }

  /* ── Step Two: Order Overview ── */

  test('TC-CHK-006: Should display order overview with correct items', async () => {
    const customer = testData.checkout.validCustomer;
    await checkoutPage.completeStepOne(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.assertStepTwoVisible();
    await checkoutPage.assertItemsInSummary(['Sauce Labs Backpack']);
  });

  test('TC-CHK-007: Should calculate correct subtotal, tax, and total', async () => {
    const customer = testData.checkout.validCustomer;
    await checkoutPage.completeStepOne(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.assertPriceCalculation();
  });

  /* ── Order Completion ── */

  test('TC-CHK-008: Should complete order successfully', async () => {
    const customer = testData.checkout.validCustomer;
    await checkoutPage.completeStepOne(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.finishOrder();
    await checkoutPage.assertOrderComplete();
  });

  test('TC-CHK-009: Should navigate back to products after order completion', async ({ page }) => {
    const customer = testData.checkout.validCustomer;
    await checkoutPage.completeStepOne(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.finishOrder();
    await checkoutPage.assertOrderComplete();
    await checkoutPage.goBackHome();
    await expect(page).toHaveURL(/inventory/);
  });

  /* ── Cancel Checkout ── */

  test('TC-CHK-010: Should return to cart when cancelling checkout', async ({ page }) => {
    await checkoutPage.cancelCheckout();
    await expect(page).toHaveURL(/cart/);
  });
});

/* ── Full End-to-End Purchase Journey ── */

test.describe('Complete Purchase Journey', () => {
  test('TC-E2E-001: Should complete full purchase from login to order confirmation', async ({ page }) => {
    const loginPage = (await import('../../pages/LoginPage')).LoginPage;
    const login = new loginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    // Step 1: Login
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await login.assertLoginSuccess();

    // Step 2: Add multiple items
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Bike Light');
    await inventory.assertCartCount(2);

    // Step 3: Verify cart
    await inventory.goToCart();
    await cart.assertItemCount(2);
    await cart.assertItemInCart('Sauce Labs Backpack');
    await cart.assertItemInCart('Sauce Labs Bike Light');

    // Step 4: Checkout
    await cart.proceedToCheckout();
    await checkout.assertStepOneVisible();

    // Step 5: Fill customer info
    await checkout.completeStepOne('Smit', 'Soni', '63303');
    await checkout.assertStepTwoVisible();

    // Step 6: Verify order summary
    await checkout.assertItemsInSummary(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await checkout.assertPriceCalculation();

    // Step 7: Complete order
    await checkout.finishOrder();
    await checkout.assertOrderComplete();
  });
});
