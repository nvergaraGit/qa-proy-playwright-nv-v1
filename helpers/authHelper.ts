import { Page, APIRequestContext, expect } from '@playwright/test';
import { ApiHelper } from './apiHelper';

export class AuthHelper {
  // =========================
  // UI LOGIN
  // =========================
  static async loginUI(
    page: Page,
    username: string,
    password: string
  ) {
    await page.goto('/login');

    await page.fill('input[formcontrolname="username"]', username);
    await page.fill('input[formcontrolname="password"]', password);
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL('/');
  }

  // =========================
  // API LOGIN
  // =========================
  static async loginAPI(
    request: APIRequestContext,
    username: string,
    password: string
  ) {
    const api = new ApiHelper(request);
    return api.login(username, password); // devuelve token
  }

  // =========================
  // SET AUTH SESSION (API → UI)
  // =========================
  static async setAuthTokenInBrowser(
    page: Page,
    token: string
  ) {
    await page.addInitScript((authToken) => {
      localStorage.setItem('token', authToken);
    }, token);
  }
}
