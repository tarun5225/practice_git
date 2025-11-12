import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await page.getByRole('textbox', { name: 'email@example.com' }).click();
  await page.getByRole('textbox', { name: 'email@example.com' }).fill('tarun.sharma5225@gmail.com');
  await page.getByRole('textbox', { name: 'email@example.com' }).press('Tab');
  await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Abc@12345');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('checkbox').first().check();   //checkbox clicked on fashion

let messageText = '';   //----No products found text capture  ----by try and catch
try {
  const message = page.locator('text=No Products Found');
  await message.waitFor({ state: 'visible', timeout: 1000 });
  messageText = await message.textContent();
} catch (err) {
  messageText = 'No Products Found.';
}

console.log('Result:', messageText);

test.setTimeout(120000);

await page.getByRole('textbox', { name: 'Min Price' }).fill('500');

  
});