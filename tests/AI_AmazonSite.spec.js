// @ts-check
const { test, expect } = require('@playwright/test');

test('Amazon search for iPhone 17 Air', async ({ page }) => {
  // 1. Go to Amazon India
  await page.goto('https://www.amazon.in/ref=nav_logo');

  // 2. Type in search bar and hit Enter
  const searchBox = page.locator('input#twotabsearchtextbox');
  await searchBox.waitFor({ state: 'visible', timeout: 10000 });
  await searchBox.fill('IPhone 17 Air');
  await searchBox.press('Enter');

  // 3. Wait for results to load
  await page.waitForSelector('span.a-color-state', { timeout: 10000 });
  expect(await page.url()).toContain('k=IPhone+17+Air');

  // 4. Search for the specific iPhone product and click it (use a unique substring for robustness)
  const productSubstring = 'iPhone Air 256 GB: Thinnest iPhone Ever';
  const productLink = page.getByText(productSubstring, { exact: false });
  await productLink.first().waitFor({ state: 'visible', timeout: 15000 });

  // 5. Wait for new page to open after clicking the product
  const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),
    productLink.first().click()
  ]);
  await newPage.waitForLoadState('domcontentloaded');

  // 6. Click on "Add to Cart" button
  const addToCartBtn = newPage.getByRole('button', { name: /Add to Cart/i });
  await addToCartBtn.waitFor({ state: 'visible', timeout: 15000 });
  await addToCartBtn.click();

  // 7. Click on "Go to Cart" button
  // Try both button and link, as Amazon may use either
  let goToCartBtn = newPage.getByRole('button', { name: /Go to Cart/i });
  if (!(await goToCartBtn.isVisible({ timeout: 4000 }).catch(() => false))) {
    goToCartBtn = newPage.getByRole('link', { name: /Go to Cart/i });
  }
  await goToCartBtn.waitFor({ state: 'visible', timeout: 10000 });
  await goToCartBtn.click();

  // Wait for cart page to load
  await newPage.waitForLoadState('domcontentloaded');
  // Click on trash icon button to delete item from cart (as per screenshot)
  // The trash icon button usually has aria-label="Delete" or type="submit" and is next to the quantity selector
  let deleteBtn = newPage.locator('input[aria-label="Delete"], input[value="Delete"]');
  if (!(await deleteBtn.first().isVisible({ timeout: 4000 }).catch(() => false))) {
    // Fallback: try button with aria-label or role
    deleteBtn = newPage.getByRole('button', { name: /Delete/i });
  }
  await deleteBtn.first().waitFor({ state: 'visible', timeout: 10000 });
  await deleteBtn.first().click();

  


});


//PROMPT TO AI:

//navigate to "https://www.amazon.in/ref=nav_logo"

//Type in search bar "IPhone 17 Air " and hit "enter"

//Search for "IPhone 17 Air" and click it

//Wait for "new page" to get open 

// Click on  "With Exchange" button

// click on  "Choose phone to exchange"

// wait for pop up to open 

// click on "Select Brand" and select "Apple"

//click on "Add to Cart" button



//wait for page to load

//click on "Go to Cart" button

//Delete Added item from Cart 