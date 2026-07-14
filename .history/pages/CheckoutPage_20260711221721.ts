import { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  // Bước 1: Your Information
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButtonStepOne: Locator;
  readonly errorMessage: Locator;
  readonly addressInputField: Locator; // Lưu ý: field này không tồn tại trên checkout-step-one của saucedemo (chỉ có First Name/Last Name/Zip). Cân nhắc bỏ nếu không dùng đến.

  // Bước 2: Overview
  readonly summaryItems: Locator;
  readonly paymentInfoValue: Locator;
  readonly paymentMethodOptions: Locator;
  readonly shippingInfoValue: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButtonStepTwo: Locator;

  // Bước 3: Complete
  readonly completeHeader: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Bước 1
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButtonStepOne = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.addressInputField = page.locator('[data-test="address"]');

    // Bước 2
    this.summaryItems = page.locator('.cart_item');
    // FIX: trước đây cả paymentInfoValue và shippingInfoValue đều dùng
    // '.summary_value_label'.nth(0) -> luôn trỏ vào cùng 1 phần tử (Payment).
    // Thay bằng data-test riêng biệt cho từng dòng, ổn định hơn nth().
    this.paymentInfoValue = page.locator('[data-test="payment-info-value"]');
    this.paymentMethodOptions = page.locator('.payment_options_selector');
    this.shippingInfoValue = page.locator('[data-test="shipping-info-value"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButtonStepTwo = page.locator('[data-test="cancel"]');

    // Bước 3
    this.completeHeader = page.locator('.complete-header');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }
}