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
