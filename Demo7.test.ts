import { test, expect } from '@playwright/test';
test('Frames2', async ({ page }) => {
    await page.goto("https://letcode.in/frame");
    const frame1 = page.frameLocator('iframe[name="firstFr"]');
    await frame1.locator("input[name='fname']").fill("Malu");
    await frame1.locator("input[name='lname']").fill("V");
    await expect(frame1.locator("p")).toContainText("You have entered");
    await expect(frame1.locator("p")).toContainText("Malu");
    await expect(frame1.locator("p")).toContainText("V");
    const innerFrame = frame1.frameLocator("iframe[src='/innerframe']");
    await innerFrame.locator("input[name='email']").fill("mala@gmail.com");
    await page.waitForTimeout(3000);
});