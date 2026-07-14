import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { loginData, homepageData } from '../data/testData';

test.describe('Saucedemo - Pure Automation Cart Page Test Suite', () => {
  let homepage: HomePage;
  let cartPage: CartPage;

  // Thực hiện đăng nhập và thiết lập Page Object trước mỗi case
  test.beforeEach(async ({ page }) => {
    homepage = new HomePage(page);
    cartPage = new CartPage(page);
    
    await page.goto(loginData.url.loginPage);
    await page.locator('[data-test="username"]').fill(loginData.users.standard);
    await page.locator('[data-test="password"]').fill(loginData.users.validPassword);
    await page.locator('[data-test="login-button"]').click();
  });

  // =========================================================================
  // MAPPED FROM MANUAL CASES (KEEPING ORIGINAL ID ORDER)
  // =========================================================================

  test('TC-CP-001: Verify that a user can add an item to the cart and see it on cart page', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await cartPage.navigateToCart();
    
    // Kiểm tra sản phẩm xuất hiện trong trang Giỏ hàng công khai
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItemNames.first()).toHaveText(homepageData.products.backpack);
  });

  test('TC-CP-002: Verify that a user can remove an item from the cart page directly', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await cartPage.navigateToCart();
    
    // Tiến hành xóa trực tiếp từ trang giỏ hàng
    await cartPage.removeItemFromCartByIndex(0);
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toBeHidden();
  });

  test('TC-CP-003: Verify that a user can proceed to checkout information workflow', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await cartPage.navigateToCart();
    await cartPage.checkoutButton.click();
    
    // Kiểm tra chuyển hướng chuẩn xác sang bước nhập thông tin thanh toán
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('TC-CP-004: Verify that a user can continue shopping from the cart page back to inventory site', async ({ page }) => {
    await cartPage.navigateToCart();
    await cartPage.continueShoppingButton.click();
    
    // Hệ thống phải đá ngược user về lại trang danh sách sản phẩm chính
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-CP-005: Verify that the cart badge count updates dynamically on header UI', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(cartPage.cartBadge).toHaveText('1');
    
    await cartPage.navigateToCart();
    await cartPage.removeItemFromCartByIndex(0);
    await expect(cartPage.cartBadge).toBeHidden();
  });

  // [EXPECTED FAIL] - Bắt lỗi BUG-010: Hệ thống hoàn toàn trống trơn, không có câu thông báo khi giỏ hàng trống
  test(.fail'TC-CP-006: Verify the behavior and empty state placeholder when the cart is completely empty', async () => {
    await cartPage.navigateToCart();
    await expect(cartPage.cartItems).toHaveCount(0);
    
    // Strict Assertion: Ép hệ thống phải hiển thị một câu alert/message trực quan cho khách hàng cảm nhận
    // Case này chắc chắn sẽ FAIL (Timeout) vì thực tế giao diện Saucedemo bỏ trắng hoàn toàn, không có element này
    await expect(cartPage.emptyStateContainer).toBeVisible();
    await expect(cartPage.emptyStateContainer).toHaveText(/Your cart is empty/i);
  });

  test('TC-CP-007: Verify that a user can add multiple items to the cart simultaneously', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await homepage.addItemToCartByName(homepageData.products.bikeLight);
    
    await cartPage.navigateToCart();
    await expect(cartPage.cartItems).toHaveCount(2);
    
    const names = await cartPage.cartItemNames.allInnerTexts();
    expect(names).toContain(homepageData.products.backpack);
    expect(names).toContain(homepageData.products.bikeLight);
  });

  test('TC-CP-008: Verify system behavior prevents product duplication and holds no quantity selector', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    
    // Thử nghiệm click lại (nút lúc này là Remove trên Homepage) để chứng minh không thể tăng số lượng lên 2 cho cùng 1 sản phẩm
    const homepageItemButton = homepage.productItems.first().locator('button');
    await expect(homepageItemButton).toHaveText('Remove');
    
    await cartPage.navigateToCart();
    // Khẳng định ô hiển thị số lượng là chuỗi văn bản text tĩnh '1', không phải một ô input spin-box thay đổi được số lượng
    const quantityLabel = cartPage.cartItems.first().locator('.cart_quantity');
    await expect(quantityLabel).toHaveText('1');
  });

  // TC-CP-009: [SKIPPED] - Kiểm thử trên thiết bị di động thực tế (Yêu cầu cấu hình Mobile Emulation môi trường)
  // TC-CP-010: [SKIPPED] - Kiểm thử duy trì phiên làm việc sau 30 phút bất động (Thời gian chờ quá lâu cho kịch bản CI/CD)
  // TC-CP-011: [SKIPPED] - Kiểm thử độ co giãn vỡ khung hình trên các kích thước màn hình (Yêu cầu Visual Testing)
  // TC-CP-012: [SKIPPED] - Kiểm thử căn lề thẳng hàng của Tên, Giá, Mô tả khi thay đổi kích thước (Yêu cầu Visual Testing)

  // =========================================================================
  // CONTINUOUS SEQUENTIAL NUMBERING FOR ADDITIONAL TECHNICAL CASES
  // =========================================================================

  test('TC-CP-013: Verify that cart items data persists properly after a browser manual page refresh', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await cartPage.navigateToCart();
    
    await page.reload();
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItemNames.first()).toHaveText(homepageData.products.backpack);
    await expect(cartPage.cartBadge).toHaveText('1');
  });

  test('TC-CP-014: Verify that removing an item from within the cart page updates the header cart badge instantly', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await homepage.addItemToCartByName(homepageData.products.bikeLight);
    await cartPage.navigateToCart();
    
    await expect(cartPage.cartBadge).toHaveText('2');
    await cartPage.removeItemFromCartByIndex(0);
    
    // Badge giỏ hàng cập nhật tức thì giảm xuống còn 1 số ngay lập tức
    await expect(cartPage.cartBadge).toHaveText('1');
  });

  test('TC-CP-015: Verify that the header cart badge container disappears completely when remaining balance reaches zero inside cart view', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await cartPage.navigateToCart();
    
    await cartPage.removeItemFromCartByIndex(0);
    await expect(cartPage.cartBadge).toBeHidden();
  });

  test('TC-CP-016: Verify direct deep-link access guard blockades to cart endpoint url when auth cookies are flushed', async ({ context, page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    
    // Mô phỏng hành động xóa sạch phiên đăng nhập (Clear Session Cookies)
    await context.clearCookies();
    await page.goto('https://www.saucedemo.com/cart.html');
    
    // Kiểm tra hệ thống chặn đứng và đá ngược user về lại trang Login chủ
    await expect(page).toHaveURL(loginData.url.loginPage);
  });
});