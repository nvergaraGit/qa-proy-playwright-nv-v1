import { test, expect } from '@playwright/test';

test('@ui Checkout requires login', async ({ page }) => {
  await page.goto('/cart');
  await page.click('button:has-text("Checkout")');
  await expect(page).toHaveURL(/login/);
});
