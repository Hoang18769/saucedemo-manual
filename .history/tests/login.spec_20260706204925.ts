import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginData } from '../data/testData';

test.describe('Saucedemo - Toàn bộ kịch bản kiểm thử chức năng Đăng nhập', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  /**
   * NHÓM 1: KIỂM THỬ CÁC LOẠI TÀI KHOẢN ĐẶC TRƯNG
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
    // Lưu ý: Tài khoản này đăng nhập thành công nhưng UI hiển thị ảnh lỗi (Bugs có chủ đích của trang web)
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
   * NHÓM 2: KIỂM THỬ TÍNH HỢP LỆ VÀ BẢO MẬT CỦA DỮ LIỆU ĐẦU VÀO
   */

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

  test('TC-LP-017: Verify XSS in username field', async () => {
    await loginPage.login(loginData.users.xssUsername, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  test('TC-LP-018: Verify login with whitespace in username and password', async () => {
    await loginPage.login(loginData.users.whitespaceUsername, loginData.users.validPassword);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.wrongCredentials);
  });

  /**
   * NHÓM 3: LUỒNG ĐIỀU HƯỚNG, TRẠNG THÁI VÀ LOGOUT (NÂNG CAO)
   */

  test('TC-LP-007: Verify logout functionality', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    
    // Thao tác với Sidebar Menu để Logout công khai trên trang kho hàng
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    
    await expect(page).toHaveURL(loginData.url.loginPage);
  });

  test('TC-LP-015: Verify account lockout on multiple failed attempts', async () => {
    // Thực hiện vòng lặp đăng nhập lỗi 5 lần liên tiếp
    for (let i = 0; i < 5; i++) {
      await loginPage.login(loginData.users.standard, loginData.users.invalidPassword);
    }
    const errorMsg = await loginPage.getErrorMessageText();
    // Chú ý: Test case này sẽ FAIL đúng theo thực tế ghi nhận của bạn trong file CSV (Hệ thống không khóa tài khoản)
    expect(errorMsg).toContain(loginData.errors.multipleFailedAttempts);
  });

  test('TC-LP-016: Verify navigating to inventory without being logged in', async ({ page }) => {
    // Chuyển hướng thẳng tới trang kho hàng không qua login hành động
    await page.goto(loginData.url.inventoryPage);
    
    // Kiểm tra hệ thống tự đá về trang login kèm thông báo chặn quyền
    await expect(page).toHaveURL(loginData.url.loginPage);
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.unauthorizedAccess);
  });

  test('TC-LP-019: Verify click back button after logged out', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    
    // Nhấn nút quay lại (Back) của trình duyệt
    await page.goBack();
    
    // Đảm bảo không cho phép truy cập lại và hiển thị cảnh báo yêu cầu login
    const errorMsg = await loginPage.getErrorMessageText();
    expect(errorMsg).toContain(loginData.errors.unauthorizedAccess);
  });

  test('TC-LP-020: Verify click back button after logged in', async ({ page }) => {
    await loginPage.login(loginData.users.standard, loginData.users.validPassword);
    await expect(page).toHaveURL(loginData.url.inventoryPage);
    
    // Nhấn nút quay lại (Back) của trình duyệt sau khi đăng nhập thành công
    await page.goBack();
    
    // Kiểm tra xem trang web phản hồi có đúng kỳ vọng hay bị lỗi đẩy ra màn hình trống (Ghi chú CSV: FAIL)
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });
});