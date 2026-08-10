import { test, expect } from '@playwright/test';
import { quickLogin } from '../../utils/helpers';

/**
 * Visual Regression Tests
 * 
 * Captures and compares screenshots to detect unintended UI changes.
 * Uses Playwright's built-in screenshot comparison with configurable
 * diff thresholds.
 * 
 * Note: On first run, these tests will generate baseline screenshots.
 * Subsequent runs compare against those baselines.
 * 
 * @author Smit Soni
 */
test.describe('Visual Regression', () => {
  
  test.beforeEach(async ({ page }) => {
    await quickLogin(page);
  });

  test('TC-VIS-001: Inventory page should match visual baseline', async ({ page }) => {
    // Wait for all images and content to load
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot('inventory-page.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.05,
    });
  });

  test('TC-VIS-002: Inventory page with items in cart should match baseline', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.waitForTimeout(500);

    await expect(page).toHaveScreenshot('inventory-with-cart.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.05,
    });
  });

  test('TC-VIS-003: Cart page should match visual baseline', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot('cart-page.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.05,
    });
  });

  test('TC-VIS-004: Checkout form should match visual baseline', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot('checkout-form.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.05,
    });
  });

  test('TC-VIS-005: Side menu should match visual baseline', async ({ page }) => {
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.waitForTimeout(600); // Wait for animation

    await expect(page).toHaveScreenshot('side-menu-open.png', {
      maxDiffPixelRatio: 0.05,
    });
  });
});

/* ── Login Page Visual Tests (no auth required) ── */
test.describe('Login Page Visual Regression', () => {
  
  test('TC-VIS-006: Login page should match visual baseline', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot('login-page.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.05,
    });
  });

  test('TC-VIS-007: Login page with error should match visual baseline', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="login-button"]').click();
    await page.waitForTimeout(300);

    await expect(page).toHaveScreenshot('login-error.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.05,
    });
  });
});
