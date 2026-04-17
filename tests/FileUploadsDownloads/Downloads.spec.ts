import {test, expect, Locator } from "@playwright/test";

import fs from 'fs';

test("Download text file", async ({page})=>{


    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");

    await page.locator("textarea#inputText").fill("Welcome To Playwright");
    await page.getByRole("button", {name:"Generate and Download Text File"}).click();

    //start waiting for the download before clicking
    const [download]=await Promise.all([page.waitForEvent('download'), page.getByRole("link", {name:"Download Text File"}).click()]);

    //save the item to custom path
    const downloadPath = 'Downloads/testfile.txt';
    await download.saveAs(downloadPath); //path need to be mentioned

    //check if file exists in the path
    const fileExist =fs.existsSync(downloadPath);
    expect(fileExist).toBeTruthy();

    //cleanup the files after validation of downloaded files
    if(fileExist){
        fs.unlinkSync(downloadPath); //removes files from the path
    }
    await page.waitForTimeout(2000);


});

test("Download pdf file", async ({page})=>{


    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");

    await page.locator("textarea#inputText").fill("Welcome To Playwright");
    await page.getByRole("button", {name:"Generate and Download PDF File"}).click();

    //start waiting for the download before clicking
    const [download]=await Promise.all([page.waitForEvent('download'), page.getByRole("link", {name:"Download PDF File"}).click()]);

    //save the item to custom path
    const downloadPath = 'Downloads/testfile.pdf'; //path of the file
    await download.saveAs(downloadPath); //path need to be mentioned

    //check if file exists in the path
    const fileExist =fs.existsSync(downloadPath); //returns true if file exist and false no file exist.
    expect(fileExist).toBeTruthy();

    //cleanup the files after validation of downloaded files
    if(fileExist){
        fs.unlinkSync(downloadPath); //removes files from the path
    }
    await page.waitForTimeout(2000);


});


test.only("File Upload Assignment", async ({page})=>{


    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");

    //const [download] = await Promise.all([page.waitForEvent('download'), page.locator("input#filesToUpload").click()])

    const fileUploadBTN=page.locator("input#filesToUpload");

    await fileUploadBTN.setInputFiles('FileUploads/Postman_ResponseValidations.pdf');

    await expect(page.locator('ul#fileList>li')).toContainText("Postman_ResponseValidations");
    await page.waitForTimeout(3000);

});