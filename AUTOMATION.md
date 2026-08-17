
# Automation Strategy

## Selected UI Scenarios

The UI scenarios were selected based on their value for the product selection and ordering flow.

### AUTO-01 — Product page opens and core controls are available

**Suites:** Smoke, Regression

Validates that the product page loads successfully and that the main controls required to configure and purchase the product are available.

### AUTO-02 — Critical product configuration, cart and checkout flow

**Suites:** Smoke, Regression

Covers the main user journey:

- open the product page;
- select valid product options;
- add the configured product to the cart;
- verify selected configuration and quantity;
- verify that a price is displayed;
- proceed to checkout without submitting an order.

This scenario has the highest automation priority because it covers the core purchasing flow.

### AUTO-03 — Price changes after selecting a paid variation

**Suite:** Regression

Validates that selecting a paid product variation changes the displayed product price.

The test validates the price-change behavior instead of hardcoding a specific price because pricing and currency may change in the public demo environment.

### AUTO-04 — Out-of-stock variation cannot be added to cart

**Suite:** Regression

Validates stock handling for the `Small (0 left)` variation.

During earlier manual testing, this variation could be added to the cart. During later automation runs, the application rejected it correctly.

The difference between executions is treated as potentially inconsistent behavior in the shared demo environment.

### AUTO-05 — Invalid negative quantity is rejected

**Suite:** Regression

Validates that a negative quantity cannot be successfully added to the cart.

Only one representative invalid quantity is automated.

Additional invalid values such as text, decimal values and very large quantities remain covered manually to avoid duplicating similar automated scenarios.

### AUTO-06 — Cart quantity cannot exceed available stock

**Suite:** Regression

Validates the stock boundary for the Medium variation.

The available stock is 4, so setting the cart quantity to 5 should be rejected.

The current application accepts quantity 5. The test keeps the correct business assertion and is marked with Playwright `test.fail()` because this behavior corresponds to known application defect `BUG-04`.

## Automation Priorities

The highest priority is the critical product-to-cart-to-checkout flow because failure of this path directly affects the ability to purchase a product.

Stock validation, quantity validation and price behavior are included in Regression because they are high-risk e-commerce functionality and have already shown defects or inconsistent behavior during manual testing.

## Manual vs Automated Coverage

The automated suite focuses on repeatable, high-value scenarios.

The following areas remain primarily manual:

- broader invalid quantity combinations;
- detailed discount calculation validation;
- detailed rounding inconsistencies;
- visual validation of messages and layout;
- full checkout and final order submission;
- large combinations of product options;
- exploratory testing.

These areas either benefit from broader exploratory coverage, contain many similar data combinations, or may create persistent data.

## Additional Automation in a Real Project

With control over the application and test environment, additional automation would include:

- complete checkout and order creation;
- guest and authenticated checkout;
- additional stock boundary scenarios;
- detailed price and discount calculations;
- cart persistence;
- multiple products and variations;
- responsive UI scenarios;
- backend/API validation for cart and order data;
- database validation where appropriate.

## Smoke vs Regression

### Smoke

- AUTO-01 — Product page opens and core controls are available.
- AUTO-02 — Critical product configuration, cart and checkout flow.

### Regression

- AUTO-01
- AUTO-02
- AUTO-03
- AUTO-04
- AUTO-05
- AUTO-06

## Bonus API Automation

Three Swagger Petstore API scenarios were automated as an optional bonus using Playwright APIRequestContext.

### API-01 — Create Pet and validate response

Creates a Pet with a dynamically generated ID and validates:

- HTTP status;
- Pet ID;
- name;
- status;
- category;
- tags;
- photo URLs.

### API-02 — Create and retrieve Pet

Creates a Pet and then retrieves it using the dynamically generated ID.

The test validates that the retrieved object contains the expected data from the create request.

### API-03 — Delete Pet and verify deletion

Creates a Pet, deletes it and verifies that a subsequent GET request returns `404 Pet not found`.

### API Test Selection Reasoning

The API bonus intentionally covers only three high-value scenarios instead of duplicating all Postman scenarios from Part 4.

Create, retrieve and delete were selected because they demonstrate:

- API request execution with Playwright;
- dynamic test data;
- reuse of generated IDs;
- response status validation;
- response body validation;
- persistence validation;
- deletion verification;
- independent test execution.

Pet IDs are generated dynamically to reduce collisions in the shared Swagger Petstore environment.

## Assumptions and Limitations

- Ozcart is a public third-party demo environment.
- Swagger Petstore is also a shared public test environment.
- Other users may modify shared application or API state.
- Product prices, currency and stock may change between executions.
- No Ozcart backend, database or infrastructure access is available.
- UI tests do not submit a final order.
- The application does not provide dedicated test selectors such as `data-testid`.
- Semantic selectors such as roles, accessible names and visible text are preferred where available.
- Some controls provide limited accessible information and require less ideal selectors.

## Automation Risks and Potentially Flaky Areas

- Shared application state may change because other users can interact with the demo environment.
- Product prices and currency may vary between executions.
- Stock-related behavior showed differences between manual and automated executions.
- Some UI interactions may behave differently across browsers.
- The mini-cart was less reliable across browsers, so the tests use the more stable Shopping Cart navigation.
- AUTO-06 showed intermittent behavior in Firefox during full-suite execution. In one run, the cart quantity input did not become available within the 30-second test timeout. Re-running the same test without code changes completed successfully.
- No fixed delays or excessive retries were introduced to hide intermittent behavior.
- Both tested systems are external public services, so response times are outside the control of the automation project.
- Tests may occasionally time out because a page, UI element, or API response takes longer than expected to become available.
- If the same test passes on rerun without code changes, the failure may indicate temporary third-party environment or network instability rather than a defect in the test itself.
- Such failures should be investigated before being classified as application defects or automation defects.
- Fixed delays and excessive retries are intentionally avoided because they could hide real performance or stability problems.
- Swagger Petstore is an external shared service, so API availability and shared data cannot be fully controlled.

## Known Application Defect

### BUG-04 — Cart accepts quantity above available stock

**Expected:**  
A quantity greater than available stock should not be accepted.

**Actual:**  
For the Medium variation with 4 items available, the cart accepts and keeps quantity 5.

**Automation handling:**  
AUTO-06 keeps the correct business assertion and is marked with Playwright `test.fail()` as an expected failure caused by a known application defect.

The assertion is intentionally not weakened simply to make the test pass.