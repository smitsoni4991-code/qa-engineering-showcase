import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage — Page Object for SauceDemo login screen.
 * 
 * Encapsulates all login-related locators and actions including
 * valid login, invalid credential handling, and locked-out user flows.
 * 
 * @author Smit Soni
 */
export class LoginPage extends BasePage {
  /* ── Locators ── */
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorCloseButton: Locator;
  readonly loginLogo: Locator;
  readonly loginCredentials: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorCloseButton = page.locator('.error-button');
    this.loginLogo = page.locator('.login_logo');
    this.loginCredentials = page.locator('#login_credentials');
  }

  /* ── Actions ── */

  /** Navigate to the login page */
  async goto(): Promise<void> {
    await this.navigate('/');
  }

  /** Perform a complete login with given credentials */
  async login(username: string, password: string): Promise<void> {
    await this.clearAndType(this.usernameInput, username);
    await this.clearAndType(this.passwordInput, password);
    await this.loginButton.click();
  }

  /** Enter username only */
  async enterUsername(username: string): Promise<void> {
    await this.clearAndType(this.usernameInput, username);
  }

  /** Enter password only */
  async enterPassword(password: string): Promise<void> {
    await this.clearAndType(this.passwordInput, password);
  }

  /** Click the login button */
  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /** Dismiss the error message */
  async dismissError(): Promise<void> {
    await this.errorCloseButton.click();
  }

  /* ── Assertions ── */

  /** Assert the login page is displayed */
  async assertLoginPageVisible(): Promise<void> {
    await expect(this.loginLogo).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  /** Assert an error message is displayed with expected text */
  async assertErrorMessage(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }

  /** Assert no error message is displayed */
  async assertNoError(): Promise<void> {
    await expect(this.errorMessage).not.toBeVisible();
  }

  /** Assert successful login (redirected to inventory page) */
  async assertLoginSuccess(): Promise<void> {
    await this.assertUrlContains('inventory');
  }

  /** Get the error message text */
  async getErrorText(): Promise<string> {
    return this.getText(this.errorMessage);
  }
}
