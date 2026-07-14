import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { loginData, homepageData } from '../data/testData';

test.describe('Saucedemo - Pure Automation Checkout Test Suite (15 Cases)', () => {
  let homepage: HomePage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    homepage = new HomePage(page);
    checkoutPage = new CheckoutPage(page);
    
    // Đăng nhập hệ thống bằng tài khoản chuẩn trước mỗi case
    await page.goto(loginData.url.loginPage);
    await page.locator('[data-test="username"]').fill(loginData.users.standard);
    await page.locator('[data-test="password"]').fill(loginData.users.validPassword);
    await page.locator('[data-test="login-button"]').click();
  });

  test('TC-CKO-001: Verify checkout button functionality redirection from cart page', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();
    
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('TC-CKO-002: Register in Checkout: Your Information page using valid inputs', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();
    
    await expect(page).toHaveURL(/checkout-step-two\.html/);
  });

  test('TC-CKO-003: Register in Checkout: Your Information page without filling mandatory fields', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.continueButton.click();
    
    // Khẳng định xuất hiện thông báo lỗi điền tên
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
  });

  // [EXPECTED FAIL] - Bắt lỗi BUG-011 từ "Saucedemo testcase - check out.csv"
  test('TC-CKO-004: Register in Checkout: Your Information page using edge cases inputs', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    
    // Nhập dữ liệu không hợp lệ (Khoảng trắng, Emoji, Số)
    await checkoutPage.fillInformation(' ', '😁', '4561');
    await checkoutPage.continueButton.click();
    
    // Strict Assertion: Hệ thống bắt buộc phải từ chối và hiển thị thông báo lỗi phù hợp
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toHaveText(/Invalid input data format/i);
  });

  test('TC-CKO-005: Verify cancel button functionality in Checkout: Your Information page', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.cancelButtonStepOne.click();
    
    await expect(page).toHaveURL(/cart\.html/);
  });

  test('TC-CKO-006: Verify only selected items appear in checkout overview page with accurate info', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();
    
    // Kiểm tra thông tin mặt hàng hiển thị tại trang tổng quan
    await expect(checkoutPage.summaryItems).toHaveCount(1);
    await expect(checkoutPage.summaryItems.locator('.inventory_item_name')).toHaveText(homepageData.products.backpack);
  });

  // [EXPECTED FAIL] - Bắt lỗi BUG-012 từ "Saucedemo testcase - check out.csv"
  test('TC-CKO-007: Verify that shipment serial number changes when making a second order', async ({ page }) => {
    // Đơn hàng thứ 1
    await homepage.addItemToCartByName(homepageData.products.bikeLight);
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();
    const firstSerialText = await checkoutPage.shippingInfoValue.innerText();
    await checkoutPage.finishButton.click();

    // Quay lại làm đơn hàng thứ 2
    await checkoutPage.backHomeButton.click();
    await homepage.addItemToCartByName(homepageData.products.onesie);
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();
    const secondSerialText = await checkoutPage.shippingInfoValue.innerText();

    // Khẳng định số Serial đơn sau phải khác đơn trước
    expect(firstSerialText).not.toEqual(secondSerialText);
  });

  // [EXPECTED FAIL] - Bắt lỗi BUG-013 từ "Saucedemo testcase - check out.csv"
  test('TC-CKO-008: Verify delivery address functionality and input layout visibility', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    
    // Hệ thống phải tồn tại ô điền Địa chỉ giao hàng hiển thị trực quan
    await expect(checkoutPage.addressInputField).toBeVisible();
  });

  // [EXPECTED FAIL] - Bắt lỗi BUG-014 từ "Saucedemo testcase - check out.csv"
  test('TC-CKO-009: Verify payment method interactive choice functionality', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();

    // Phải có cụm Selector để người dùng chọn ví điện tử hoặc thẻ ngân hàng
    await expect(checkoutPage.paymentMethodOptions).toBeVisible();
  });

  test('TC-CKO-010: Verify total price calculation logic matches subtotal plus taxes formula', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();

    // Trích xuất số thực từ text bằng Regex
    const subtotalText = await checkoutPage.subtotalLabel.innerText();
    const taxText = await checkoutPage.taxLabel.innerText();
    const totalText = await checkoutPage.totalLabel.innerText();

    const subtotal = parseFloat(subtotalText.replace(/[^0-9.]/g, ''));
    const tax = parseFloat(taxText.replace(/[^0-9.]/g, ''));
    const total = parseFloat(totalText.replace(/[^0-9.]/g, ''));

    // Kiểm tra tính toán toán học chính xác
    expect(subtotal + tax).toBeCloseTo(total, 2);
  });

  test('TC-CKO-011: Verify cancel button functionality in checkout overview page redirects back', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();
    
    await checkoutPage.cancelButtonStepTwo.click();
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  test('TC-CKO-012: Verify finish button functionality in checkout overview page completes session', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();
    
    await checkoutPage.finishButton.click();
    await expect(page).toHaveURL(/checkout-complete\.html/);
  });

  test('TC-CKO-013: Verify success confirmation message layout in checkout complete page', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();
    await checkoutPage.finishButton.click();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('TC-CKO-014: Verify backhome button functionality in checkout complete page returns to listing', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/checkout-complete.html');
    await checkoutPage.backHomeButton.click();

    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  // [EXPECTED FAIL] - Bắt lỗi BUG-015 từ "Saucedemo testcase - check out.csv"
  test('TC-CKO-015: Verify user cannot proceed to final checkout step without adding an item to cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillInformation('Huynh', 'Hoang', '70000');
    await checkoutPage.continueButton.click();
    
    // Hệ thống bắt buộc phải chặn đứng hành vi thanh toán đơn hàng rỗng
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.finishButton).toBeDisabled();
  });
});