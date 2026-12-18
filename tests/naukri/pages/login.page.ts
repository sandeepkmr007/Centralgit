import { type Page } from '@playwright/test';

export class NaukriLoginPage {
  constructor(private readonly page: Page) {}

  async openProfile() {
    await this.page.goto('https://www.naukri.com/mnjuser/profile');
  }

  async login(username: string, password: string) {
    await this.page.getByRole('textbox', { name: 'Enter Email ID / Username' }).fill(username);
    await this.page.getByRole('textbox', { name: 'Enter Password' }).fill(password);
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
    await this.page.waitForURL(
      (url) => !url.pathname.toLowerCase().includes('/nlogin/login'),
      { timeout: 60_000 },
    );
  }
}
