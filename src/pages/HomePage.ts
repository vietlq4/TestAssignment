import { Page } from "@playwright/test";
import { BasePage } from "./base/BasePage";
import { logger } from "../helper/logger";

export interface SearchScenario {
    tag: string;
    caseId: string;
    testCaseName: string;
    searchfiled: string;
    value: string;
    expectResults: boolean;
}

export class HomePage extends BasePage {
    constructor(page?: Page) {
        super();
        if (page) {
            // @ts-ignore
            this.page = page;
        }
    }
    /**
     * Search field locator
     */
    public searchField(searchField: string): string {
        return `//label[text()='${searchField}']/parent::div/following-sibling::div/input`;
    }

    /**
     * Navigate to Admin page
     */
    public async navigateToAdmin(): Promise<void> {
        await this.page.click('a[href*="viewAdminModule"]');
        logger.pageInfo('Navigated to Admin page', 'HomePage');
    }

    /**
     * Search by field and value
     */
    public async searchByField(field: string, value: string): Promise<void> {
        await this.fillText(this.page.locator(this.searchField(field)), value);
        logger.pageInfo(`Filled search field ${field} with value: ${value}`, 'HomePage');
        await this.clickButtonByName('Search');
        logger.pageInfo('Clicked Search button', 'HomePage');
    }
}
