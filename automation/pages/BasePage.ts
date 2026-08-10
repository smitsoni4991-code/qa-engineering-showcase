import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage — Abstract base class for all Page Objects.
 * 
 * Provides shared navigation, waiting, and assertion utilities
 * that all page objects inherit. This enforces DRY principles
 * and ensures consistent interaction patterns across the framework.
 * 
 * @author Smit Soni
 */
export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /* ── Navigation ── */

  /** Navigate to a specific path relative to baseURL */
  async navigate(path: string = '/'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /** Get the current page URL */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /** Get the current page title */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /* ── Waiting Utilities ── */

  /** Wait for element to be visible */
  async waitForVisible(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /** Wait for element to be hidden */
  async waitForHidden(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /** Wait for network to be idle */
  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /* ── Interaction Helpers ── */

  /** Clear a field and type new value */
  async clearAndType(locator: Locator, text: string): Promise<void> {
    await locator.clear();
    await locator.fill(text);
  }

  /** Check if an element is visible */
  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  /** Get text content of an element */
  async getText(locator: Locator): Promise<string> {
    const text = await locator.textContent();
    return text?.trim() ?? '';
  }

  /** Take a screenshot with a descriptive name */
  async takeScreenshot(name: string): Promise<Buffer> {
    return this.page.screenshot({
      fullPage: true,
      path: `test-results/screenshots/${name}.png`,
    });
  }

  /* ── Assertion Helpers ── */

  /** Assert current URL contains expected path */
  async assertUrlContains(expectedPath: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(expectedPath));
  }

  /** Assert page title matches */
  async assertTitle(expectedTitle: string | RegExp): Promise<void> {
    await expect(this.page).toHaveTitle(expectedTitle);
  }
}
