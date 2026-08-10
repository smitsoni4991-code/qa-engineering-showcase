import { Page } from '@playwright/test';

/**
 * Utility helpers for test automation framework.
 * 
 * Provides reusable functions for common operations like
 * login shortcuts, date formatting, and test data generation.
 * 
 * @author Smit Soni
 */

/** Standard credentials for quick login */
export const STANDARD_USER = {
  username: 'standard_user',
  password: 'secret_sauce',
};

/** Performance user (simulates slow responses) */
export const PERFORMANCE_USER = {
  username: 'performance_glitch_user',
  password: 'secret_sauce',
};

/**
 * Quick login helper — performs login and navigates to inventory.
 * Use this in test setup (beforeEach) to skip login for non-login tests.
 */
export async function quickLogin(
  page: Page,
  username: string = STANDARD_USER.username,
  password: string = STANDARD_USER.password
): Promise<void> {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
  await page.waitForURL('**/inventory.html');
}

/**
 * Generate a unique test identifier for data isolation.
 */
export function generateTestId(): string {
  return `test-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}

/**
 * Format a date for display in reports.
 */
export function formatDate(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

/**
 * Calculate expected total from product prices with tax.
 * SauceDemo uses ~8% tax rate.
 */
export function calculateExpectedTotal(prices: number[]): {
  subtotal: number;
  tax: number;
  total: number;
} {
  const subtotal = prices.reduce((sum, price) => sum + price, 0);
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;
  return { subtotal, tax, total };
}

/**
 * Retry a function with exponential backoff.
 * Useful for flaky network operations in tests.
 */
export async function retry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delayMs: number = 1000
): Promise<T> {
  let lastError: Error | undefined;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
      }
    }
  }
  throw lastError;
}
