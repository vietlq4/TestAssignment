import { test, expect } from '../../src/fixture/fixture';
import { SearchScenario, HomePage } from '../../src/pages/HomePage';
import fs from 'fs';
import path from 'path';

const jsonPath = path.resolve(process.cwd(), 'resource/testdata/search.json');
const raw = fs.readFileSync(jsonPath, 'utf-8');
const searchScenarios: SearchScenario[] = JSON.parse(raw);

test.describe('Data-driven: Employee Search Feature', () => {
    for (const scenario of searchScenarios) {
        test(`${scenario.caseId} - ${scenario.testCaseName}`, async ({ authenticatedPage, page }) => {
            const homePage = new HomePage(authenticatedPage);
            
            // Ensure we're on Admin page
            await homePage.navigateToAdmin();
            await expect(authenticatedPage).toHaveURL(/admin/);
            
            await test.step('Fill search value to user name field', async () => {
                await homePage.searchByField(scenario.searchfiled, scenario.value);
            })
            
            if (scenario.expectResults) {
                await expect(authenticatedPage.locator('div.oxd-table-card')).toHaveCount(1)
                await expect(authenticatedPage.getByText(scenario.value).nth(1)).toBeVisible()
            } else {
                const noRecords = authenticatedPage.locator('span.oxd-text:has-text("No Records Found")');
                await expect(noRecords).toBeVisible();
            }
        });
    }
});
