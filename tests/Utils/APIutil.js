/*

const { request } = require('@playwright/test');
const fs = require('fs');

exports.getLoginToken = async () => {
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post(
    "https://rahulshettyacademy.com/api/ecom/auth/login",
    { data: { userEmail: "tarun.sharma5225@gmail.com", userPassword: "Abc@12345" } }
  );
  const responseJson = await loginResponse.json();
  const token = responseJson.token;

  fs.writeFileSync('token.json', JSON.stringify({ token }, null, 2));
  return token;
};
 
*/