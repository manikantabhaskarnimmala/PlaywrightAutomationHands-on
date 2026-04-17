import {test, expect} from "@playwright/test";

test("Assertions", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    //1. AUto-Retrying Assertion
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

    // AUto-retrying assertion will wait for the element to be visible
    await expect(page.getByText("Welcome to our store")).toBeVisible();
    await expect(page.getByText("Featured products")).toContainText("Featured products");

    //2. Non-retrying asstion
    const title =await page.title();
    expect(title).toBe('Demo Web Shop');

    const text =await page.getByText("Featured products").innerText();
    expect(text.toLowerCase()).toContain("featured products");


    //3. Negating Assertions
    expect(text.length).not.toBeLessThan(10);
    await expect(page.getByText("Featured products")).not.toContainText("Hello WOlrd");

    await page.waitForTimeout(2000);
});