import { test, expect } from '@playwright/test';

test('test-vue-about', async ({ page }) => {
  await page.goto('http://localhost:9999/');
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.locator('#app')).toContainText('This is an about page');
});