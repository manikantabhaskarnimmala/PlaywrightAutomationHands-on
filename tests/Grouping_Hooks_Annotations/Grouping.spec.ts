import { test, expect } from '@playwright/test';

/*
OUTPUT:
[chromium] › tests\Grouping\Grouping.spec.ts:3:5 › Test 1
This is test1
[chromium] › tests\Grouping\Grouping.spec.ts:11:5 › Test 3                                                                             
This is test3
[chromium] › tests\Grouping\Grouping.spec.ts:7:5 › Test 2
This is test2
[chromium] › tests\Grouping\Grouping.spec.ts:15:5 › Test 4
This is test4
  4 passed (5.6s)

So by default Playwright follows fully parallel execution, to disable that we need to make fullyParallel to false in config.ts file

After making changes in config.ts file, output is 
[chromium] › tests\Grouping\Grouping.spec.ts:3:5 › Test 1
This is test1
[chromium] › tests\Grouping\Grouping.spec.ts:7:5 › Test 2
This is test2
[chromium] › tests\Grouping\Grouping.spec.ts:11:5 › Test 3                                                                             
This is test3
[chromium] › tests\Grouping\Grouping.spec.ts:15:5 › Test 4
This is test4
  4 passed (2.6s)
*/

// Now i want to group the tests for that we need to use test.describe() blocks


test.describe('Group1', async () => {
    test('Test 1', async () => {
        console.log("This is test1");
    });

    test('Test 2', async () => {
        console.log("This is test2");
    });

});

test.describe('Group2', async () => {

    test('Test 3', async () => {
        console.log("This is test3");
    });

    test('Test 4', async () => {
        console.log("This is test4");
    });

});

//To execute the particular specific group
// cmd: npx playwright test filename --grep DescribeGroupName