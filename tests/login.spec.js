import {test} from "@playwright/test";

test('login test', async({page})=>{

    await page.goto('https://freelance-learn-automation.vercel.app/login');
    await page.getByPlaceholder('Enter Email').fill('admin@email.com');
    await page.getByPlaceholder('Enter Password').fill('admin');
    await page.getByText('Sign in').last().click();
    
})