const { test, expect, request } = require('@playwright/test'); // Used request method for API testing
const { APIutils } = require('./Utils/APIutil');
const loginPayload = { userEmail:"tarun.sharma5225@gmail.com", userPassword: "Abc@12345" };



let token;

test.beforeAll(async () => {                                 //used test.beforeAll to run once before all tests
   const apicontext = await request.newContext();       // Create a new API request context---CRC like CBC
   const apiUtils = new APIutils(apicontext, loginPayload);

   const loginResponse = await apicontext.post(              // Make a POST request to the login endpoint
    "https://rahulshettyacademy.com/client/",
      {
         data: loginPayload     
      });

   expect(loginResponse.ok()).toBeTruthy();                  // Assert that the response status is OK (200-299)
   const loginResponseJson = await loginResponse.json();     // Parse the response body as JSON
   token = loginResponseJson.token;     
   console.log (token);// extract the token from the response and  // You can use the token in your tests
  
});


test('login url test', async ({ page }) => {
  
  {

await page.addInitScript(value => {

    window.localStorage.setItem('token', value);

}, token );

  //await page.getByRole('textbox', { name: 'email@example.com' }).click();
  //await page.getByRole('textbox', { name: 'email@example.com' }).fill('tarun.sharma5225@gmail.com');
  //await page.getByRole('textbox', { name: 'email@example.com' }).press('Tab');
  //await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Abc@12345');
  //await page.getByRole('button', { name: 'Login' }).click();



  await page.goto("https://rahulshettyacademy.com/client/");
  await page.getByRole('button', { name: ' Add To Cart' }).nth(1).click();
  await page.getByRole('button', { name: 'Sign Out' }).click();
}});


//hi this is TARUN//