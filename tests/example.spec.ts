import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });

test('should calculate sum, subtraction and multiplication', async ({ page }) => {
  // Open Angular application
  await page.goto('/');

  await page.getByPlaceholder('Enter number 1').fill('10');
  await page.getByPlaceholder('Enter number 2').fill('5');
  await page.getByRole('button', { name: 'Calculate' }).click();

  // Verify results
  await expect(page.getByText('Addition : 150')).toBeVisible();
  await expect(page.getByText('Substraction : 5')).toBeVisible();
  await expect(page.getByText('Multiplication : 50')).toBeVisible();

});