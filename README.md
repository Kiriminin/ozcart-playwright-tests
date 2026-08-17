# Ozcart Playwright Tests


UI automation project for the Ozcart product selection and ordering flow.


## Tech Stack


- Playwright
- TypeScript
- Node.js


## Prerequisites


- Node.js
- npm


## Installation


Clone the repository and install dependencies:


```bash
npm install

Install Playwright browsers:

npx playwright install
Run Tests

Run all tests in headless mode:

npm test

Run Smoke suite:

npm run test:smoke

Run Regression suite:

npm run test:regression

Run tests in headed mode:

npm run test:headed

Run tests in debug mode:

npm run test:debug

Run only Chromium:

npx playwright test --project=chromium

Open the HTML report:

npm run report
Test Coverage

The project contains 6 automated UI test cases covering:

product page validation;
product configuration;
critical product-to-cart-to-checkout flow;
price changes after selecting a paid variation;
out-of-stock variation validation;
invalid negative quantity validation;
cart stock boundary validation.
Test Suites
Smoke
AUTO-01 — Product page opens and core controls are available
AUTO-02 — Critical product configuration, cart and checkout flow
Regression
AUTO-01
AUTO-02
AUTO-03
AUTO-04
AUTO-05
AUTO-06
Browser Coverage

Tests are configured to run in:

Chromium
Firefox
WebKit
Known Limitations
The tested application is a public third-party demo environment.
Product prices, currency, stock and application state may change between runs.
No backend, database or infrastructure access is available.
The final order is not submitted during automation.
Some application elements do not provide ideal accessible selectors.
Shared demo environment behavior may differ between executions.
Some cart interactions may occasionally be slower or inconsistent across browsers, particularly Firefox, because the application is a shared third-party demo environment.
AUTO-06 covers known application defect BUG-04, where the cart accepts a quantity greater than available stock.
AUTO-06 is marked with Playwright test.fail() so the correct business assertion is preserved instead of weakening the test to make it pass.
Project Structure
ozcart-playwright-tests/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── tests/
│   └── ozcart.spec.ts
├── .gitignore
├── AUTOMATION.md
├── README.md
├── package.json
├── package-lock.json
└── playwright.config.ts

For additional information about test selection, automation priorities, manual vs automated coverage, assumptions, limitations and risks, see AUTOMATION.md.