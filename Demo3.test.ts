import { test, expect } from "@playwright/test";
test('get alert text', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/');
    page.on("dialog", async alert =>{
        const text =alert.message();
        console.log(text);
        await alert.dismiss();
    })
    await page.waitForTimeout(2000)
    await page.getByRole("button", { name: "Click Me" }).nth(1).click();
    await expect(page.locator('#confirm-demo')).toContainText('Cancel!');
    await page.close();
});