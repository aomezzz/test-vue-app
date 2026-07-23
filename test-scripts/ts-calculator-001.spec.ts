import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.calculator.net/bmi-calculator.html');
  await page.locator('#cage').click();
  await page.locator('#cage').click();
  await page.locator('#cage').fill('21');
  await page.locator('label:nth-child(2) > .rbmark').click();
  await page.locator('#cheightmeter').click();
  await page.locator('#cheightmeter').fill('167');
  await page.locator('#ckg').click();
  await page.locator('#ckg').fill('48');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await expect(page.locator('svg')).toContainText('BMI = 17.2');
});