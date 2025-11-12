const { test, expect, request } = require('@playwright/test');

const loginPayload = {
  userEmail: "tarun.sharma5225@gmail.com",
  userPassword: "Abc@12345"
};

let token;

test.beforeAll(async () => {
  const apiContext = await request.newContext();

  // ✅ Use the correct login API endpoint
  const loginResponse = await apiContext.post(
    "https://rahulshettyacademy.com/api/ecom/auth/login",
    { data: loginPayload }
  );

  expect(loginResponse.ok()).toBeTruthy();

  const loginResponseJson = await loginResponse.json(); // ✅ Now returns valid JSON
  token = loginResponseJson.token;

  console.log("Token:", token);
});

test('login url test', async ({ page }) => {
  await page.addInitScript(value => {
    window.localStorage.setItem('token', value);
  }, token);

  await page.goto("https://rahulshettyacademy.com/client/");
  await page.getByRole('button', { name: ' Add To Cart' }).nth(1).click();
  await page.getByRole('button', { name: 'Sign Out' }).click();
});





  //fs.writeFileSync('token.json', JSON.stringify({ token }, null, 2)); ----------------- // ✅ Save token for reuse
//});