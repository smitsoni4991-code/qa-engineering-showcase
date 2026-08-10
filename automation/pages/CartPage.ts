import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * CartPage — Page Object for SauceDemo shopping cart.
 * 
 * Manages cart item verification, quantity checks,
 * item removal, and checkout initiation.
 * 
 * @author Smit Soni
 */
export class CartPage extends BasePage {
  /* ── Locators ── */
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly cartQuantityLabels: Locator;
  readonly cartDescriptionLabels: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.cartQuantityLabels = page.locator('[data-test="item-quantity"]');
    this.cartDescriptionLabels = page.locator('[data-test="inventory-item-name"]');
  }

  /* ── Actions ── */

  /** Navigate directly to cart page */
  async goto(): Promise<void> {
    await this.navigate('/cart.html');
  }

  /** Click the checkout button to proceed */
  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  /** Continue shopping — navigate back to inventory */
  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  /** Remove a specific item from the cart by name */
  async removeItem(productName: string): Promise<void> {
    const item = this.cartItems.filter({ hasText: productName });
    await item.locator('button[data-test^="remove"]').click();
  }

  /** Get all item names currently in the cart */
  async getCartItemNames(): Promise<string[]> {
    const names = await this.cartDescriptionLabels.allTextContents();
    return names.map(name => name.trim());
  }

  /** Get all item prices currently in the cart */
  async getCartItemPrices(): Promise<number[]> {
    const prices = await this.page.locator('[data-test="inventory-item-price"]').allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }

  /** Get the number of items in the cart */
  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  /* ── Assertions ── */

  /** Assert the cart page is displayed */
  async assertPageLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.pageTitle).toHaveText('Your Cart');
  }

  /** Assert cart contains the expected number of items */
  async assertItemCount(expectedCount: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(expectedCount);
  }

  /** Assert a specific product is in the cart */
  async assertItemInCart(productName: string): Promise<void> {
    const item = this.cartItems.filter({ hasText: productName });
    await expect(item).toBeVisible();
  }

  /** Assert a specific product is NOT in the cart */
  async assertItemNotInCart(productName: string): Promise<void> {
    const item = this.cartItems.filter({ hasText: productName });
    await expect(item).not.toBeVisible();
  }

  /** Assert the cart is empty */
  async assertCartEmpty(): Promise<void> {
    await expect(this.cartItems).toHaveCount(0);
  }
}
