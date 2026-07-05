/*email : mayank@gmail.com
  password : Qwertyui1@
*/


import{expect, test} from "@playwright/test";

test('sign up', async({page})=>{

      await page.goto('https://freelance-learn-automation.vercel.app/signup');
      await page.getByPlaceholder('Name').fill('shubham');
      const uniqueEmail = `shubham_${Date.now()}@gmail.com`;
      await page.getByPlaceholder('Email').fill(uniqueEmail);
      await page.getByPlaceholder('Password').fill('shubham');
      await page.getByRole('checkbox', { name: 'Selenium' }).check();
      await page.locator('#gender1').check();
      await page.locator('#state').selectOption('Uttar Pradesh');
      await page.locator('#hobbies').selectOption('Singing');
      await page.getByText('Sign up').last().click();
  

    await expect(page).toHaveURL('https://freelance-learn-automation.vercel.app/login');
    await page.getByRole('textbox', { name: 'Enter Email' }).fill(uniqueEmail);
    await page.getByRole('textbox', { name: 'Enter Password' }).fill('shubham');
    await page.getByRole('button', { name: 'Sign in' }).click();

      })

      
    

      