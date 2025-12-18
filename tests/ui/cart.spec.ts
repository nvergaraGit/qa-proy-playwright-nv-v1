import { test, expect } from '@playwright/test';

test('@ui Add book to cart', async ({ page }) => {
  await page.goto('/');
  await page.click('button:has-text("Add to Cart")');

  await page.click('button:has-text("Cart")');
  await expect(page.locator('mat-row')).toHaveCount(1);
});
