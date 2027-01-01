import {test, expect,chromium} from "@playwright/test"

test("Launching youtue Binary",async({page})=>{
    await page.goto("https://www.youtube.com/");        
})