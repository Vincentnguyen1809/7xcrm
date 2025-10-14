import { test, expect } from '@playwright/test';

const locales = ['en', 'vi'];

for (const locale of locales) {
  test(`homepage renders for ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('button', { name: /demo|đặt lịch/i })).toBeVisible();
  });
}
