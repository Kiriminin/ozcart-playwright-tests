# Ozcart Playwright Tests


UI and API automation project created for the QA/AQA test assignment.


The main scope covers the Ozcart product selection and ordering flow.  
The project also contains bonus API automation for Swagger Petstore.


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

Run only UI tests:

npx playwright test tests/ozcart.spec.ts

Run only API tests:

npx playwright test tests/api.spec.ts

Open the HTML report:

npm run report
UI Test Coverage

The project contains 6 automated UI test cases.

Smoke
AUTO-01 — Product page opens and core controls are available.
AUTO-02 — Critical product configuration, cart and checkout flow.
Regression
AUTO-01 — Product page opens and core controls are available.
AUTO-02 — Critical product configuration, cart and checkout flow.
AUTO-03 — Price changes after selecting a paid variation.
AUTO-04 — Out-of-stock variation cannot be added to cart.
AUTO-05 — Invalid negative quantity is rejected.
AUTO-06 — Cart quantity cannot exceed available stock.

The UI suite covers:

product page validation;
product attributes and configuration;
critical product-to-cart-to-checkout flow;
price changes;
out-of-stock validation;
invalid quantity validation;
cart quantity and stock boundary behavior.
Bonus API Automation

The project also includes 3 automated API test cases for Swagger Petstore using Playwright APIRequestContext.

API-01 — Create Pet and validate the response.
API-02 — Create and retrieve Pet using a dynamically generated ID.
API-03 — Delete Pet and verify that it is no longer available.

The API tests validate:

HTTP status codes;
relevant response body properties;
expected values;
created Pet data;
retrieval behavior;
deletion behavior.

Pet IDs are generated dynamically to keep the tests independent and reduce collisions with data created by other users of the shared Petstore environment.

Browser Coverage

UI tests are configured to run in:

Chromium
Firefox
WebKit

The Playwright project configuration is also applied when the full test suite is executed.

Known Limitations
The tested Ozcart application is a public third-party demo environment.
Product prices, currency, stock and application state may change between runs.
No backend, database or infrastructure access is available.
The final order is not submitted during UI automation.
Some application elements do not provide ideal accessible selectors.
Shared demo environment behavior may differ between executions.
Some cart interactions may occasionally be slower or inconsistent across browsers, particularly Firefox.
AUTO-06 timed out once while waiting for the cart quantity input, but the same test passed on rerun without code changes.
AUTO-06 covers known application defect BUG-04, where the cart accepts a quantity greater than available stock.
AUTO-06 is marked with Playwright test.fail() so the correct business assertion is preserved instead of weakening the test to make it pass.
Swagger Petstore is also a shared public environment, so external test data and service behavior are outside the control of this project.
- Both Ozcart and Swagger Petstore are public third-party environments. Tests may occasionally fail due to slow responses, temporary service delays, network latency, or timeouts outside the control of the test suite.
- A timeout caused by a delayed third-party response should not automatically be treated as an application defect or an automation defect. Re-running the same test without code changes may complete successfully.
- Fixed delays and excessive retries are intentionally not used to artificially hide this behavior.
Project Structure
ozcart-playwright-tests/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── tests/
│   ├── ozcart.spec.ts
│   └── api.spec.ts
├── .gitignore
├── AUTOMATION.md
├── README.md
├── package.json
├── package-lock.json
└── playwright.config.ts

For additional information about test selection, automation priorities, manual vs automated coverage, assumptions, limitations and risks, see AUTOMATION.md.