import { test, expect, Page } from '@playwright/test';

const PRODUCT_URL = 'https://demo.ozcart.com/_v5/14ct-gold-earrings';
const PRODUCT_NAME = '14ct Gold Earrings';

async function selectSize(page: Page, sizeName: RegExp) {
  const sizeSelect = page.getByRole('combobox', { name: /Size/ });
  const option = sizeSelect.getByRole('option', { name: sizeName });
  const value = await option.getAttribute('value');

  expect(value).not.toBeNull();

  await sizeSelect.selectOption(value!);
}

async function configureMediumProduct(page: Page) {
  await page.getByRole('radio', { name: /^No/ }).check();

  await page
    .getByRole('combobox', { name: /Colour/ })
    .selectOption({ label: 'Turquoise' });

  await selectSize(page, /Medium/);
}

function getCartRow(page: Page) {
  return page.getByRole('row').filter({
    has: page.getByRole('link', {
      name: PRODUCT_NAME,
      exact: true,
    }),
  });
}

test.describe('Ozcart product and ordering flow', () => {

  test('01 Product page opens and core controls are available', {
    tag: ['@smoke', '@regression'],
  }, async ({ page }) => {
    await page.goto(PRODUCT_URL);

    await expect(
      page.getByRole('heading', {
        name: '14ct Earrings - Gold',
        level: 1,
      })
    ).toBeVisible();

    await expect(page.getByRole('radio', { name: /^No/ })).toBeVisible();
    await expect(page.getByRole('radio', { name: /^Yes/ })).toBeVisible();
    await expect(page.getByRole('combobox', { name: /Colour/ })).toBeVisible();
    await expect(page.getByRole('combobox', { name: /Size/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Add to Cart/ })).toBeVisible();
  });

  test('02 Critical flow: configure product, add to cart and open checkout', {
    tag: ['@smoke', '@regression'],
  }, async ({ page }) => {
    await page.goto(PRODUCT_URL);

    await configureMediumProduct(page);

    await page.getByRole('button', { name: /Add to Cart/ }).click();

    await expect(
      page.getByRole('link', { name: /Shopping Cart 1/ })
    ).toBeVisible();

    await page.getByRole('link', {
      name: 'Shopping cart',
      exact: true,
    }).first().click();

    await expect(page).toHaveURL(/\/_v5\/cart(?:$|\?)/);

    const cartRow = getCartRow(page);

    await expect(cartRow).toBeVisible();
    await expect(cartRow).toContainText('Gift Wrap: No');
    await expect(cartRow).toContainText('Colour: Turquoise');
    await expect(cartRow).toContainText('Size: Medium');

    const quantityInput = cartRow.getByRole('textbox');

    await expect(quantityInput).toHaveValue('1');
    await expect(cartRow).toContainText(/\$\d+\.\d{2}/);

    await page.getByRole('link', {
      name: 'Checkout',
      exact: true,
    }).last().click();

    await expect(page).toHaveURL(/\/_v5\/checkout(?:$|\?)/);
  });

  test('03 Price changes after selecting a paid variation', {
    tag: '@regression',
  }, async ({ page }) => {
    await page.goto(PRODUCT_URL);

    const priceListItem = page.locator('li').filter({
      hasText: /You save/,
    }).first();

    const priceBefore = await priceListItem.textContent();

    await selectSize(page, /Medium/);

    await expect(priceListItem).not.toHaveText(priceBefore!);
  });

  test('04 Out-of-stock variation cannot be added to cart', {
    tag: '@regression',
  }, async ({ page }) => {
    await page.goto(PRODUCT_URL);

    await page.getByRole('radio', { name: /^No/ }).check();

    await page
      .getByRole('combobox', { name: /Colour/ })
      .selectOption({ label: 'Turquoise' });

    await selectSize(page, /Small \(0 left\)/);

    await page.getByRole('button', { name: /Add to Cart/ }).click();

    await expect(
      page.getByRole('link', { name: /Shopping Cart 0/ })
    ).toBeVisible();

    await expect(
      page.getByText(/Success: You have added/)
    ).not.toBeVisible();
  });

  test('05 Invalid negative quantity is rejected', {
    tag: '@regression',
  }, async ({ page }) => {
    await page.goto(PRODUCT_URL);

    await configureMediumProduct(page);

    const quantityInput = page.getByRole('textbox').first();

    await quantityInput.fill('-1');

    await page.getByRole('button', { name: /Add to Cart/ }).click();

    await expect(
      page.getByText(/Success: You have added/)
    ).not.toBeVisible();

    await expect(
      page.getByRole('link', { name: /Shopping Cart 0/ })
    ).toBeVisible();
  });

  test('06 Cart quantity cannot exceed available stock', {
    tag: '@regression',
  }, async ({ page }) => {
    test.fail(
      true,
      'Known application defect BUG-04: cart accepts quantity above available stock'
    );

    await page.goto(PRODUCT_URL);

    await configureMediumProduct(page);

    await page.getByRole('button', { name: /Add to Cart/ }).click();

    await page.getByRole('link', {
      name: 'Shopping cart',
      exact: true,
    }).first().click();

    await expect(page).toHaveURL(/\/_v5\/cart(?:$|\?)/);

    const cartRow = getCartRow(page);
    const quantityInput = cartRow.getByRole('textbox');

    await quantityInput.fill('5');

    const updateButton = cartRow.getByRole('button').first();

    await updateButton.click();

    await expect(quantityInput).not.toHaveValue('5');
  });

});