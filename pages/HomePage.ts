import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly productItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly productDescriptions: Locator;
  readonly productImages: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetStateLink: Locator;
  readonly twitterLink: Locator;
  readonly facebookLink: Locator;
  readonly linkedinLink: Locator;
  readonly footerCopyright: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.productDescriptions = page.locator('.inventory_item_desc');
    this.productImages = page.locator('.inventory_item_img img');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.aboutLink = page.locator('#about_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetStateLink = page.locator('#reset_sidebar_link');
    this.twitterLink = page.locator('.social_twitter a');
    this.facebookLink = page.locator('.social_facebook a');
    this.linkedinLink = page.locator('.social_linkedin a');
    this.footerCopyright = page.locator('.footer_copy');
  }

  async navigate() {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }

  async addItemToCartByName(name: string) {
    const item = this.page.locator('.inventory_item', { hasText: name });
    await item.locator('button:has-text("Add to cart")').click();
  }

  async removeItemFromCartByName(name: string) {
    const item = this.page.locator('.inventory_item', { hasText: name });
    await item.locator('button:has-text("Remove")').click();
  }

  async openSidebar() {
    await this.menuButton.click();
    await this.allItemsLink.waitFor({ state: 'visible' });
  }

  async closeSidebar() {
    await this.closeMenuButton.click();
    await this.allItemsLink.waitFor({ state: 'hidden' });
  }

  async selectSortOption(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async getAllProductNames(): Promise<string[]> {
    return await this.productNames.allInnerTexts();
  }

  async getAllProductPrices(): Promise<number[]> {
    const priceTexts = await this.productPrices.allInnerTexts();
    return priceTexts.map(text => parseFloat(text.replace('$', '')));
  }
}