
import { generateOTP } from "../lib/helpers/otp";
import { LoginPage } from "../pages/loginpage";
import { test, expect } from "@playwright/test";
import * as dotenv from "dotenv";

dotenv.config();

test("Login with 2FA enabled", async ({ page }) => {
  const playwrightEmail = process.env.PLAYWRIGHT_USERNAME;
  const playwrightPassword = process.env.PLAYWRIGHT_PASSWORD;
  const otpKey = process.env.OTP_KEY;

  const loginPage = new LoginPage(page);
  await loginPage.goto();

  await loginPage.login(playwrightEmail!, playwrightPassword!);

  await loginPage.waitForTotp();

  const otpCode = generateOTP(otpKey!);
  
  await loginPage.submitTotp(otpCode);
  await loginPage.assertLoggedIn();
});