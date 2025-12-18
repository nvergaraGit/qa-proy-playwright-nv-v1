import { test, expect } from '@playwright/test';

test('@api Get all books', async ({ request }) => {
  const res = await request.get('/api/Book');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.length).toBeGreaterThan(0);
});
