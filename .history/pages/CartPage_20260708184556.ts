import { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartItemPrices: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly cartBadge: Locator;
  // Locator giả định dùng để bắt lỗi hệ thống thiếu Empty State Message (TC-CP-006)
  readonly emptyStateContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.cartItemPrices = page.locator('.inventory_item_price');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.emptyStateContainer = page.locator('.cart_empty_status_message'); 
  }

  async navigateToCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async removeItemFromCartByIndex(index: number) {
    await this.cartItems.nth(index).locator('button').click();
  }
}