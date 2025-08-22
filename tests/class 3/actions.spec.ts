import { test, expect } from '@playwright/test'; 
/* Ova se nadvoresni biblioteki sto gi imortirame
test e kontest
nstalirano mi e faker biblioteka, ima 2 nacini na importiranje:
import * as jf from '@faker-js/faker'
import{faker} from '@faker-js/faker'  */


test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await page.locator('.card-up').first().click();
  await page.getByText('Forms').click();
  await page.getByRole('listitem').click();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Angela');
  await page.getByRole('textbox', { name: 'First Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Terzin');
  await page.getByRole('textbox', { name: 'Last Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('angela@testem.com');
  await page.getByText('Male', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Mobile Number' }).click();
  await page.getByRole('textbox', { name: 'Mobile Number' }).fill('1234567892');
 
});