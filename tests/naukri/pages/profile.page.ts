import { type Locator, type Page } from '@playwright/test';

export class NaukriProfilePage {
  readonly resumeHeadlineSection: Locator;
  readonly resumeHeadline: Locator;
  readonly editResumeHeadlineButton: Locator;
  readonly headlineInput: Locator;
  readonly saveButton: Locator;

  constructor(private readonly page: Page) {
    this.resumeHeadlineSection = page.locator('#resumeHeadline');
    this.resumeHeadline = this.resumeHeadlineSection.getByText('Resume headline', {
      exact: true,
    });
    this.editResumeHeadlineButton = page.getByRole('button', {
      name: 'Edit Resume headline',
      exact: true,
    });
    const editor = page
      .getByRole('dialog')
      .filter({ has: page.getByRole('heading', { name: 'Resume headline', exact: true }) });
    this.headlineInput = editor.getByRole('textbox');
    this.saveButton = editor.getByRole('button', { name: 'Save', exact: true });
  }

  async open() {
    await this.page.goto('https://www.naukri.com/mnjuser/profile');
  }

  async editResumeHeadline() {
    if (!(await this.saveButton.isVisible())) {
      await this.editResumeHeadlineButton.click();
    }
  }

  async setHeadline(value: string) {
    await this.headlineInput.fill(value);
  }

  async clearHeadline() {
    await this.headlineInput.clear();
  }

  async saveWithoutChanges() {
    await this.saveButton.click();
  }
}
