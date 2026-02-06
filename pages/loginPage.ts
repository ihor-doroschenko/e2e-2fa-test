import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto() {
    // Use absolute URL to remove baseURL doubt
    await this.page.goto('https://practicesoftwaretesting.com/auth/login');
  }

  async login(email: string, password: string) {
    // Email input (guaranteed selector)
    await this.page.locator('#email').fill(email);

    // Password input (HTML on this site uses id="password")
    await this.page.locator('#password').fill(password);

    // Submit button (form submit)
    await this.page.locator('[data-test="login-submit"]').click();
  }

  async waitForTotp() {
    await this.page.locator('#totp').waitFor({ state: 'visible' });
  }

  async submitTotp(code: string) {
    await this.page.locator('#totp').fill(code);
    await this.page.locator('[data-test="verify-totp"]').click();
  }

  async assertLoggedIn() {
    await this.page.locator('[data-test="nav-menu"]').waitFor();
  }
}
