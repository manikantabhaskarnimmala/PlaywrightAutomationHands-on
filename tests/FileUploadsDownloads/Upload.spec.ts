/*
we can simply upload the file using .setInputFile() 
And we can use the above method for 1 or multiple file uploads

*/

import {test, expect, chromium} from "@playwright/test";

test("Upload", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");    

    await page.locator("#singleFileInput").setInputFiles("FileUploads/Postman_ResponseValidations.pdf");

    await page.getByRole('button', {name: "Upload Single File"}).click();

    const status= page.locator("#singleFileStatus");

    await expect(status).toContainText("Postman_ResponseValidations.pdf");

    await page.waitForTimeout(3000);


});



test.only("Upload multiple files", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");    

    await page.locator("#multipleFilesInput").setInputFiles(['FileUploads/Postman_ResponseValidations.pdf', 'FileUploads/How+To+Create+Dummy+APIs.pdf'] );

    await page.getByRole('button').filter({hasText:"Upload Multiple Files"}).click();

    const status= page.locator("#multipleFilesStatus");

    await expect(status).toContainText("Postman_ResponseValidations.pdf");

    await page.waitForTimeout(3000);


});