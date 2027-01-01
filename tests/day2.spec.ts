import {test,expect} from '@playwright/test'
test("running in different browsers and binaries",async ({page})=>{
    await page.goto("https://www.flipkart.com/");
})