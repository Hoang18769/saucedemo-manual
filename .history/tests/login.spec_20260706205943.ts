import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginData } from '../data/testData';

test.describe('Saucedemo - Complete Login Functionality Test Suite (30 Cases)', () => {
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

  test('TC-LOGIN-001: Verify successful login with standard user credentials', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LOGIN-002: Verify error message when logging in as a locked out user', async () => {
    await loginPage.login(loginData.users.lockedOut, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.lockedOut);
  });

  test('TC-LOGIN-003: Verify successful login with problem user (expecting corrupted UI layout)', async ({ page }) => {
    await loginPage.login(loginData.users.problem, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LOGIN-004: Verify successful login with performance glitch user (expecting slow loading response)', async ({ page }) => {
    await loginPage.login(loginData.users.performanceGlitch, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LOGIN-005: Verify successful login with error user (expecting functional anomalies)', async ({ page }) => {
    await loginPage.login(loginData.users.error, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LOGIN-006: Verify successful login with visual user (expecting misaligned elements)', async ({ page }) => {
    await loginPage.login(loginData.users.visual, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 2: CREDENTIAL VALIDATION & EDGE CASES
   * ---------------------------------------------------------------------------
   */

  test('TC-LOGIN-007: Verify validation error when password is incorrect', async () => {
    await loginPage.login(loginData.users.standard, loginData.users.invalidPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LOGIN-008: Verify validation error for locked out user with incorrect password', async () => {
    await loginPage.login(loginData.users.lockedOut, loginData.users.invalidPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LOGIN-009: Verify validation error when submitting empty credentials', async () => {
    await loginPage.clickLogin();
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.usernameRequired);
  });

  test('TC-LOGIN-010: Verify validation error when username field is left blank', async () => {
    await loginPage.fillPassword(loginData.users.validPassword);
    await loginPage.clickLogin();
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.usernameRequired);
  });

  test('TC-LOGIN-011: Verify validation error when password field is left blank', async () => {
    await loginPage.fillUsername(loginData.users.standard);
    await loginPage.clickLogin();
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.passwordRequired);
  });

  test('TC-LOGIN-012: Verify login fails due to username case sensitivity', async () => {
    await loginPage.login(loginData.users.caseSensitiveUsername, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LOGIN-013: Verify login fails due to password case sensitivity', async () => {
    await loginPage.login(loginData.users.standard, loginData.users.caseSensitivePassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LOGIN-014: Verify validation error when username contains internal spaces', async () => {
    await loginPage.login(loginData.users.whitespaceInternal, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LOGIN-015: Verify auto-trim or validation failure when credentials have leading/trailing spaces', async () => {
    await loginPage.login(loginData.users.whitespaceSurrounding, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 3: SECURITY & BOUNDARY VULNERABILITIES
   * ---------------------------------------------------------------------------
   */

  test('TC-LOGIN-016: Verify cross-site scripting (XSS) payload mitigation in username input', async () => {
    await loginPage.login(loginData.users.xssInjection, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LOGIN-017: Verify SQL injection (SQLi) payload mitigation in authentication fields', async () => {
    await loginPage.login(loginData.users.sqlInjection, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LOGIN-018: Verify system handling when input text exceeds standard boundary length', async () => {
    await loginPage.login(loginData.users.longInput, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LOGIN-019: Verify validation error when username contains unhandled special characters', async () => {
    await loginPage.login(loginData.users.specialChars, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 4: UI/UX & ACCESSIBILITY (KEYBOARD NAVIGATION)
   * ---------------------------------------------------------------------------
   */

  test('TC-LOGIN-020: Verify password text masking default state for security privacy', async ({ page }) => {
    const passwordField = page.locator('[data-test="password"]');
    await expect(passwordField).toHaveAttribute('type', 'password');
  });

  test('TC-LOGIN-021: Verify placeholder text values match requirements for both input fields', async ({ page }) => {
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    await expect(usernameField).toHaveAttribute('placeholder', loginData.placeholders.username);
    await expect(passwordField).toHaveAttribute('placeholder', loginData.placeholders.password);
  });

  test('TC-LOGIN-022: Verify form submission when pressing the Enter key on keyboard', async ({ page }) => {
    await loginPage.fillUsername(loginData.users.standard);
    await loginPage.fillPassword(loginData.users.validPassword);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LOGIN-023: Verify field focus traversal order using the Tab key', async ({ page }) => {
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    
    await usernameField.focus();
    await page.keyboard.press('Tab');
    await expect(passwordField).toBeFocused();
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 5: SESSION CONTROL, NAVIGATION & STATE
   * ---------------------------------------------------------------------------
   */

  test('TC-LOGIN-024: Verify secure access restriction when navigating directly to protected page', async ({ page }) => {
    await page.goto(loginData.url.inventoryPage);
    await expect(page).toHaveURL(loginData.url.loginPage);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.unauthorizedAccess);
  });

  test('TC-LOGIN-025: Verify continuous active session state upon manual page refresh', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await page.reload();
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LOGIN-026: Verify session synchronization when opening inventory URL in a new browser tab', async ({ context, page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    
    const newPage = await context.newPage();
    await newPage.goto(loginData.url.inventoryPage);
    await expect(newPage).toHaveURL(loginData.url.inventoryPage);
    await newPage.close();
  });

  test('TC-LOGIN-027: Verify comprehensive user logout procedure via the sidebar navigation drawer', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    await expect(page).toHaveURL(loginData.url.loginPage);
  });

  test('TC-LOGIN-028: Verify browser back button prevents access to protected area post-logout', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    
    await page.goBack();
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.unauthorizedAccess);
  });

  test('TC-LOGIN-029: Verify browser back button behavior immediately after a successful login', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
    
    await page.goBack();
    // Expected behavior varies based on application design; verifying if session holds
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-LOGIN-030: Verify brute-force defense account lockout threshold after multiple failed login attempts', async () => {
    for (let i = 0; i < 5; i++) {
      await loginPage.login(loginData.users.standard, loginData.users.invalidPassword);
    }
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.multipleFailedAttempts);
  });
});