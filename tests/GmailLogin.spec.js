const { test, expect } = require('@playwright/test');

test('Gmail Login Automation', async ({ page }) => {
  // Step 1: Navigate to Gmail login page
  await page.goto('https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Faccounts.google.com%2F&dsh=S-1139921415%3A1760771712861891&followup=https%3A%2F%2Faccounts.google.com%2F&ifkv=AfYwgwWYiTjrq2KbhbSxA9XkIArWBtD-6a32rwzpSN-OtRRe3NEDK0YnKXxJ_EewH_lmcERE7tuG&passive=1209600&flowName=GlifWebSignIn&flowEntry=ServiceLogin');

  // Step 2: Enter email
  await page.fill('input[type="email"]', 'tarun.sharma522591@gmail.com');

  // Step 3: Click on "Next" button
  await page.click('button:has-text("Next")');

  // Step 4: Wait for page to load
  await page.waitForLoadState('networkidle');

  // Step 5: Enter password
  await page.fill('input[type="password"]', '9211916374ismymom');

  // Step 6: Click on "Next" button
  await page.click('button:has-text("Next")');

  // Step 7: Click on "Continue" button
  await page.click('button:has-text("Continue")');

  // Step 8: Wait for popup and click "Cancel"
  await page.waitForSelector('text="Cancel"');
  await page.click('text="Cancel"');
});