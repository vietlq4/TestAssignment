import { test, expect } from '../../src/fixture/fixture';
import { autoDismissDialogs, NegativeLoginScenario } from '../../src/pages/LoginPage';
import fs from 'fs';
import path from 'path';

// Load scenarios from JSON file
const jsonPath = path.resolve(process.cwd(), 'resource/testdata/login.json');
const raw = fs.readFileSync(jsonPath, 'utf-8');
const negativeLoginData: NegativeLoginScenario[] = JSON.parse(raw);

test.describe('Test suite for login', { tag: ['@ui', '@login'] }, async () => {
    test('Verify that login successfull with admin role', { tag: ['@smoke', '@regression'] }, async ({ signIn, page, userInfo }) => {
        await test.step('Login by admin', async () => {
            const { LoginPage } = await import('../../src/pages/LoginPage');
            const loginPage = new LoginPage(signIn);
            await loginPage.login(userInfo.username, userInfo.password);
        })
        await test.step('Dismiss dialog', async () => {
            autoDismissDialogs(page)
        })
        await test.step('Verify that user will be automatically redirected to Dashboard page after login', async () => {
            const dashboardHeading = page.locator('h6');
            await expect(dashboardHeading).toHaveText(/^(Dashboard|仪表盘)$/);
        })
    });
    
    for (const scenario of negativeLoginData) {
        test(
            `${scenario.caseId} - ${scenario.testCaseName}`, { tag: scenario.tag },
            async ({ signIn }) => {
                await test.step('Enter user name, password and click on Login button', async () => {
                    const { LoginPage } = await import('../../src/pages/LoginPage');
                    const loginPage = new LoginPage(signIn);
                    await loginPage.login(scenario.username, scenario.password);
                })
                await test.step('Verify can not login and error message should be displayed', async () => {
                    if (scenario.username === ' ' && scenario.password === ' ') {
                        await expect(signIn.getByText(scenario.expectedError)).toHaveCount(2)
                    } else {
                        await expect(signIn.getByText(scenario.expectedError)).toBeVisible()
                    }
                })
            }
        );
    }
})
