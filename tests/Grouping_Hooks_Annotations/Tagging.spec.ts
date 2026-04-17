/* Tagging : it is used to organise the test suites like sanity, regression, smoke etc.

    To run the particular suite
    npx playwright test filename --grep "@tagname";

    To run the a suite if a particular suite is there if test is tagged with multiple suites
    npx playwright test filename --grep "(?=.*@tagname )"
                    or with more tags
    npx playwright test filename --grep "(?=.*@tagname)" "(/=.*@tagname)"                  




*/

import { test, expect, Page } from "@playwright/test";
//  test("@smoke check url", async({page})=>{
//     await page.goto("https://automationexercise.com/");
//     await expect(page).toHaveTitle(/google/i);                                                                                         
//  });

//  test("@smoke @sanity Check title", async({page})=>{
//     await page.goto("https://automationexercise.com/");
//     await expect(page).toHaveURL("https://automationexercise.com/");
//  });
let page: Page;

test.describe('Tests', async () => {
    test.beforeEach("launch url", async ({ browser }) => {
        page = await browser.newPage();
        await page.goto("https://automationexercise.com/");
    });

    test.afterAll("Close Browser", async () => {
        await page.close();
    });

    test("Check url", { tag: ["@smoke"] }, async ({ }) => {
        await expect(page).toHaveTitle(/Automation Exercise/i);
    });

    test("Check title", { tag: ["@smoke", "@sanity"] }, async ({ }) => {
        await expect(page).toHaveURL("https://automationexercise.com/");
    });

    test("Verify Store element", { tag: ["@sanity", "@regression"] }, async ({ }) => {
        const productsElement = page.getByRole('link', { name: "Products" });
        await expect(productsElement).toBeVisible();
    });

    test("Verify search box", { tag: ["@regression"] }, async ({ }) => {
        await expect(page.getByRole('img', { name: "Website for automation practice" })).toBeVisible();
    });
})


