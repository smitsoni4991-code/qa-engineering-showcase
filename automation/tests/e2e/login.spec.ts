import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import testData from '../../fixtures/test-data.json';

/**
 * Login Flow E2E Tests
 * 
 * Validates authentication scenarios for SauceDemo including:
 * - Successful login with valid credentials
 * - Error handling for invalid/missing credentials
 * - Locked-out user flow
 * - Data-driven testing with multiple user types
 * 
 * @author Smit Soni
 */
test.describe('Login Flow', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  /* ── Positive Tests ── */

  test('TC-LOGIN-001: Should display the login page correctly', async () => {
    await loginPage.assertLoginPageVisible();
    await loginPage.assertTitle(/Swag Labs/);
  });

  test('TC-LOGIN-002: Should login successfully with valid standard_user credentials', async () => {
    const user = testData.validUsers[0];
    await loginPage.login(user.username, user.password);
    await loginPage.assertLoginSuccess();
  });

  test('TC-LOGIN-003: Should redirect to inventory page after successful login', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  /* ── Negative Tests ── */

  test('TC-LOGIN-004: Should show error for locked out user', async () => {
    const lockedUser = testData.invalidUsers.find(u => u.description === 'Locked out user');
    if (lockedUser) {
      await loginPage.login(lockedUser.username, lockedUser.password);
      await loginPage.assertErrorMessage(lockedUser.expectedError);
    }
  });

  test('TC-LOGIN-005: Should show error for invalid credentials', async () => {
    const invalidUser = testData.invalidUsers.find(u => u.description === 'Non-existent user');
    if (invalidUser) {
      await loginPage.login(invalidUser.username, invalidUser.password);
      await loginPage.assertErrorMessage(invalidUser.expectedError);
    }
  });

  test('TC-LOGIN-006: Should show error when username is empty', async () => {
    const emptyUser = testData.invalidUsers.find(u => u.description === 'Empty username');
    if (emptyUser) {
      await loginPage.login(emptyUser.username, emptyUser.password);
      await loginPage.assertErrorMessage(emptyUser.expectedError);
    }
  });

  test('TC-LOGIN-007: Should show error when password is empty', async () => {
    const emptyPass = testData.invalidUsers.find(u => u.description === 'Empty password');
    if (emptyPass) {
      await loginPage.login(emptyPass.username, emptyPass.password);
      await loginPage.assertErrorMessage(emptyPass.expectedError);
    }
  });

  /* ── Data-Driven Negative Tests ── */

  for (const invalidUser of testData.invalidUsers) {
    test(`TC-LOGIN-DDT: Should handle "${invalidUser.description}" scenario`, async () => {
      await loginPage.login(invalidUser.username, invalidUser.password);
      await loginPage.assertErrorMessage(invalidUser.expectedError);
    });
  }

  /* ── Error Dismissal ── */

  test('TC-LOGIN-008: Should dismiss error message when close button is clicked', async () => {
    await loginPage.login('', '');
    await loginPage.assertErrorMessage('Username is required');
    await loginPage.dismissError();
    await loginPage.assertNoError();
  });
});
