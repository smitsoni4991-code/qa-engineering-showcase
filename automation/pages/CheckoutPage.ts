import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * CheckoutPage — Page Object for SauceDemo checkout flow.
 * 
 * Covers the entire checkout journey: customer information entry,
 * order overview validation, and order completion confirmation.
 * 
 * @author Smit Soni
 */
export class CheckoutPage extends BasePage {
  /* ── Step One: Customer Information ── */
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  /* ── Step Two: Order Overview ── */
  readonly summaryItems: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  /* ── Complete: Order Confirmation ── */
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;
  readonly ponyExpressImage: Locator;

  /* ── Shared ── */
  readonly pageTitle: Locator;

  constructor(page: Page) {
    super(page);

    // Step One
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');

    // Step Two
    this.summaryItems = page.locator('[data-test="inventory-item"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');

    // Complete
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
    this.ponyExpressImage = page.locator('[data-test="pony-express"]');

    // Shared
    this.pageTitle = page.locator('[data-test="title"]');
  }

  /* ── Step One Actions ── */

  /** Fill in the customer information form */
  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.clearAndType(this.firstNameInput, firstName);
    await this.clearAndType(this.lastNameInput, lastName);
    await this.clearAndType(this.postalCodeInput, postalCode);
  }

  /** Submit the customer information form */
  async submitCustomerInfo(): Promise<void> {
    await this.continueButton.click();
  }

  /** Complete step one: fill info and continue */
  async completeStepOne(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillCustomerInfo(firstName, lastName, postalCode);
    await this.submitCustomerInfo();
  }

  /** Cancel the checkout process */
  async cancelCheckout(): Promise<void> {
    await this.cancelButton.click();
  }

  /* ── Step Two Actions ── */

  /** Click finish to complete the order */
  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  /** Get the subtotal amount */
  async getSubtotal(): Promise<number> {
    const text = await this.subtotalLabel.textContent();
    return parseFloat(text?.replace(/[^0-9.]/g, '') ?? '0');
  }

  /** Get the tax amount */
  async getTax(): Promise<number> {
    const text = await this.taxLabel.textContent();
    return parseFloat(text?.replace(/[^0-9.]/g, '') ?? '0');
  }

  /** Get the total amount */
  async getTotal(): Promise<number> {
    const text = await this.totalLabel.textContent();
    return parseFloat(text?.replace(/[^0-9.]/g, '') ?? '0');
  }

  /** Get names of items in the order summary */
  async getSummaryItemNames(): Promise<string[]> {
    const names = await this.page.locator('[data-test="inventory-item-name"]').allTextContents();
    return names.map(name => name.trim());
  }

  /* ── Complete Page Actions ── */

  /** Navigate back to home/products page after order completion */
  async goBackHome(): Promise<void> {
    await this.backHomeButton.click();
  }

  /* ── Assertions ── */

  /** Assert checkout step one page is displayed */
  async assertStepOneVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Your Information');
    await expect(this.firstNameInput).toBeVisible();
  }

  /** Assert checkout step two (overview) is displayed */
  async assertStepTwoVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Overview');
    await expect(this.finishButton).toBeVisible();
  }

  /** Assert order completion page is displayed */
  async assertOrderComplete(): Promise<void> {
    await expect(this.completeHeader).toBeVisible();
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
    await expect(this.ponyExpressImage).toBeVisible();
  }

  /** Assert an error message is shown with expected text */
  async assertErrorMessage(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }

  /** Assert price calculations are correct (subtotal + tax = total) */
  async assertPriceCalculation(): Promise<void> {
    const subtotal = await this.getSubtotal();
    const tax = await this.getTax();
    const total = await this.getTotal();
    expect(total).toBeCloseTo(subtotal + tax, 2);
  }

  /** Assert specific items appear in the order summary */
  async assertItemsInSummary(expectedItems: string[]): Promise<void> {
    const actualItems = await this.getSummaryItemNames();
    for (const item of expectedItems) {
      expect(actualItems).toContain(item);
    }
  }
}
