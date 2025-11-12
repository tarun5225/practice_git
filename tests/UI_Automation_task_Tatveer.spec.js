const { test, expect } = require('@playwright/test');

test.describe('IELTS Online Tests Login Validation', () => {
  test('Invalid login credentials', async ({ page }) => {
    // Step 1: Open login page
    await page.goto('https://ieltsonlinetests.com/account/login?destination=/ielts-online-practice-tests-free');

    // Step 2: Add invalid username
    await page.getByPlaceholder('Please enter Username/Email').fill('xyzUSER');

    // Step 3: Add invalid password
    await page.getByPlaceholder('Please enter password').fill('ABCPASSWORD');

    // Step 4: Click login
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 5: Assert error message
    const errorMessage = await page.locator('text="You entered an invalid Email and/or Password combination. Please verify that you entered this information correctly."');
    await expect(errorMessage).toBeVisible();

    // Step 6: Print error message
   
    console.log(errorMessage);
  });
});
