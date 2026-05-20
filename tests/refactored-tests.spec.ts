import { test, expect } from '@playwright/test';

// ============================================================
// REFACTOR EXERCISE
// ------------------------------------------------------------
// After the code review, refactor the tests here.
// Apply your fixes and best practices:
//   - Better selectors (data-testid, getByRole, etc.)
//   - Proper waits (no waitForTimeout)
//   - Real assertions (not console.log or if statements)
//   - Test isolation (use fixtures for login)
//   - Page Object Model (consider creating /pages folder)
//   - Environment variables for URLs and credentials
//   - Proper test data management
// ============================================================

// TODO: Refactor the login test here
test.describe('Authentication', () => {
  test('user can log in with valid credentials', async ({ page }) => {
    // Your refactored code here
  });
});

// TODO: Refactor the checkout test here
test.describe('Checkout flow', () => {
  test('authenticated user can complete a purchase', async ({ page }) => {
    // Your refactored code here
  });
});

// TODO: Refactor the admin test here
test.describe('Admin operations', () => {
  test('admin can delete a user', async ({ page }) => {
    // Your refactored code here
  });
});
