# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e.spec.ts >> Public Pages >> Projects page loads correctly
- Location: tests\e2e.spec.ts:9:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('h2').filter({ hasText: 'Projects Archive' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('h2').filter({ hasText: 'Projects Archive' }) with timeout 5000ms
  - waiting for locator('h2').filter({ hasText: 'Projects Archive' })

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Public Pages', () => {
  4  |   test('Homepage loads correctly', async ({ page }) => {
  5  |     await page.goto('/');
  6  |     await expect(page).toHaveTitle(/Rio Alfian/);
  7  |   });
  8  | 
  9  |   test('Projects page loads correctly', async ({ page }) => {
  10 |     await page.goto('/projects');
> 11 |     await expect(page.locator('h2', { hasText: 'Projects Archive' })).toBeVisible();
     |                                                                       ^ Error: expect(locator).toBeVisible() failed
  12 |   });
  13 | 
  14 |   test('Blog page loads correctly', async ({ page }) => {
  15 |     test.setTimeout(60000); // 60s
  16 |     await page.goto('/blog');
  17 |     await expect(page.locator('text=Read')).first().toBeVisible();
  18 |   });
  19 | });
  20 | 
  21 | test.describe('Admin Dashboard', () => {
  22 |   test('Admin page redirects to login if unauthenticated', async ({ page }) => {
  23 |     await page.goto('/adminporto');
  24 |     await expect(page).toHaveURL(/.*\/login.*/);
  25 |   });
  26 | });
  27 | 
```