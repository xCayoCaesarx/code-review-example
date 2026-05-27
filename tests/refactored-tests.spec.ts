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
const EMAIL = process.env.TEST_EMAIL ?? 'admin@test.com';
const PASSWORD = process.env.TEST_PASSWORD ?? 'Password123!';
const BASE_URL = process.env.BASE_URL ?? 'https://staging.miapp.com';
// TODO: Refactor the login test here
test.describe('Authentication', () => {


  test('user can log in with valid credentials', async ({ page }) => {
await page.goto(`${BASE_URL}/login`);
  waitUntil: 'domcontentloaded'  // más rápido
  // waUntil: 'load'           // espera recursos también

await page.locator('#email').fill(EMAIL);
await page.locator('#password').fill(PASSWORD);
await page.locator('button[type="submit"]').click();

await page.waitForURL('**/dashboard**', { timeout: 10000 });

  const url = page.url();
  if (url.includes('dashboard')) {
    console.log('Login OK');
  }  });
});

// TODO: Refactor the checkout test here
test.describe('Checkout flow', () => {

  test('authenticated user can complete a purchase', async ({ page }) => {

  // 2. PRODUCTOS — espera que carguen las cards
  await page.goto(`${BASE_URL}/products`);
  const firstProduct = page.locator('.product-card').first();
  await expect(firstProduct).toBeVisible({ timeout: 8000 });
  await firstProduct.click();

  // 3. DETALLE DE PRODUCTO — espera botón antes de clickear
  const addToCart = page.locator('text=Add to cart');
  await expect(addToCart).toBeVisible({ timeout: 8000 });
  await addToCart.click();

  // 4. Confirma que se agregó al carrito
  await expect(page.locator('[data-testid="cart-count"]')).not.toHaveText('0');

  // 5. CARRITO
  await page.goto(`${BASE_URL}/cart`);
  await expect(page.locator('button.checkout-btn')).toBeVisible();
  await page.locator('button.checkout-btn').click();

  // 6. PAGO — espera formulario
  await expect(page.locator('#card-number')).toBeVisible({ timeout: 8000 });
  await page.locator('#card-number').fill('4111111111111111');
  await page.locator('#cvv').fill('123');
  await page.locator('#expiry').fill('12/25');
  await page.locator('button[type="submit"]').click();

  // 7. CONFIRMACIÓN — espera URL real de éxito
  await page.waitForURL(`${BASE_URL}/success`, { timeout: 15000 });
  await expect(page).toHaveURL(/success/);
  await expect(page.locator('[data-testid="order-confirmation"]')).toBeVisible();  });
});

// TODO: Refactor the admin test here
test.describe('Admin operations', () => {
  test('admin can delete a user', async ({ page }) => {
// 1. NAVEGAR — espera que la tabla cargue
  await page.goto(`${BASE_URL}/admin/users`);
  await expect(page.locator('table')).toBeVisible({ timeout: 8000 });

  // 2. Espera que haya al menos una fila de usuario
  const userRows = page.locator('tbody tr');
  await expect(userRows).not.toHaveCount(0, { timeout: 8000 });

  // 3. Captura el nombre del usuario antes de eliminar (para verificar después)
  const firstUserName = await userRows.nth(0)
    .locator('td[data-testid="user-name"]')
    .textContent();

  // 4. Click en delete de la primera fila
  await userRows.nth(0).locator('button.delete').click();

  // 5. MODAL DE CONFIRMACIÓN — espera que aparezca
  const confirmModal = page.locator('[data-testid="confirm-modal"]');
  await expect(confirmModal).toBeVisible({ timeout: 5000 });

  // 6. Verifica el mensaje del modal antes de confirmar
  await expect(confirmModal.locator('p')).toContainText('¿Estás seguro');

  // 7. Confirma eliminación
  await confirmModal.locator('button.confirm').click();

  // 8. Espera que el modal se cierre
  await expect(confirmModal).not.toBeVisible({ timeout: 5000 });

  // 9. Verifica que el usuario ya no está en la tabla
  await expect(
    page.locator(`tbody tr td:has-text("${firstUserName}")`)
  ).not.toBeVisible({ timeout: 8000 });

  // 10. Verifica feedback visual (toast/alerta de éxito)
  await expect(
    page.locator('[data-testid="toast-success"]')
  ).toBeVisible({ timeout: 5000 });  });
});
