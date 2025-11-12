// @ts-check
const { test, expect } = require('@playwright/test');

test('Automate Mafia: The Old Country system requirements comparison', async ({ page }) => {
  // 1. Go to the website
  await page.goto('https://gamesystemrequirements.com/');

  // 2. If 'We value your privacy' popup appears, click Accept (search all iframes)
  let popupClosed = false;
  // Try main page first
  try {
    const acceptButton = page.locator('button:has-text("Accept")');
    if (await acceptButton.isVisible({ timeout: 2000 })) {
      await acceptButton.click();
      popupClosed = true;
    }
  } catch {}
  // If not closed, try all iframes
  if (!popupClosed) {
    for (const frame of page.frames()) {
      try {
        const frameAccept = frame.locator('button:has-text("Accept")');
        if (await frameAccept.isVisible({ timeout: 2000 })) {
          await frameAccept.click();
          popupClosed = true;
          break;
        }
      } catch {}
    }
  }
  // If overlay still exists, force remove it
  const overlaySelector = '#qc-cmp2-container';
  const overlayPresent = await page.$(overlaySelector);
  if (overlayPresent) {
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (el) el.remove();
    }, overlaySelector);
    // Also remove any full-page overlay divs
    await page.evaluate(() => {
      const overlays = Array.from(document.querySelectorAll('div')).filter(d => d.style.position === 'fixed' && d.offsetHeight > 300);
      overlays.forEach(d => d.remove());
    });
  }
  // Wait a moment to ensure overlay is gone
  await page.waitForTimeout(500);

  // 3. Click on 'Mafia: The Old Country system requirements'
  const mafiaLink = page.getByRole('link', { name: /Mafia: The Old Country system requirements/i });
  await mafiaLink.waitFor({ state: 'visible', timeout: 15000 });
  await mafiaLink.click();

  // 4. Wait for page to load and scroll to the middle
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight / 2);
  });

  // 5. Click dropdown and select 'king lappy latest' by label
  const dropdown = page.locator('#device_id');
  await dropdown.waitFor({ state: 'visible', timeout: 10000 });
  await dropdown.selectOption({ label: 'king lappy latest' });

  // 6. Click on 'Compare' button
  const compareBtn = page.getByRole('button', { name: 'Compare' });
  await compareBtn.waitFor({ state: 'visible', timeout: 10000 });
  await compareBtn.click();
});
