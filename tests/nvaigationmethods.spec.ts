import{test,expect, Response} from '@playwright/test'

test("Navigation Methods",async ({page})=>{
    let response:Response|null = await page.goto("https://www.flipkart.com/",{
        timeout:200000,
        waitUntil:"load"
    });
    console.log(response?.status())

    await page.goto("https://www.amazon.com/",{
        waitUntil:"load"
    })

    await page.goBack({
        waitUntil:"load"
    })

    await page.goForward({
        waitUntil:"domcontentloaded"
    })

    await page.reload({
        waitUntil:'domcontentloaded'
    })

    let pagetitle = await page.title();
    console.log(pagetitle)

    let pageURL= await page.url();
    console.log(pageURL)
})
