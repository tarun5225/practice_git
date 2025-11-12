import { test, expect } from '@playwright/test';
import { APIUtil } from '../Utils/APIUtil.js';
import testData from '../Utils/testData.json' assert { type: 'json' };


test.describe('Tatweer API Automation Task', () => {

  test('POST and GET user validations', async ({ request }) => {

    const api = new APIUtil(request, testData.baseURL, testData.headers);

    // Step 1: Send POST request to create user
    const postResponse = await api.createUser(testData.postPayload);
    expect(postResponse.status()).toBe(201);

    const postBody = await postResponse.json();
    console.log('POST Response:', postBody);
    expect(postBody.name).toBe(testData.postPayload.name);
    expect(postBody.job).toBe(testData.postPayload.job);
    expect(postBody.id).toBeTruthy();

    // Step 2: Send GET request with delay=3
    const getResponse = await api.getUsersWithDelay(testData.delay);
    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();
    console.log('GET Response:', getBody);

    const firstUser = getBody.data[0];

    // Step 3: Validate data not null
    expect(firstUser.id).not.toBeNull();
    expect(firstUser.email).not.toBeNull();
    expect(firstUser.first_name).not.toBeNull();
    expect(firstUser.avatar).not.toBeNull();
  });
});
