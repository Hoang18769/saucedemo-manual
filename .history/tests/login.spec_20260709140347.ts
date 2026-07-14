import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginData } from '../data/testData';

test.describe('Saucedemo - Complete Login Functionality Test Suite', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 1: HAPPY PATH & SPECIFIC USER PROFILES
   * ---------------------------------------------------------------------------
   */

  test('TC-LP-001: Verify login with valid credentials', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LP-002: Verify login for locked out user', async () => {
    await loginPage.login(loginData.users.lockedOut, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.lockedOut);
  });

  test('TC-LP-003: Verify login for problem user', async ({ page }) => {
    await loginPage.login(loginData.users.problem, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LP-004: Verify login for performance glitch user', async ({ page }) => {
    await loginPage.login(loginData.users.performanceGlitch, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LP-005: Verify login for error user', async ({ page }) => {
    await loginPage.login(loginData.users.error, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LP-006: Verify login for visual user', async ({ page }) => {
    await loginPage.login(loginData.users.visual, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 2: CREDENTIAL VALIDATION & EDGE CASES
   * ---------------------------------------------------------------------------
   */

  test('TC-LP-007: Verify logout functionality', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    await expect(page).toHaveURL(loginData.url.loginPage);
  });

  test('TC-LP-008: Verify login with incorrect password', async () => {
    await loginPage.login(loginData.users.standard, loginData.users.invalidPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LP-009: Verify login for locked out user with incorrect password', async () => {
    await loginPage.login(loginData.users.lockedOut, loginData.users.invalidPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LP-010: Verify login without entering credentials', async () => {
    await loginPage.clickLogin();
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.usernameRequired);
  });

  test('TC-LP-011: Verify login without entering username', async () => {
    await loginPage.fillPassword(loginData.users.validPassword);
    await loginPage.clickLogin();
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.usernameRequired);
  });

  test('TC-LP-012: Verify login without entering password', async () => {
    await loginPage.fillUsername(loginData.users.standard);
    await loginPage.clickLogin();
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.passwordRequired);
  });

  test('TC-LP-013: Verify case sensitivity of login (username)', async () => {
    await loginPage.login(loginData.users.caseSensitiveUsername, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LP-014: Verify case sensitivity of login (password)', async () => {
    await loginPage.login(loginData.users.standard, loginData.users.caseSensitivePassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LP-015: Verify account lockout on multiple failed attempts', async () => {
    for (let i = 0; i < 5; i++) {
      await loginPage.login(loginData.users.standard, loginData.users.invalidPassword);
    }
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.multipleFailedAttempts);
  });

  test('TC-LP-016: Verify navigating to "https://www.saucedemo.com/inventory.html" without being logged in', async ({ page }) => {
    await page.goto(loginData.url.inventoryPage);
    await expect(page).toHaveURL(loginData.url.loginPage);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.unauthorizedAccess);
  });

  test('TC-LP-017: Verify XSS in username field', async () => {
    await loginPage.login(loginData.users.xssInjection, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LP-018: Verify login with whitespace in username and password', async () => {
    await loginPage.login(loginData.users.whitespaceSurrounding, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  /**
   * SESSION CONTROL, NAVIGATION & STATE
   */

  test('TC-LP-019: Verify click back button after logged out', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    
    await page.goBack();
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.unauthorizedAccess);
  });

  test('TC-LP-020: Verify click back button after logged in', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
    
    await page.goBack();
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  /**
   * ---------------------------------------------------------------------------
   * EXTENDED AUTOMATION CASES (Mở rộng nâng cao)
   * ---------------------------------------------------------------------------
   */

  test('TC-AUTO-EXT-001: Verify validation error when username contains internal spaces', async () => {
    await loginPage.login(loginData.users.whitespaceInternal, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-AUTO-EXT-002: Verify SQL injection (SQLi) payload mitigation in authentication fields', async () => {
    await loginPage.login(loginData.users.sqlInjection, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-AUTO-EXT-003: Verify system handling when input text exceeds standard boundary length', async () => {
    await loginPage.login(loginData.users.longInput, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-AUTO-EXT-004: Verify validation error when username contains unhandled special characters', async () => {
    await loginPage.login(loginData.users.specialChars, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-AUTO-EXT-005: Verify password text masking default state for security privacy', async ({ page }) => {
    const passwordField = page.locator('[data-test="password"]');
    await expect(passwordField).toHaveAttribute('type', 'password');
  });

  test('TC-AUTO-EXT-006: Verify placeholder text values match requirements for both input fields', async ({ page }) => {
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    await expect(usernameField).toHaveAttribute('placeholder', loginData.placeholders.username);
    await expect(passwordField).toHaveAttribute('placeholder', loginData.placeholders.password);
  });

  test('TC-AUTO-EXT-007: Verify form submission when pressing the Enter key on keyboard', async ({ page }) => {
    await loginPage.fillUsername(loginData.users.standard);
    await loginPage.fillPassword(loginData.users.validPassword);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-AUTO-EXT-008: Verify field focus traversal order using the Tab key', async ({ page }) => {
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    
    await usernameField.focus();
    await page.keyboard.press('Tab');
    await expect(passwordField).toBeFocused();
  });

  test('TC-AUTO-EXT-009: Verify continuous active session state upon manual page refresh', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await page.reload();
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-AUTO-EXT-010: Verify session synchronization when opening inventory URL in a new browser tab', async ({ context, page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    
    const newPage = await context.newPage();
    await newPage.goto(loginData.url.inventoryPage);
    await expect(newPage).toHaveURL(loginData.url.inventoryPage);
    await newPage.close();
  });
});