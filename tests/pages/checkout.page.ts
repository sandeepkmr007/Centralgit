import { type Locator, type Page } from '@playwright/test';

type CheckoutInformation = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutPage {
  readonly total: Locator;
  readonly confirmation: Locator;

  constructor(private readonly page: Page) {
    this.total = page.getByText(/^Total:/);
    this.confirmation = page.getByRole('heading', { name: 'Thank you for your order!' });
  }

  async enterInformation(information: CheckoutInformation) {
    await this.page.getByPlaceholder('First Name').fill(information.firstName);
    await this.page.getByPlaceholder('Last Name').fill(information.lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(information.postalCode);
  }

  async continue() {
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async finish() {
    await this.page.getByRole('button', { name: 'Finish' }).click();
  }

  async backHome() {
    await this.page.getByRole('button', { name: 'Back Home' }).click();
  }
}
