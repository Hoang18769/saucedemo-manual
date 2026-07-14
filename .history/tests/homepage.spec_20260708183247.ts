import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { loginData, homepageData } from '../data/testData';

test.describe('Saucedemo - Pure Automation Homepage Test Suite (26 Cases)', () => {
  let homepage: HomePage;

  // Tự động đăng nhập bằng tài khoản tiêu chuẩn trước mỗi test case
  test.beforeEach(async ({ page }) => {
    homepage = new HomePage(page);
    await page.goto(loginData.url.loginPage);
    await page.locator('[data-test="username"]').fill(loginData.users.standard);
    await page.locator('[data-test="password"]').fill(loginData.users.validPassword);
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  /**
   * ---------------------------------------------------------------------------
   * DANH MỤC 1: XÁC THỰC THÔNG TIN SẢN PHẨM PHÍA HẬU ĐÀI (DATA PATTERN VERIFICATION)
   * ---------------------------------------------------------------------------
   */

  // [AUTOMATED BUG DETECTED] - Phát hiện lỗi áo đỏ: Tên không bắt đầu bằng "Sauce Labs"
  test('TC-HP-001: Verify that each product displays the correct prefix name format', async () => {
    const names = await homepage.getAllProductNames();
    expect(names.length).toBe(homepageData.expectedProductCount);
    
    // Kiểm tra nghiêm ngặt: Tất cả sản phẩm bắt đầu bằng "Sauce Labs" -> Sẽ FAIL ở chiếc áo đỏ
    for (const name of names) {
      expect(name.startsWith('Sauce Labs')).toBe(true);
    }
  });

  test('TC-HP-002: Verify that each product displays the correct dynamic price format', async () => {
    const priceLocators = await homepage.productPrices.all();
    for (const priceLocator of priceLocators) {
      const priceText = await priceLocator.innerText();
      // Định dạng chuẩn bắt buộc: $XX.XX
      expect(priceText).toMatch(/^\$\d+\.\d{2}$/);
    }
  });

  /**
   * ---------------------------------------------------------------------------
   * DANH MỤC 2: THUẬT TOÁN BỘ LỌC SẮP XẾP (SORTING ALGORITHMS)
   * ---------------------------------------------------------------------------
   */

  test('TC-HP-003: Verify Name (A to Z) sorting catalog logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.az);
    const names = await homepage.getAllProductNames();
    const sortedNames = [...names].sort();
    expect(names).toEqual(sortedNames);
  });

  test('TC-HP-004: Verify Name (Z to A) sorting catalog logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.za);
    const names = await homepage.getAllProductNames();
    const sortedNames = [...names].sort().reverse();
    expect(names).toEqual(sortedNames);
  });

  test('TC-HP-005: Verify Price (low to high) sorting numeric logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.lohi);
    const prices = await homepage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  });

  test('TC-HP-006: Verify Price (high to low) sorting numeric logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.hilo);
    const prices = await homepage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedPrices);
  });

  // [AUTOMATED BUG DETECTED] - Phát hiện lỗi mất trạng thái bộ lọc: Tự động reset về A-Z sau khi F5
  test('TC-HP-007: Verify applied custom sorting filter persists upon browser manual page refresh', async ({ page }) => {
    await homepage.selectSortOption(homepageData.sortOptions.hilo);
    const pricesBefore = await homepage.getAllProductPrices();
    
    await page.reload();
    const pricesAfter = await homepage.getAllProductPrices();
    // Đối chiếu mảng: Trạng thái sắp xếp bắt buộc phải giữ nguyên -> Sẽ FAIL thực tế vì hệ thống tự reset
    expect(pricesBefore).toEqual(pricesAfter);
  });

  /**
   * ---------------------------------------------------------------------------
   * DANH MỤC 3: TƯƠNG TÁC GIỎ HÀNG THUẦN CHỨC NĂNG (CORE CART ACTIONS)
   * ---------------------------------------------------------------------------
   */

  test('TC-HP-008: Verify structural functionality of Add to Cart action trigger button', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toHaveText('1');
    
    const itemContainer = page.locator('.inventory_item', { hasText: homepageData.products.backpack });
    await expect(itemContainer.locator('button')).toHaveText('Remove');
  });

  test('TC-HP-009: Verify functionality of dynamic Remove button inside item container', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await homepage.removeItemFromCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toBeHidden();
    
    const itemContainer = page.locator('.inventory_item', { hasText: homepageData.products.backpack });
    await expect(itemContainer.locator('button')).toHaveText('Add to cart');
  });

  test('TC-HP-010: Verify navigation redirection flow via header shopping cart icon click', async ({ page }) => {
    await homepage.cartLink.click();
    await expect(page).toHaveURL(/cart\.html/);
  });

  test('TC-HP-011: Verify shopping cart badge counter increments sequentially across multi-item additions', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toHaveText('1');
    await homepage.addItemToCartByName(homepageData.products.bikeLight);
    await expect(homepage.cartBadge).toHaveText('2');
  });

  test('TC-HP-012: Verify shopping cart badge container disappears completely when remaining balance reaches zero', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toBeVisible();
    await homepage.removeItemFromCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toBeHidden();
  });

  /**
   * ---------------------------------------------------------------------------
   * DANH MỤC 4: THANH ĐIỀU HƯỚNG BÊN SIDEBAR (NAVIGATION DRAWER UI & LOGOUT)
   * ---------------------------------------------------------------------------
   */

  test('TC-HP-013: Verify toggle open behavior triggers of burger navigation menu component', async () => {
    await homepage.openSidebar();
    await expect(homepage.allItemsLink).toBeVisible();
    await expect(homepage.aboutLink).toBeVisible();
    await expect(homepage.logoutLink).toBeVisible();
    await expect(homepage.resetStateLink).toBeVisible();
  });

  test('TC-HP-014: Verify interactive routing functionality of side menu item link About', async ({ page }) => {
    await homepage.openSidebar();
    await homepage.aboutLink.click();
    await expect(page).toHaveURL(homepageData.aboutUrl);
  });

  test('TC-HP-015: Verify session termination cleanup procedure via sidebar Logout execution', async ({ page }) => {
    await homepage.openSidebar();
    await homepage.logoutLink.click();
    await expect(page).toHaveURL(loginData.url.loginPage);
  });

  test('TC-HP-016: Verify data rollback functionality of app state via sidebar Reset App State selection', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toHaveText('1');
    
    await homepage.openSidebar();
    await homepage.resetStateLink.click();
    await expect(homepage.cartBadge).toBeHidden();
  });

  test('TC-HP-017: Verify toggle close capability of open sidebar navigation view via cross dismiss button', async () => {
    await homepage.openSidebar();
    await homepage.closeSidebar();
    await expect(homepage.allItemsLink).toBeHidden();
  });

  /**
   * ---------------------------------------------------------------------------
   * DANH MỤC 5: ĐIỀU HƯỚNG TRANG CHI TIẾT, FOOTER VÀ BẢO MẬT COOKIE (ADVANCED)
   * ---------------------------------------------------------------------------
   */

  test('TC-HP-018: Verify navigation link redirection path to individual Product Detail Pages (PDP)', async ({ page }) => {
    await page.locator('.inventory_item_name', { hasText: homepageData.products.backpack }).click();
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.locator('.inventory_details_name')).toHaveText(homepageData.products.backpack);
  });

