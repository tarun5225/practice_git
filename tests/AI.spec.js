// @ts-check
import { test } from '@playwright/test';
import { ai } from '@zerostep/playwright';

test('AI test', async ({ page }) => {
  const aiArgs = { page, test };
  await page.goto('https://gamesystemrequirements.com/');

  await ai("click on Accept or Agree button on the privacy popup", aiArgs);
  
  await page.waitForTimeout(3_000);
  
  await ai("click on 'Mafia: The Old Country' system requirements link", aiArgs);

   await page.waitForTimeout(2_000);
  // ✅ Scroll to the middle of the page
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight / 2);0

  });


  const dropdown = page.locator('#device_id');
  dropdown.selectOption('c01');


 //await page.locator('#device_id').selectOption('c01');

 await ai("click on Compare button", aiArgs);


  
});


