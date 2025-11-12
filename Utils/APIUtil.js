export class APIUtil {
  constructor(request, baseURL, headers) {
    this.request = request;
    this.baseURL = baseURL;
    this.headers = headers;
  }

  async createUser(payload) {
    return await this.request.post(`${this.baseURL}/users`, {
      headers: this.headers,
      data: payload
    });
  }

  async getUsersWithDelay(delay) {
    return await this.request.get(`${this.baseURL}/users?delay=${delay}`, {
      headers: this.headers
    });
  }
}