# Automation Strategy

## Selected UI Scenarios

The following scenarios were selected because they cover the highest-value parts of the product selection and ordering flow.

### AUTO-01 — Product page opens and core controls are available
**Suites:** Smoke, Regression

Validates that the product page loads successfully and that the main controls required to configure and purchase the product are available.

### AUTO-02 — Critical product configuration and cart flow
**Suites:** Smoke, Regression

Covers the main user journey:
- open product page;
- select valid product options;
- add the configured product to cart;
- verify selected configuration and quantity in cart;
- verify that a price is displayed;
- proceed to checkout without submitting an order.

This scenario has the highest automation priority because it covers the core purchasing flow.

### AUTO-03 — Price changes after selecting a paid variation
**Suite:** Regression

Validates that selecting a paid product variation changes the displayed product price.

The test verifies the price-change behavior rather than hardcoding a specific price because the public demo environment may use different currencies or pricing data.

### AUTO-04 — Out-of-stock variation cannot be added to cart
**Suite:** Regression

Validates stock handling for the `Small (0 left)` variation.

During earlier manual testing, this variation could be added to the cart. During automation runs, the application rejected it correctly. This inconsistent behavior is treated as a limitation of the shared demo environment and should be monitored.

### AUTO-05 — Invalid negative quantity is rejected
**Suite:** Regression

Validates that a negative quantity cannot be successfully added to the cart.

Only one representative invalid quantity is automated. Additional invalid values such as text, decimal values and very large quantities remain covered manually to avoid duplicating similar automation scenarios.

### AUTO-06 — Cart quantity cannot exceed available stock
**Suite:** Regression

Validates the stock boundary for the Medium variation.

The available stock is 4, so setting the cart quantity to 5 should be rejected.

The current application accepts quantity 5. The test is marked as an expected failure using Playwright `test.fail()` because this behavior corresponds to known application defect `BUG-04`.

## Manual vs Automated Coverage

The automated suite focuses on repeatable, high-value flows that provide useful regression coverage.

The following scenarios remain manual:
- broader invalid quantity combinations;
- detailed discount calculation validation;
- detailed price rounding inconsistencies;
- visual validation of messages and layout;
- full checkout and order submission;
- combinations that may create persistent or unwanted data.

These scenarios either require broader exploratory coverage, contain many similar data combinations, or are less suitable for stable automation against a shared third-party demo environment.

## Additional Automation in a Real Project

With control over the application and test environment, additional automation would include:
- full checkout and order creation;
- guest and authenticated checkout;
- additional stock boundary scenarios;
- detailed price and discount calculations;
- cart persistence;
- multiple products and product variations;
- cross-browser responsive scenarios;
- backend/API validation for cart and order data.

## Smoke and Regression

### Smoke
- AUTO-01 — Product page opens and core controls are available
- AUTO-02 — Critical product configuration, cart and checkout flow

### Regression
- AUTO-01
- AUTO-02
- AUTO-03
- AUTO-04
- AUTO-05
- AUTO-06

## Assumptions and Limitations

- The tested application is a public third-party demo environment.
- Test data, prices, currency and application state may change between executions.
- No backend, database or infrastructure access is available.
- Tests do not submit a final order.
- The application does not provide dedicated test selectors such as `data-testid`.
- Semantic selectors such as roles, accessible names and visible text are preferred where available.
- Some controls, such as the cart quantity update button, have limited accessible information and require less ideal selectors.

## Automation Risks and Potentially Flaky Areas

- Shared application state may change because other users can interact with the same demo environment.
- Product prices and currency may vary between runs.
- Stock-related behavior has shown inconsistent results between manual and automated executions.
- Some UI elements, such as the mini-cart, behave inconsistently across browsers. The tests therefore use the more stable direct Shopping Cart navigation instead of relying on the mini-cart.
- No fixed delays or excessive retries are used to hide unstable application behavior.

## Known Application Defect

### BUG-04 — Cart accepts quantity above available stock

**Expected:**  
A quantity greater than available stock should not be accepted.

**Actual:**  
For the Medium variation with 4 items available, the cart accepts and keeps quantity 5.

**Automation handling:**  
AUTO-06 keeps the correct business assertion and is marked with Playwright `test.fail()` as an expected failure caused by a known application defect. The assertion is not weakened simply to make the test pass.
- AUTO-06 showed intermittent behavior in Firefox during full-suite execution. In one run, the cart quantity input did not become available within the 30-second test timeout after the product was added and the cart was opened. Re-running the same test without code changes completed successfully. This is treated as a potentially flaky interaction with the shared third-party demo environment. No fixed delays or excessive retries were added to hide the behavior.