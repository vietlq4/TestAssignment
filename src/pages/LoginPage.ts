import { Page, Dialog } from "@playwright/test";
import { BasePage } from "./base/BasePage";
import { logger } from "../helper/logger";

export interface NegativeLoginScenario {
    tag: string;
    caseId: string;
    testCaseName: string;
    username: string;
    password: string;
    expectedError: string;
}

export class LoginPage extends BasePage {
    constructor(page?: Page) {
        super();
        if (page) {
            // @ts-ignore
            this.page = page;
        }
    }
    /**
     * Login with username and password
     * @param userName 
     * @param password 
     */
    public async login(userName: string, password: string): Promise<void> {
        // Wait for page to load
        await this.page.waitForLoadState('networkidle');
        
        // Username field
        const usernameField = this.page.getByRole('textbox', { name: 'Username' });
        await usernameField.waitFor({ state: 'visible', timeout: 15000 });
        await usernameField.fill(userName);
        logger.pageInfo(`Entered username: ${userName}`, 'LoginPage');
        
        // Password field
        const passwordField = this.page.getByRole('textbox', { name: 'Password' });
        await passwordField.waitFor({ state: 'visible', timeout: 15000 });
        await passwordField.fill(password);
        logger.pageInfo('Entered password', 'LoginPage');
        
        // Login button
        const loginButton = this.page.getByRole('button', { name: 'Login' });
        await loginButton.waitFor({ state: 'visible', timeout: 10000 });
        await loginButton.click();
        logger.pageInfo('Clicked Login button', 'LoginPage');
    }

    /**
     * Automatically dismisses dialog on the given page.
     */
    public autoDismissDialogs(): void {
        this.page.on('dialog', async (dialog: Dialog) => {
            logger.info(`Dismissing dialog: ${dialog.message()}`, 'LoginPage');
            await dialog.dismiss();
        });
    }
}

// Legacy function exports for backward compatibility
export async function login(page: Page, userName: string, password: string): Promise<void> {
    const loginPage = new LoginPage(page);
    await loginPage.login(userName, password);
}

export function autoDismissDialogs(page: Page): void {
    const loginPage = new LoginPage(page);
    loginPage.autoDismissDialogs();
}
