import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { loginData, homepageData } from '../data/testData';

test.describe('Saucedemo - Pure Automation Homepage Test Suite', () => {
  let homepage: HomePage;

  test.beforeEach(async ({ page }) => {
    homepage = new HomePage(page);
    await page.goto(loginData.url.loginPage);
    await page.locator('[data-test="username"]').fill(loginData.users.standard);
    await page.locator('[data-test="password"]').fill(loginData.users.validPassword);
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(loginData.url.inventoryPage);
  });

  // =========================================================================
  // MAPPED FROM MANUAL CASES (KEEPING ORIGINAL ID ORDER)
  // =========================================================================

  // [AUTOMATED BUG DETECTED] - Phát hiện lỗi áo đỏ: Tên không bắt đầu bằng "Sauce Labs"
  test.fail('TC-HP-001: Verify that each product displays the correct prefix name format', async () => {
    const names = await homepage.getAllProductNames();
    expect(names.length).toBe(homepageData.expectedProductCount);
    
    for (const name of names) {
      expect(name.startsWith('Sauce Labs')).toBe(true);
    }
  });

  test('TC-HP-002: Verify that each product displays the correct dynamic price format', async () => {
    const priceLocators = await homepage.productPrices.all();
    for (const priceLocator of priceLocators) {
      const priceText = await priceLocator.innerText();
      expect(priceText).toMatch(/^\$\d+\.\d{2}$/);
    }
  });

  // TC-HP-003: [SKIPPED] - Không đưa vào script do check lỗi ngữ nghĩa/chính tả mô tả sản phẩm

  test('TC-HP-004: Verify Name (A to Z) sorting catalog logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.az);
    const names = await homepage.getAllProductNames();
    const sortedNames = [...names].sort();
    expect(names).toEqual(sortedNames);
  });

  test('TC-HP-005: Verify Name (Z to A) sorting catalog logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.za);
    const names = await homepage.getAllProductNames();
    const sortedNames = [...names].sort().reverse();
    expect(names).toEqual(sortedNames);
  });

  test('TC-HP-006: Verify Price (low to high) sorting numeric logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.lohi);
    const prices = await homepage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  });

  test('TC-HP-007: Verify Price (high to low) sorting numeric logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.hilo);
    const prices = await homepage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedPrices);
  });

  // [AUTOMATED BUG DETECTED] - Phát hiện lỗi mất trạng thái bộ lọc khi F5
  test.fail('TC-HP-008: Verify applied custom sorting filter persists upon browser manual page refresh', async ({ page }) => {
    await homepage.selectSortOption(homepageData.sortOptions.hilo);
    const pricesBefore = await homepage.getAllProductPrices();
    
    await page.reload();
    const pricesAfter = await homepage.getAllProductPrices();
    expect(pricesBefore).toEqual(pricesAfter);
  });

  test('TC-HP-009: Verify navigation link redirection path to individual Product Detail Pages (PDP)', async ({ page }) => {
    await page.locator('.inventory_item_name', { hasText: homepageData.products.backpack }).click();
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.locator('.inventory_details_name')).toHaveText(homepageData.products.backpack);
  });

  test('TC-HP-010: Verify structural functionality of Add to Cart action trigger button', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toHaveText('1');
    
    const itemContainer = page.locator('.inventory_item', { hasText: homepageData.products.backpack });
    await expect(itemContainer.locator('button')).toHaveText('Remove');
  });

  test('TC-HP-011: Verify functionality of dynamic Remove button inside item container', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await homepage.removeItemFromCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toBeHidden();
    
    const itemContainer = page.locator('.inventory_item', { hasText: homepageData.products.backpack });
    await expect(itemContainer.locator('button')).toHaveText('Add to cart');
  });

  test('TC-HP-012: Verify toggle open behavior triggers of burger navigation menu component', async () => {
    await homepage.openSidebar();
    await expect(homepage.allItemsLink).toBeVisible();
    await expect(homepage.aboutLink).toBeVisible();
    await expect(homepage.logoutLink).toBeVisible();
    await expect(homepage.resetStateLink).toBeVisible();
  });

  // TC-HP-013: [SKIPPED] - Nút "All Items" bị đơ không phản hồi (UI bug) nên loại khỏi script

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

  test('TC-HP-017: Verify navigation redirection flow via header shopping cart icon click', async ({ page }) => {
    await homepage.cartLink.click();
    await expect(page).toHaveURL(/cart\.html/);
  });

  // TC-HP-018: [SKIPPED] - Lỗi hiển thị sai hình ảnh con chó (Yêu cầu Visual testing/src check)
  // TC-HP-019: [SKIPPED] - Lỗi vỡ layout/lệch nút bấm (Yêu cầu Visual regression testing)

  // [AUTOMATED BUG DETECTED] - Lỗi tài khoản error_user: Nút Remove bị đơ khi click lần 2
  test.fail('TC-HP-020: Verify interactive element responsiveness and click tolerance filters under restricted profiles', async ({ page }) => {
    await homepage.openSidebar();
    await homepage.logoutLink.click();
    
    await page.locator('[data-test="username"]').fill(loginData.users.error);
    await page.locator('[data-test="password"]').fill(loginData.users.validPassword);
    await page.locator('[data-test="login-button"]').click();
    
    const itemContainer = page.locator('.inventory_item', { hasText: homepageData.products.backpack });
    const actionButton = itemContainer.locator('button');

    await actionButton.click();
    await expect(actionButton).toHaveText('Remove');
    await expect(homepage.cartBadge).toHaveText('1');
    
    await actionButton.click();
    await expect(actionButton).toHaveText('Add to cart');
  });

  // =========================================================================
  // CONTINUOUS SEQUENTIAL NUMBERING FOR ADDITIONAL TECHNICAL CASES
  // =========================================================================

  test('TC-HP-021: Verify shopping cart badge counter increments sequentially across multi-item additions', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toHaveText('1');
    await homepage.addItemToCartByName(homepageData.products.bikeLight);
    await expect(homepage.cartBadge).toHaveText('2');
  });

  test('TC-HP-022: Verify shopping cart badge container disappears completely when remaining balance reaches zero', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toBeVisible();
    await homepage.removeItemFromCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toBeHidden();
  });

  test('TC-HP-023: Verify toggle close capability of open sidebar navigation view via cross dismiss button', async () => {
    await homepage.openSidebar();
    await homepage.closeSidebar();
    await expect(homepage.allItemsLink).toBeHidden();
  });

  test('TC-HP-024: Verify persistent shopping cart checkout state consistency upon returning back from PDP view', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await page.locator('.inventory_item_name', { hasText: homepageData.products.backpack }).click();
    await page.goBack();
    await expect(homepage.cartBadge).toHaveText('1');
  });

  test('TC-HP-025: Verify UI data state syncing immediately flushes current cart badge views without hard refreshes', async () => {
    await homepage.addItemToCartByName(homepageData.products.onesie);
    await homepage.openSidebar();
    await homepage.resetStateLink.click();
    await expect(homepage.cartBadge).toBeHidden();
  });

  test('TC-HP-026: Verify footer Twitter social hyperlink destination anchor targeting parameters', async () => {
    const href = await homepage.twitterLink.getAttribute('href');
    expect(href).toBe(homepageData.socialLinks.twitter);
  });

  test('TC-HP-027: Verify footer Facebook social hyperlink destination anchor targeting parameters', async () => {
    const href = await homepage.facebookLink.getAttribute('href');
    expect(href).toBe(homepageData.socialLinks.facebook);
  });

  test('TC-HP-028: Verify footer LinkedIn social hyperlink destination anchor targeting parameters', async () => {
    const href = await homepage.linkedinLink.getAttribute('href');
    expect(href).toBe(homepageData.socialLinks.linkedin);
  });

  test('TC-HP-029: Verify accuracy of global corporate layout footer copyright notation and year metadata', async () => {
    const copyrightText = await homepage.footerCopyright.innerText();
    expect(copyrightText).toContain('Sauce Labs');
    expect(copyrightText).toContain('2026'); 
  });

  test('TC-HP-030: Verify framework route guard security defense blockades deep links when cookies are flushed', async ({ context, page }) => {
    await context.clearCookies();
    await homepage.navigate();
    await expect(page).toHaveURL(loginData.url.loginPage);
  });
});