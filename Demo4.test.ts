import { test, expect } from "@playwright/test";
test('get alert text', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/');
    page.on("dialog", async alert =>{
        const text =alert.defaultValue();
        console.log(text);
        await alert.accept("Malavicka");
    })
    await page.waitForTimeout(2000)
    await page.getByRole("button", { name: "Click Me" }).nth(2).click();
    await expect(page.locator('#prompt-demo')).toContainText('Malavicka');
    await page.close();
});