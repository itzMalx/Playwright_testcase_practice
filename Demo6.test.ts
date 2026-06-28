import { test, expect } from '@playwright/test';
test('Frames', async ({ page }) => {
    await page.goto('https://letcode.in/frame/');
    const allFrames = page.frames();
    console.log("No of Frames: " + allFrames.length);
    const frame = page.frameLocator('iframe[name="firstFr"]');
    await frame.locator("input[name='fname']").fill("Malavicka");
    await frame.locator("input[name='lname']").fill("Vijayakumar");
    await expect(frame.locator("input[name='fname']")).toHaveValue("Malavicka");
    await expect(frame.locator("input[name='lname']")).toHaveValue("Vijayakumar");
});