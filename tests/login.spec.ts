import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('OrangeHRM Login Functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // SCENARIO 1: Login Succesfully
  test('Should login successfully with valid credentials', async ({ page }) => {
    // Data Account Valid
    await loginPage.login('Admin', 'admin123');

    // Assertion
    await expect(loginPage.dashboardHeader).toBeVisible();
    await expect(page).toHaveURL(/.*\/dashboard\/index/);
  });

  // SCENARIO 2: Login with invalid credentials
  test('Should show error with invalid credentials', async () => {
    // Data Account Invalid
    await loginPage.login('Admin', 'randomWrongPassword');

    // Assertion
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Invalid credentials');
  });
});