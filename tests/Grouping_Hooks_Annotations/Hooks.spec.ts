import { test } from "@playwright/test";


test.beforeAll("Before All", async({})=>{
    console.log("Executes before all the tests");
})

test.afterAll("After All", async({})=>{
    console.log("Executes after all the tests");
})

test.beforeEach("Before Each", async()=>{
    console.log("Executes before the each tests");
});

test.afterEach("After Each", async()=>{
    console.log("Executes after the each tests");
});

test('Test 1', async () => {
    console.log("This is test1");
});

test('Test 2', async () => {
    console.log("This is test2");
});

test('Test 3', async () => {
    console.log("This is test3");
});

test('Test 4', async () => {
    console.log("This is test4");
});