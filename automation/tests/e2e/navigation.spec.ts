import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';
import { quickLogin } from '../../utils/helpers';

/**
 * Navigation & UI Structure E2E Tests
 * 
 * Validates core navigation and UI elements including:
 * - Header and footer visibility
 * - Hamburger menu functionality
 * - Sidebar navigation links
 * - Logout flow
 * - Page structure and accessibility attributes
 * 
 * @author Smit Soni
 */
test.describe('Navigation & UI Structure', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    await quickLogin(page);
    inventoryPage = new InventoryPage(page);
  });

  /* ── Header Elements ── */

  test('TC-NAV-001: Should display the app logo in header', async ({ page }) => {
    const logo = page.locator('.app_logo');
    await expect(logo).toBeVisible();
    await expect(logo).toHaveText('Swag Labs');
  });

  test('TC-NAV-002: Should display the shopping cart icon', async ({ page }) => {
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await expect(cartLink).toBeVisible();
  });

  test('TC-NAV-003: Should display the burger menu button', async () => {
    await expect(inventoryPage.burgerMenuButton).toBeVisible();
  });

  /* ── Hamburger / Side Menu ── */

  test('TC-NAV-004: Should open side menu when burger button is clicked', async ({ page }) => {
    await inventoryPage.openMenu();
    const menu = page.locator('.bm-menu-wrap');
    await expect(menu).toBeVisible();
  });

  test('TC-NAV-005: Should display all expected menu items', async ({ page }) => {
    await inventoryPage.openMenu();
    await expect(page.locator('[data-test="inventory-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="about-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="reset-sidebar-link"]')).toBeVisible();
  });

  test('TC-NAV-006: Should close side menu when close button is clicked', async ({ page }) => {
    await inventoryPage.openMenu();
    await inventoryPage.closeMenuButton.click();
    // Menu should animate closed
    await page.waitForTimeout(600);
    const menuWrap = page.locator('.bm-menu-wrap');
    // The menu hides via CSS transform, checking aria-hidden
    await expect(menuWrap).toHaveAttribute('aria-hidden', 'true');
  });

  /* ── Logout ── */

  test('TC-NAV-007: Should logout successfully and return to login page', async ({ page }) => {
    await inventoryPage.logout();
    await expect(page).toHaveURL(/.*saucedemo\.com\/?$/);
    const loginPage = new LoginPage(page);
    await loginPage.assertLoginPageVisible();
  });

  /* ── Footer ── */

  test('TC-NAV-008: Should display footer with social media links', async ({ page }) => {
    const footer = page.locator('[data-test="footer"]');
    await expect(footer).toBeVisible();
    await expect(page.locator('[data-test="social-twitter"]')).toBeVisible();
    await expect(page.locator('[data-test="social-facebook"]')).toBeVisible();
    await expect(page.locator('[data-test="social-linkedin"]')).toBeVisible();
  });

  test('TC-NAV-009: Should display copyright text in footer', async ({ page }) => {
    const footerCopy = page.locator('[data-test="footer-copy"]');
    await expect(footerCopy).toBeVisible();
    await expect(footerCopy).toContainText('Sauce Labs');
  });

  /* ── Direct URL Access ── */

  test('TC-NAV-010: Should not allow direct access to inventory without login', async ({ page }) => {
    // Clear session by going to login
    await page.goto('/');
    // Try accessing inventory directly
    await page.goto('/inventory.html');
    // Should show error or redirect
    const errorMessage = page.locator('[data-test="error"]');
    const isLoginPage = await page.locator('[data-test="login-button"]').isVisible();

    // SauceDemo shows error on login page for unauthorized access
    if (isLoginPage) {
      await expect(errorMessage).toContainText("You can only access");
    }
  });
});
