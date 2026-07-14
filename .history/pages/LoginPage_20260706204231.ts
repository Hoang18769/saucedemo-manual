import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessageContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Sử dụng thuộc tính data-test bạn vừa cung cấp từ nguồn trang
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.errorMessageContainer = page.locator('[data-test="error"]');
    
    // Nút login của SauceDemo (bổ sung để hoàn thiện luồng hành động)
    this.loginButton = page.locator('[data-test="login-button"]');
  }

  /**
   * Điều hướng trình duyệt đến trang đăng nhập SauceDemo
   */
  async navigate() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  /**
   * Thực hiện hành động điền thông tin và nhấn nút Đăng nhập
   * @param username Tên đăng nhập
   * @param password Mật khẩu
   */
  async login(username: string, password: string) {
    // Playwright .fill() sẽ tự động xóa text cũ nếu có trước khi điền
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Chỉ điền Username (phục vụ cho TC bỏ trống Password)
   */
  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  /**
   * Chỉ điền Password (phục vụ cho TC bỏ trống Username)
   */
  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  /**
   * Click trực tiếp nút Login (phục vụ các TC không điền gì bấm Login luôn)
   */
  async clickLogin() {
    await this.loginButton.click();
  }

  /**
   * Lấy toàn bộ đoạn văn bản thông báo lỗi đang hiển thị trên màn hình
   * @returns Chuỗi text thông báo lỗi (ví dụ: "Epic sadface: Username is required")
   */
  async getErrorMessageText(): Promise<string> {
    // Đợi phần tử lỗi hiển thị và lấy nội dung chữ bên trong
    return (await this.errorMessageContainer.textContent()) || '';
  }

  /**
   * Kiểm tra xem thông báo lỗi có đang hiển thị trên giao diện hay không
   */
  async isErrorMessageVisible(): Promise<boolean> {
    return await this.errorMessageContainer.isVisible();
  }
}