import { test, expect } from '@playwright/test';
import { loginData, homepageData } from '../data/testData';

test.describe('Saucedemo - Pure Automation Cart Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    // Đăng nhập hệ thống và đi tới trang giỏ hàng ban đầu
    await page.goto(loginData.url.loginPage);
    await page.locator('[data-test="username"]').fill(loginData.users.standard);
    await page.locator('[data-test="password"]').fill(loginData.users.validPassword);
    await page.locator('[data-test="login-button"]').click();
  });

  // CORE CART FUNCTIONALITY
  test('TC-CP-001: Verify that a user can add an item to the cart', async ({ page }) => {
    const addBackpackBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await addBackpackBtn.click();
    await expect(addBackpackBtn).toHaveText('Remove');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.inventory_item_name')).toHaveText(homepageData.products.backpack);
  });

  test('TC-CP-002: Verify that a user can remove an item from the cart', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();

    // Thực hiện xóa item ngay tại trang giỏ hàng (Cart Page)
    const removeBtn = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await removeBtn.click();
    
    await expect(page.locator('.cart_item')).setCount(0);
    await expect(page.locator('.shopping_cart_badge')).toBeHidden();
  });

  test('TC-CP-003: Verify that a user can proceed to checkout', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('TC-CP-004: Verify that a user can continue shopping from the cart page', async ({ page }) => {
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="continue-shopping"]').click();
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-CP-005: Verify that the cart badge count updates correctly', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  });

  // EMPTY STATE & QUANTITY LOGIC
  // [AUTOMATED BUG DETECTED] - Lỗi BUG-010: Trang giỏ hàng trống không có câu thông báo Empty Message
  test('TC-CP-006: Verify the behavior when the cart is empty', async ({ page }) => {
    await page.locator('.shopping_cart_link').click();
    
    // Đảm bảo giỏ hàng không có sản phẩm nào
    await expect(page.locator('.cart_item')).setCount(0);
    
    // Strict Assertion: Hệ thống bắt buộc phải hiển thị thông báo giỏ hàng trống
    // Kịch bản thực tế sẽ FAIL ở đây vì trang Swag Labs để trống trơn hoàn toàn, không có thông báo gì.
    const emptyStateMessage = page.locator('.cart_empty_title');
    await expect(emptyStateMessage).toBeVisible();
    await expect(emptyStateMessage).toHaveText('Your cart is empty');
  });

  test('TC-CP-007: Verify that a user can add multiple items to the cart', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    await page.locator('.shopping_cart_link').click();
    const items = page.locator('.cart_item');
    await expect(items).setCount(2);
    
    await expect(items.nth(0).locator('.inventory_item_name')).toHaveText(homepageData.products.backpack);
    await expect(items.nth(1).locator('.inventory_item_name')).toHaveText(homepageData.products.bikeLight);
  });

  test('TC-CP-008: Verify system behavior when adding the item more than one', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Trên UI, nút "Add to cart" đã đổi thành "Remove", người dùng không thể bấm thêm lần 2 từ danh mục
    const addBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(addBtn).toBeHidden(); 
    
    await page.locator('.shopping_cart_link').click();
    // Verify cột số lượng (Quantity) trong giỏ hàng là text tĩnh cố định bằng 1, không cho phép sửa đổi số lượng
    const quantityField = page.locator('.cart_quantity');
    await expect(quantityField).toHaveText('1');
  });

  // TC-CP-009: [SKIPPED] - Kiểm thử giao diện responsive trên thiết bị di động thực tế OnePlus Nord 3
  // TC-CP-010: [SKIPPED] - Kiểm thử duy trì phiên làm việc sau 30 phút bất động (Thời gian chờ quá lâu)
  // TC-CP-011: [SKIPPED] - Kiểm thử độ co giãn layout vỡ khung hình trên Desktop/Tablet/Mobile (Visual Testing)
  // TC-CP-012: [SKIPPED] - Kiểm thử căn lề thẳng hàng của Tên, Giá, Mô tả khi thay đổi kích thước cửa sổ (Visual Testing)

  // TECHNICAL STATE PERSISTENCE & SECURITY
  test('TC-CP-013: Verify that cart items data persists properly after a browser manual page refresh', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    
    await page.reload();
    await expect(page.locator('.cart_item')).setCount(1);
    await expect(page.locator('.inventory_item_name')).toHaveText(homepageData.products.backpack);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('TC-CP-014: Verify that removing an item from within the cart page updates the header cart badge instantly', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('.shopping_cart_link').click();
    
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    
    // Badge cập nhật tức thì giảm xuống còn 1 số
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('TC-CP-015: Verify that the header cart badge container disappears completely when remaining balance reaches zero inside cart view', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(page.locator('.shopping_cart_badge')).toBeHidden();
  });

  test('TC-CP-016: Verify direct deep-link access guard blockades to cart endpoint url when auth cookies are flushed', async ({ context, page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Mô phỏng hành động xóa sạch thông tin đăng nhập (Clear Session State)
    await context.clearCookies();
    await page.goto('https://www.saucedemo.com/cart.html');
    
    // Hệ thống chặn đứng truy cập trái phép và đá ngược về trang chủ Login
    await expect(page).toHaveURL(loginData.url.loginPage);
  });
});