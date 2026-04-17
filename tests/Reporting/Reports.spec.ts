/*
Generate the HTML report:
    cmd---> allure generate ./allure-results -o ./allure-report
Or, to clean old reports:
    cmd---> allure generate ./allure-results -o ./allure-report --clean
Open the report in your browser:
    cmd---> allure open ./allure-report

*/


import { test, expect, Page } from "@playwright/test";
let page: Page;


test.beforeAll("opens browser", async ({ browser }) => {
    page = await browser.newPage();
})

test.beforeEach("Opens Url", async () => {
    await page.goto("https://demowebshop.tricentis.com/")
})

test("Checks the url", async()=>{
    const url = await page.title();
    expect(url).toBe("Demo Web Shop22")
})


test("checks the image", async()=>{
    const image=page.getByAltText("Tricentis Demo Web Shop");
    await expect(image).toBeVisible();
})

test.afterAll("closes the browser", async()=>{
    await page.close(); 
})