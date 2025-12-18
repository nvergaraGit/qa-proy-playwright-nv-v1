import { test, expect } from '@playwright/test';

test('@integration API creates user → UI login', async ({ request, page }) => {
  const username = `user_${Date.now()}`;

  await request.post('/api/User', {
    data: {
      firstName: 'Test',
      lastName: 'User',
      username,
      password: 'Password@123',
      confirmPassword: 'Password@123'
    }
  });

  await page.goto('/login');
  await page.fill('input[formcontrolname="username"]', username);
  await page.fill('input[formcontrolname="password"]', 'Password@123');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('/');
});
