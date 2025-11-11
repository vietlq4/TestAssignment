import { Page, Locator } from "@playwright/test";
import { pageFixture } from "../../hooks/browserContextFixture";
import { logger } from '../../helper/logger';

export class BasePage {
    protected baseUrl: string = '';
    protected _page?: Page;
    
    get page(): Page {
        return this._page || pageFixture.page;
    }
    
    set page(page: Page) {
        this._page = page;
    }

    public async navigate(url: string): Promise<void> {
        logger.info('Navigating to URL...', 'basePage');
        await this.page.goto(url);
    }

    public async waitAndClickByRole(role: string, name: string): Promise<void> {
        const element = await this.page.getByRole(role as any, { name: name });
        await element.click();
    }

    public async waitAndClick(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
    }

    public async waitAndClickSelector(selector: string): Promise<void> {
        await this.page.waitForSelector(selector);
        await this.page.click(selector);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }

    async waitForElement(selector: string, timeout?: number) {
        const waitTimeout = timeout || 30000;
        await this.page.waitForSelector(selector, { timeout: waitTimeout });
    }

    async clickElement(selector: string) {
        await this.waitForElement(selector);
        await this.page.click(selector);
    }

    async fillInput(selector: string, value: string) {
        await this.waitForElement(selector);
        await this.page.fill(selector, value);
    }

    async selectOption(selector: string, value: string | { label: string } | { value: string }) {
        await this.waitForElement(selector);
        await this.page.selectOption(selector, value);
    }

    async getText(selector: string): Promise<string> {
        await this.waitForElement(selector);
        return await this.page.textContent(selector) || '';
    }

    async isElementVisible(selector: string): Promise<boolean> {
        try {
            await this.waitForElement(selector, 5000);
            return await this.page.isVisible(selector);
        } catch {
            return false;
        }
    }

    async waitForNavigation() {
        await this.page.waitForLoadState('networkidle');
    }

    async clickAtPositionFollowSelector(selector: string, x: number, y: number) {
        const element = this.page.locator(selector);
        await element.click({ position: { x, y } });
    }

    // Helper methods for common actions
    async fillText(locator: Locator, value: string): Promise<void> {
        await locator.click();
        await locator.fill(value);
    }

    async clickButtonByName(buttonName: string): Promise<void> {
        await this.page.getByRole('button', { name: buttonName }).click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async search(placeHolder: string, value: string): Promise<void> {
        await this.page.getByPlaceholder(placeHolder).click();
        await this.page.getByPlaceholder(placeHolder).fill(value);
        await this.page.waitForLoadState('domcontentloaded');
    }
}

