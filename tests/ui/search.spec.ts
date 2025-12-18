import { test, expect } from '@playwright/test';

test('@ui Search books', async ({ page }) => {
  await page.goto('/');
  await page.fill('input[placeholder="Search books"]', 'HP');
  await expect(page.locator('mat-card')).toBeVisible();
});
