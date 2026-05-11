import { test, expect } from '@playwright/test';

// Starter smoke test — replace with real automation tasks
test('playwright is working', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
