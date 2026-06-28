import { test, expect } from '@playwright/test';
test('Input field', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/simple-form-demo/');
    await page.fill('#sum1', '10');
    await page.fill('#sum2', '20');
    await page.click("//button[normalize-space()='Get Sum']");
    const result = page.locator('#addmessage');
    // Wait until the element has non-empty text before asserting
    await result.waitFor({ state: 'visible' });
    await expect(result).toContainText('30', { timeout: 10000 });
});