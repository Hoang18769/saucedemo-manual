import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { loginData, homepageData } from '../data/testData';

test.describe('Saucedemo - Strict Homepage & Inventory Functionality Test Suite (30 Cases)', () => {
  let homepage: HomePage;

  // Automate authentication step before execution of each inventory test case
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
   * CATEGORY 1: PRODUCT INFORMATION & UI LAYOUT VALIDATION (STRICT ASSERTIONS)
   * ---------------------------------------------------------------------------
   */

  // [EXPECTED FAIL] - Triggers defect from CSV: Red T-shirt naming format does not start with "Sauce Labs"
  test('TC-HP-001: Verify that each product displays the correct prefix name format', async () => {
    const names = await homepage.getAllProductNames();
    expect(names.length).toBe(homepageData.expectedProductCount);
    
    // Strict check: Every single item must start with "Sauce Labs"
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

  // [EXPECTED FAIL] - Triggers defect from CSV: Backpack description contains unknown syntax "carry.allTheThings()"
  test('TC-HP-003: Verify that each product description details contain no language or syntax mistakes', async () => {
    const descriptions = await homepage.productDescriptions.allInnerTexts();
    for (const desc of descriptions) {
      // Strict check: Standard English description must not contain raw programming syntax text
      expect(desc).not.toContain('carry.allTheThings()');
    }
  });

  // [EXPECTED FAIL] - Triggers defect from CSV: Incorrect placeholder/dog images loaded instead of actual product assets under specific states
  test('TC-HP-004: Verify the visual accuracy and path validity of rendered product images', async () => {
    const images = homepage.productImages;
    const count = await images.count();
    
    for (let i = 0; i < count; i++) {
      const src = await images.nth(i).getAttribute('src');
      // Strict check: The image asset source path must match standard dynamic item identifiers, not fallbacks
      expect(src).not.toContain('sl-404.jpg');
    }
  });

  // [EXPECTED FAIL] - Triggers defect from CSV: Disrupted layout boundaries and misaligned button positioning
  test('TC-HP-005: Verify UI layout alignment structural integrity of the product display grid', async ({ page }) => {
    const firstButton = page.locator('.inventory_item button').first();
    // Strict layout check: Verifying absolute standard alignment properties
    await expect(firstButton).toHaveCSS('text-align', 'center');
    await expect(homepage.productItems.first()).toHaveCSS('flex-direction', 'row'); 
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 2: PRODUCT SORTING FILTER ALGORITHMS
   * ---------------------------------------------------------------------------
   */

  test('TC-HP-006: Verify Name (A to Z) sorting catalog logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.az);
    const names = await homepage.getAllProductNames();
    const sortedNames = [...names].sort();
    expect(names).toEqual(sortedNames);
  });

  test('TC-HP-007: Verify Name (Z to A) sorting catalog logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.za);
    const names = await homepage.getAllProductNames();
    const sortedNames = [...names].sort().reverse();
    expect(names).toEqual(sortedNames);
  });

  test('TC-HP-008: Verify Price (low to high) sorting numeric logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.lohi);
    const prices = await homepage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  });

  test('TC-HP-009: Verify Price (high to low) sorting numeric logic', async () => {
    await homepage.selectSortOption(homepageData.sortOptions.hilo);
    const prices = await homepage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedPrices);
  });

  // [EXPECTED FAIL] - Triggers defect from CSV: Applied sorting order resets back to default (A-Z) on F5 refresh
  test('TC-HP-010: Verify applied custom sorting filter persists upon browser manual page refresh', async ({ page }) => {
    await homepage.selectSortOption(homepageData.sortOptions.hilo);
    const pricesBefore = await homepage.getAllProductPrices();
    
    await page.reload();
    const pricesAfter = await homepage.getAllProductPrices();
    // Strict comparison: Active catalog sorting must stay immutable post-refresh
    expect(pricesBefore).toEqual(pricesAfter);
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 3: SHOPPING CART INTERACTIVITY
   * ---------------------------------------------------------------------------
   */

  test('TC-HP-011: Verify structural functionality of Add to Cart action trigger button', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toHaveText('1');
    
    const itemContainer = page.locator('.inventory_item', { hasText: homepageData.products.backpack });
    await expect(itemContainer.locator('button')).toHaveText('Remove');
  });

  test('TC-HP-012: Verify functionality of dynamic Remove button inside item container', async ({ page }) => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await homepage.removeItemFromCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toBeHidden();
    
    const itemContainer = page.locator('.inventory_item', { hasText: homepageData.products.backpack });
    await expect(itemContainer.locator('button')).toHaveText('Add to cart');
  });

  test('TC-HP-013: Verify navigation redirection flow via header shopping cart icon click', async ({ page }) => {
    await homepage.cartLink.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  });

  test('TC-HP-014: Verify shopping cart badge counter increments sequentially across multi-item additions', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toHaveText('1');
    await homepage.addItemToCartByName(homepageData.products.bikeLight);
    await expect(homepage.cartBadge).toHaveText('2');
  });

  test('TC-HP-015: Verify shopping cart badge container disappears completely when remaining balance reaches zero', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toBeVisible();
    await homepage.removeItemFromCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toBeHidden();
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 4: SIDEBAR NAVIGATION DRAWER UI
   * ---------------------------------------------------------------------------
   */

  test('TC-HP-016: Verify toggle open behavior triggers of burger navigation menu component', async () => {
    await homepage.openSidebar();
    await expect(homepage.allItemsLink).toBeVisible();
    await expect(homepage.aboutLink).toBeVisible();
    await expect(homepage.logoutLink).toBeVisible();
    await expect(homepage.resetStateLink).toBeVisible();
  });

  // [EXPECTED FAIL] - Triggers defect from CSV: Menu item is not highlighted and has no active status visual properties
  test('TC-HP-017: Verify interactive routing and highlight status of side menu item link All Items', async () => {
    await homepage.openSidebar();
    await homepage.allItemsLink.click();
    // Strict validation: Checking if element inherits active design highlights
    await expect(homepage.allItemsLink).toHaveClass(/bm-item-active/);
  });

  test('TC-HP-018: Verify interactive routing functionality of side menu item link About', async ({ page }) => {
    await homepage.openSidebar();
    await homepage.aboutLink.click();
    await expect(page).toHaveURL(homepageData.aboutUrl);
  });

  test('TC-HP-019: Verify session termination cleanup procedure via sidebar Logout execution', async ({ page }) => {
    await homepage.openSidebar();
    await homepage.logoutLink.click();
    await expect(page).toHaveURL(loginData.url.loginPage);
  });

  test('TC-HP-020: Verify data rollback functionality of app state via sidebar Reset App State selection', async () => {
    await homepage.addItemToCartByName(homepageData.products.backpack);
    await expect(homepage.cartBadge).toHaveText('1');
    
    await homepage.openSidebar();
    await homepage.resetStateLink.click();
    await expect(homepage.cartBadge).toBeHidden();
  });

  test('TC-HP-021: Verify toggle close capability of open sidebar navigation view via cross dismiss button', async () => {
    await homepage.openSidebar();
    await homepage.closeSidebar();
    await expect(homepage.allItemsLink).toBeHidden();
  });

  /**
   * ---------------------------------------------------------------------------
   * CATEGORY 5: PAGE REDIRECTIONS, ANOMALIES & FOOTER COVERAGE (EXPANDED TO 30)
   * ---------------------------------------------------------------------------
   */

  test('TC-HP-022: Verify navigation link redirection path to individual Product Detail Pages (PDP)', async ({ page }) => {
    await page.locator('.inventory_item_name', { hasText: homepageData.products.backpack }).click();
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.locator('.inventory_details_name')).toHaveText(homepageData.products.backpack);
  });

  // [EXPECTED FAIL] - Triggers defect from CSV: Functional freezing where action buttons do not respond under broken/error accounts
  test('TC-HP-023: Verify interactive element responsiveness and click tolerance filters under restricted profiles', async ({ page }) => {
    await homepage.openSidebar();
    await homepage.logoutLink.click();
    
    // Authenticate using the error target profile
    await page.locator('[data-test="username"]').fill(loginData.users.error);
    await page.locator('[data-test="password"]').fill(loginData.users.validPassword);
    await page.locator('[data-test="login-button"]').click();
    
    await homepage.addItemToCartByName(homepageData.products.backpack);
    // Strict validation: Checking if state shifts seamlessly upon error profiles click actions
    await expect(page.locator('.inventory_item', { hasText: homepageData.products.backpack }).locator('button')).toHaveText('Remove');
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