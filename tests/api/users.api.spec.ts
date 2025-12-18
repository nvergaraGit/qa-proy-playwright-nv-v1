import { test, expect } from '@playwright/test';

test('@api Get invalid book ID', async ({ request }) => {
  const res = await request.get('/api/Book/99999');
  expect(res.status()).toBe(404);
});
