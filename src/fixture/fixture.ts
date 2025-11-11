import { test as baseTest, Page } from '@playwright/test';
import { envHelper } from '../helper/environment';
import { LoginPage } from '../pages/LoginPage';

type UserInfo = {
  username: string;
  password: string;
};

type Fixtures = {
  userInfo: UserInfo;
  signIn: Page;
  authenticatedPage: Page;
};

const test = baseTest.extend<Fixtures>({
  userInfo: async ({}, use) => {
    const credentials = envHelper.getUserCredentials('admin');
    await use({
      username: credentials.username,
      password: credentials.password,
    });
  },

  signIn: async ({ page }, use) => {
    await page.goto(envHelper.getBaseUrl(), { waitUntil: 'networkidle' });
    await use(page);
  },

  authenticatedPage: async ({ page, userInfo }, use) => {
    await page.goto(envHelper.getBaseUrl(), { waitUntil: 'networkidle' });
    const loginPage = new LoginPage(page);
    await loginPage.login(userInfo.username, userInfo.password);
    await use(page);
  },
});

export { test };
export { expect } from '@playwright/test';
