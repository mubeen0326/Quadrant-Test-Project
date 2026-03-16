import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {

  // Open website
  await page.goto('https://example.com/login');

  // Enter username
  await page.fill('#username', 'testuser');

  // Enter password
  await page.fill('#password', 'password123');

  // Click login button
  await page.click('#loginButton');

  // Verify successful login
  await expect(page).toHaveURL('https://example.com/dashboard');

});