import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * InventoryPage — Page Object for SauceDemo product listing page.
 * 
 * Handles product browsing, sorting, add-to-cart, and
 * inventory-level assertions for the main shopping page.
 * 
 * @author Smit Soni
 */
export class InventoryPage extends BasePage {
  /* ── Locators ── */
  readonly pageTitle: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly burgerMenuButton: Locator;
  readonly burgerMenuItems: Locator;
  readonly logoutLink: Locator;
  readonly resetAppLink: Locator;
  readonly closeMenuButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.burgerMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.burgerMenuItems = page.locator('.bm-item-list a');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetAppLink = page.locator('[data-test="reset-sidebar-link"]');
    this.closeMenuButton = page.locator('[data-test="close-menu"]');
  }

  /* ── Actions ── */

  /** Navigate directly to inventory page */
  async goto(): Promise<void> {
    await this.navigate('/inventory.html');
  }

  /** Sort products by the given option value */
  async sortProducts(sortOption: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(sortOption);
  }

  /** Add a product to cart by its name */
  async addToCart(productName: string): Promise<void> {
    const item = this.page.locator('[data-test="inventory-item"]').filter({ hasText: productName });
    await item.locator('button[data-test^="add-to-cart"]').click();
  }

  /** Remove a product from cart by its name */
  async removeFromCart(productName: string): Promise<void> {
    const item = this.page.locator('[data-test="inventory-item"]').filter({ hasText: productName });
    await item.locator('button[data-test^="remove"]').click();
  }

  /** Click on a product to view its details */
  async openProduct(productName: string): Promise<void> {
    await this.page.locator('[data-test="inventory-item-name"]').filter({ hasText: productName }).click();
  }

  /** Navigate to shopping cart */
  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  /** Open the burger/hamburger side menu */
  async openMenu(): Promise<void> {
    await this.burgerMenuButton.click();
    await this.page.waitForTimeout(500); // Animation delay
  }

  /** Logout via the side menu */
  async logout(): Promise<void> {
    await this.openMenu();
    await this.logoutLink.click();
  }

  /** Reset the app state via side menu */
  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.resetAppLink.click();
  }

  /** Get all product names displayed on the page */
  async getProductNames(): Promise<string[]> {
    const names = await this.page.locator('[data-test="inventory-item-name"]').allTextContents();
    return names.map(name => name.trim());
  }

  /** Get all product prices displayed on the page */
  async getProductPrices(): Promise<number[]> {
    const prices = await this.page.locator('[data-test="inventory-item-price"]').allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }

  /** Get the number of items in the cart badge */
  async getCartCount(): Promise<number> {
    const isVisible = await this.cartBadge.isVisible();
    if (!isVisible) return 0;
    const text = await this.cartBadge.textContent();
    return parseInt(text ?? '0', 10);
  }

  /** Get the total number of products displayed */
  async getProductCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  /* ── Assertions ── */

  /** Assert the inventory page is displayed */
  async assertPageLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.pageTitle).toHaveText('Products');
  }

  /** Assert the cart badge shows the expected count */
  async assertCartCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.cartBadge).not.toBeVisible();
    } else {
      await expect(this.cartBadge).toHaveText(String(expectedCount));
    }
  }

  /** Assert products are sorted alphabetically A-Z */
  async assertSortedAZ(): Promise<void> {
    const names = await this.getProductNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  }

  /** Assert products are sorted alphabetically Z-A */
  async assertSortedZA(): Promise<void> {
    const names = await this.getProductNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  }

  /** Assert products are sorted by price low to high */
  async assertSortedPriceLowHigh(): Promise<void> {
    const prices = await this.getProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  }

  /** Assert products are sorted by price high to low */
  async assertSortedPriceHighLow(): Promise<void> {
    const prices = await this.getProductPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  }
}
