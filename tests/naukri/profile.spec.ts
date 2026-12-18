import { test, expect } from '@playwright/test';
import { NaukriLoginPage } from './pages/login.page';
import { NaukriProfilePage } from './pages/profile.page';

test.use({ launchOptions: { slowMo: 700 } });

const username = process.env.NAUKRI_USERNAME;
const password = process.env.NAUKRI_PASSWORD;
const runNaukri = process.env.RUN_NAUKRI_TEST === 'true';

test.describe('Naukri profile', () => {
  test.skip(
    !runNaukri && (!!process.env.CI || !username || !password),
    'Run locally with NAUKRI_USERNAME and NAUKRI_PASSWORD set.',
  );

  test('enters and removes QA before saving the original resume headline', async ({ page }) => {
    if (!username || !password) {
      throw new Error('Naukri credentials are required to run this test.');
    }

    const loginPage = new NaukriLoginPage(page);
    await loginPage.openProfile();
    await loginPage.login(username, password);

    const profilePage = new NaukriProfilePage(page);
    await profilePage.open();
    await expect(profilePage.resumeHeadline).toBeVisible();
    await profilePage.editResumeHeadline();
    await expect(profilePage.headlineInput).toBeVisible();

    const originalHeadline = await profilePage.headlineInput.inputValue();
    if (!originalHeadline.trim()) {
      throw new Error('Cannot safely save because the existing resume headline is empty.');
    }

    await profilePage.setHeadline('QA');
    await expect(profilePage.headlineInput).toHaveValue('QA');
    await profilePage.clearHeadline();
    await expect(profilePage.headlineInput).toHaveValue('');
    await profilePage.setHeadline(originalHeadline);
    await expect(profilePage.headlineInput).toHaveValue(originalHeadline);

    await expect(profilePage.saveButton).toBeVisible();
    await profilePage.saveWithoutChanges();
    await expect(profilePage.saveButton).toBeHidden();
    await expect(profilePage.resumeHeadlineSection).toContainText(originalHeadline);
  });
});
