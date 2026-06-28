import { test, expect } from '@playwright/test';
test('DropDown Select', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/select-dropdown-demo/');
    await page.selectOption("#select-demo", {
        //lable:"Wednesday"
        //value:"Friday"
        index: 7
    })
    await page.waitForTimeout(3000);
    await page.selectOption("#multi-select", [
        { label: "Texas" },
        { index: 2 },
        { value: "Washington" },
    ])
})
