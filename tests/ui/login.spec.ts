import { test, expect } from '@playwright/test';

test('@ui @smoke Login with valid credentials', async ({ page }) => {
  await page.goto('/login');
  await page.fill('input[formcontrolname="username"]', process.env.USERNAME!);
  await page.fill('input[formcontrolname="password"]', process.env.PASSWORD!);
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('/');
});
