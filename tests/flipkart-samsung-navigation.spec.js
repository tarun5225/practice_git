// @ts-check
const { test, expect } = require('@playwright/test');

test('Flipkart navigation and Samsung S24 FE selection', async ({ page }) => {
  // 1. Go to Flipkart
  await page.goto('https://www.flipkart.com/', { waitUntil: 'domcontentloaded' });

  // 2. Close login popup if it appears
  try {
    const closeLogin = page.locator('button:has-text("✕")');
    if (await closeLogin.isVisible({ timeout: 4000 })) {
      await closeLogin.click();
    }
  } catch {}

  // 3. Navigate to "Mobiles & Tablets" (handle both link and menu)
  let navSuccess = false;
  try {
    // Try direct link
    const navLink = page.getByRole('link', { name: /Mobiles & Tablets/i });
    if (await navLink.isVisible({ timeout: 5000 })) {
      await navLink.click();
      navSuccess = true;
    }
  } catch {}
  if (!navSuccess) {
    // Try menu navigation
    try {
      const menu = page.locator('div:has-text("Mobiles & Tablets")').first();
      await menu.hover();
      await menu.click();
      navSuccess = true;
    } catch {}
  }
  // Wait for navigation
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);

  // 4. Find and click on Samsung Galaxy S24 FE 5G (Graphite, 256 GB)
  // Try to find the product card or link
  let productFound = false;
  const productText = 'Samsung Galaxy S24 FE 5G (Graphite, 256 GB)';
  try {
    const product = page.getByText(productText, { exact: false });
    await product.first().waitFor({ state: 'visible', timeout: 15000 });
    await product.first().click();
    productFound = true;
  } catch {}
  if (!productFound) {
    // Try scrolling and searching again
    for (let i = 0; i < 4; i++) {
      await page.evaluate(() => window.scrollBy(0, window.innerHeight));
      await page.waitForTimeout(1000);
      try {
        const product = page.getByText(productText, { exact: false });
        if (await product.first().isVisible({ timeout: 2000 })) {
          await product.first().click();
          productFound = true;
          break;
        }
      } catch {}
    }
  }
  expect(productFound).toBeTruthy();
});
