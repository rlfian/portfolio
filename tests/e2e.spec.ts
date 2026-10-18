import { test, expect } from '@playwright/test';

test.describe('Public Pages', () => {
  test('Homepage loads correctly', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Rio Alfian').first()).toBeVisible();
  });

  test('Projects page loads correctly', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('text=Archive').first()).toBeAttached();
  });

  test('Blog page loads correctly', async ({ page }) => {
    await page.goto('/blog');
    await expect(page.locator('text=Read').first()).toBeAttached();
  });
});