// [AUTOMATED BUG DETECTED] - Lỗi tài khoản error_user: Thêm vào giỏ hàng thành công, nhưng nút Remove bị đơ không phản hồi
  test('TC-HP-019: Verify interactive element responsiveness and click tolerance filters under restricted profiles', async ({ page }) => {
    // 1. Đăng xuất khỏi tài khoản standard_user hiện tại
    await homepage.openSidebar();
    await homepage.logoutLink.click();
    
    // 2. Đăng nhập lại bằng tài khoản dính lỗi hệ thống (error_user)
    await page.locator('[data-test="username"]').fill(loginData.users.error);
    await page.locator('[data-test="password"]').fill(loginData.users.validPassword);
    await page.locator('[data-test="login-button"]').click();
    
    const itemContainer = page.locator('.inventory_item', { hasText: homepageData.products.backpack });
    const actionButton = itemContainer.locator('button');

    // 3. Thực hiện THÊM sản phẩm vào giỏ hàng (Hành động này THÀNH CÔNG)
    await actionButton.click();
    
    // Xác nhận đã ADD thành công: Nút chuyển thành 'Remove' và Badge giỏ hàng hiện số '1'
    await expect(actionButton).toHaveText('Remove');
    await expect(homepage.cartBadge).toHaveText('1');
    
    // 4. Thực hiện bấm nút 'Remove' để xóa khỏi giỏ hàng (Hành động này sẽ THẤT BẠI)
    await actionButton.click();
    
    // Strict Assertion: Ép kiểm tra xem nút bấm có chuyển ngược về trạng thái ban đầu hay không
    // Kịch bản sẽ FAIL tại đây (Timeout) vì trên thực tế nút Remove của error_user bị đơ, chữ vẫn giữ nguyên là "Remove"
    await expect(actionButton).toHaveText('Add to cart');
  });

  test('TC-HP-020: Verify persistent shopping cart checkout state consistency upon returning back from PDP view', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.locator('.inventory_item_name', { hasText: homepageData.products.backpack }).click();
    await page.goBack();
    
    await expect(homepage.cartBadge).toHaveText('1');
  });

  test('TC-HP-021: Verify UI data state syncing immediately flushes current cart badge views without hard refreshes', async () => {
    await homepage.addItemToCartByName(homepageData.products.onesie);
    await homepage.openSidebar();
    await homepage.resetStateLink.click();
    await expect(homepage.cartBadge).toBeHidden();
  });

  test('TC-HP-022: Verify footer Twitter social hyperlink destination anchor targeting parameters', async () => {
    const href = await homepage.twitterLink.getAttribute('href');
    expect(href).toBe(homepageData.socialLinks.twitter);
  });

  test('TC-HP-023: Verify footer Facebook social hyperlink destination anchor targeting parameters', async () => {
    const href = await homepage.facebookLink.getAttribute('href');
    expect(href).toBe(homepageData.socialLinks.facebook);
  });

  test('TC-HP-024: Verify footer LinkedIn social hyperlink destination anchor targeting parameters', async () => {
    const href = await homepage.linkedinLink.getAttribute('href');
    expect(href).toBe(homepageData.socialLinks.linkedin);
  });

  test('TC-HP-025: Verify accuracy of global corporate layout footer copyright notation and year metadata', async () => {
    const copyrightText = await homepage.footerCopyright.innerText();
    expect(copyrightText).toContain('Sauce Labs');
    expect(copyrightText).toContain('2026'); 
  });

  test('TC-HP-026: Verify framework route guard security defense blockades deep links when cookies are flushed', async ({ context, page }) => {
    await context.clearCookies();
    await homepage.navigate();
    // Chặn đứng truy cập trái phép và đá văng về trang Login
    await expect(page).toHaveURL(loginData.url.loginPage);
  });
});