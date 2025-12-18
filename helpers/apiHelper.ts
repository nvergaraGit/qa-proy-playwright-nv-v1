import { APIRequestContext, expect } from '@playwright/test';

export class ApiHelper {
  constructor(private request: APIRequestContext) {}

  // =========================
  // BOOKS
  // =========================
  async getAllBooks() {
    const response = await this.request.get('/api/Book');
    expect(response.status()).toBe(200);
    return response.json();
  }

  async getBookById(bookId: number) {
    return this.request.get(`/api/Book/${bookId}`);
  }

  // =========================
  // USERS
  // =========================
  async createUser(userData: {
    firstName: string;
    lastName: string;
    username: string;
    password: string;
    confirmPassword: string;
  }) {
    const response = await this.request.post('/api/User', {
      data: userData
    });

    expect(response.status()).toBe(200);
    return response.json();
  }

  async login(username: string, password: string) {
    const response = await this.request.post('/api/Login', {
      data: { username, password }
    });

    expect(response.status()).toBe(200);
    return response.json(); // token
  }
}
