# SauceDemo Playwright tests

End-to-end tests for [SauceDemo](https://www.saucedemo.com), structured with the Page Object Model.

## Run locally

Install dependencies and the Chromium browser:

```bash
npm ci
npx playwright install chromium
```

Run the tests in a visible Chromium window:

```bash
npm test
```

The suite covers a complete purchase and logout, invalid login feedback, and removing an item from the cart. The demo credentials are in `tests/test-data.ts`; the page objects are in `tests/pages/`.

GitHub Actions runs the headed tests using a virtual display.

## Naukri profile test

The separate `tests/naukri/` suite logs in, types `QA`, clears it, restores the existing Resume headline, and saves that original value. It runs locally when `NAUKRI_USERNAME` and `NAUKRI_PASSWORD` are set in the environment. Never commit account credentials. Run it with:

```bash
cp .env.example .env
# Fill in your Naukri credentials in .env
npm run test:naukri
```

The Naukri test uses headed Chromium, so complete any site verification prompts manually if they appear. GitHub Actions also schedules this test daily at 9:00 AM IST (03:30 UTC) in a virtual display. Add `NAUKRI_USERNAME` and `NAUKRI_PASSWORD` under the repository's **Settings → Secrets and variables → Actions** for scheduled runs. If Naukri requires OTP or CAPTCHA, the unattended run may fail. GitHub Actions schedules can be delayed and only run from the repository's default branch.
