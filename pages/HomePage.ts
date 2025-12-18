import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async searchBook(book: string) {
    await this.page.fill('input[placeholder="Search books"]', book);
  }

  async addFirstBookToCart() {
    await this.page.click('button:has-text("Add to Cart")');
  }
}
