import { test, expect } from '@playwright/test';

// ============================================================
// CODE REVIEW EXERCISE
// ------------------------------------------------------------
// Context: A junior developer wrote these tests for the login
// and checkout flow. Before merging, the team wants your opinion.
//
// Your task:
//   1. Identify all the problems you can find
//   2. Explain WHY each is a problem (impact in production)
//   3. Describe how you would fix it
//
// Hint: there are at least 12 distinct issues across these
// three tests. Three categories of CRITICAL problems are present.
// ============================================================

test('login test', async ({ page }) => {
  await page.goto('https://staging.miapp.com/login');
  await page.waitForTimeout(3000);

  await page.locator('#email').fill('admin@test.com');
  await page.locator('#password').fill('Password123!');
  await page.locator('button').click();

  await page.waitForTimeout(5000);

  const url = page.url();
  if (url.includes('dashboard')) {
    console.log('Login OK');
  }
});

test('checkout test', async ({ page }) => {
  await page.goto('https://staging.miapp.com/login');
  await page.locator('#email').fill('admin@test.com');
  await page.locator('#password').fill('Password123!');
  await page.locator('button').click();
  await page.waitForTimeout(5000);

  await page.goto('https://staging.miapp.com/products');
  await page.locator('.product-card >> nth=0').click();
  await page.waitForTimeout(2000);
  await page.locator('text=Add to cart').click();
  await page.waitForTimeout(2000);

  await page.goto('https://staging.miapp.com/cart');
  await page.locator('button.checkout-btn').click();

  await page.locator('#card-number').fill('4111111111111111');
  await page.locator('#cvv').fill('123');
  await page.locator('#expiry').fill('12/25');
  await page.locator('button[type="submit"]').click();

  await page.waitForTimeout(10000);

  expect(page.url()).toContain('success');
});

test('admin can delete user', async ({ page }) => {
  await page.goto('https://staging.miapp.com/admin/users');
  await page.locator('tr').nth(1).locator('button.delete').click();
  await page.locator('button.confirm').click();
});
