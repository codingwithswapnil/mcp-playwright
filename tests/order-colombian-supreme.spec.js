// playwright-mcp-server test: Order Colombian Supreme coffee as guest
const { test, expect } = require('@playwright/test');

// This test uses MCP server for navigation and interaction

test('Order Colombian Supreme coffee as guest', async ({ page }) => {
  // 1. Navigate to homepage
  await page.goto('https://valentinos-magic-beans.click/');
  await expect(page).toHaveTitle(/Valentino's Magic Beans/);

  // 2. Click "Shop Coffee"
  await page.locator('[data-test-id="home-hero-shop-button"]').click();
  await expect(page).toHaveURL(/.*\/products/);

  // 3. Add Colombian Supreme to cart
  await page.locator('[data-test-id="product-card-add-to-cart-button-503"]').click();
  await expect(page.locator('text=Added to Cart').first()).toBeVisible();

  // 4. Go to cart
  await page.locator('[data-test-id="header-cart-button"]').click();
  await expect(page).toHaveURL(/.*\/cart/);
  await expect(page.getByRole('heading', { name: 'Colombian Supreme' })).toBeVisible();

  // 5. Proceed to checkout
  await page.locator('[data-test-id="proceed-to-checkout"]').click();
  await expect(page).toHaveURL(/.*\/checkout/);

  // 6. Fill guest details
  await page.locator('[data-test-id="checkout-firstname-input"]').fill('John');
  await page.locator('[data-test-id="checkout-lastname-input"]').fill('Doe');
  await page.locator('[data-test-id="checkout-email-input"]').fill('john.doe@example.com');
  await page.locator('[data-test-id="checkout-address-input"]').fill('123 Coffee Lane');
  await page.locator('[data-test-id="checkout-city-input"]').fill('Beanville');
  await page.locator('[data-test-id="checkout-zipcode-input"]').fill('12345');
  await page.locator('[data-test-id="checkout-country-input"]').fill('United States');

  // 7. Fill payment details
  await page.locator('[data-test-id="checkout-cardname-input"]').fill('John Doe');
  // Sequentially enter card number
  const cardInput = page.locator('[data-test-id="checkout-cardnumber-input"]');
  await cardInput.pressSequentially('4111111111111111');
  await page.locator('[data-test-id="checkout-cardexpiry-input"]').fill('12/30');
  await page.locator('[data-test-id="checkout-cardcvc-input"]').fill('123');

  // 8. Place order
  await page.locator('[data-test-id="place-order-button"]').click();

  // 9. Assert order confirmation
  await expect(page.locator('text=Order Confirmed!')).toBeVisible();
  await expect(page.locator('text=Your Order ID is:')).toBeVisible();
//   await expect(page.locator('text=203F4584')).toBeVisible(); // Example order ID
//   await expect(page.locator('text=john.doe@example.com')).toBeVisible();
});
