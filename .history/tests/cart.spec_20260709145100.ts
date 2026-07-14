import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { loginData, homepageData } from '../data/testData';

test.describe('Saucedemo - Pure Automation Cart Page Test Suite (8 Cases)', () => {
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
  test('TC-CP-006: Verify the behavior and empty state placeholder when the cart is completely empty', async () => {
    await cartPage.navigateToCart();
    await expect(cartPage.cartItems).toHaveCount(0);
    
    // Strict Assertion: Ép hệ thống phải hiển thị một câu alert/message trực quan cho khách hàng công cảm nhận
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
});