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

npx playwright test

Run only Chromium:

npx playwright test --project=chromium

Run Smoke tests:

npx playwright test --grep @smoke

Run Regression tests:

npx playwright test --grep @regression

Run tests in headed mode:

npx playwright test --headed

Run tests in debug mode:

npx playwright test --debug

Open the HTML report:

npx playwright show-report
Test Coverage

The project contains 6 UI automated test cases covering:

product page validation;
product configuration;
critical product-to-cart-to-checkout flow;
price changes;
out-of-stock validation;
invalid quantity validation;
cart stock boundary validation.
Browser Coverage

Tests are configured to run in:

Chromium
Firefox
WebKit
Known Limitations
The tested application is a public third-party demo environment.
Product prices, currency, stock and application state may change between runs.
No backend or database access is available.
The final order is not submitted during automation.
Some application elements do not provide ideal accessible selectors.
AUTO-06 is associated with known application defect BUG-04 and is marked with Playwright test.fail().

For additional automation reasoning, assumptions and risks, see AUTOMATION.md.