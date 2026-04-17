/*
FRAMES:These are the elements included in the webpages for external content.
IFrame: (Inline Frames)

To handle the elements inside the frame, first thing is to move the context to the frame and then we can perform actions on it.

*/

import{test, expect, Locator, Frame} from "@playwright/test";

test("Frames", async({page})=>{
    
    await page.goto("https://ui.vision/demo/webtest/frames/");

    //no.of frames
    const Frames:Array< Frame>=page.frames(); //This one gives array of frames
    //to get the length
    console.log("No. of Frames : "+Frames.length);

    //To locate the frame
    //Approach 1
    const frame=page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"}); //this returns a frame or null

    //to perform actions the frame we need to check whether the frame is available or not

    if(frame){
        await frame.locator('[name="mytext1"]').fill("Manikanta");

        //or we can use
        await frame.fill('[name="mytext1"]', "Manikanta");
    }else{
        console.log("No frame is available");
    }

    await page.waitForTimeout(2000);


    //approach 2 
    const frame2=page.frameLocator('[src="frame_2.html"]');
    const element:Locator=frame2.locator('[name="mytext2"]');
    await element.fill("Manikanta");

    await page.waitForTimeout(2000);


    //to get the inner child frames
    const frame3=page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"});
    

    if(frame3){
        await frame3.locator('[name="mytext3"]').fill("Manikanta");

    //To get the inner frames
    const childFrames=frame3.childFrames(); //retrive the array of child frames
    //by using indexing concept we can perform actions on the specific child frame
    console.log("No of child frames: "+ childFrames.length);

    const radio:Locator=childFrames[0].getByLabel("I am a human");
    await radio.check();

    await expect(radio).toBeChecked();

    }else{
        console.log("There is no frame3")
    }

    await page.waitForTimeout(3000);

})