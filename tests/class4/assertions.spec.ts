import {test, expect, type Page} from'@playwright/test'; 
import * as fs from 'fs';
import {faker}from '@faker-js/faker';

test.describe('Test Using faker bibliotecy', () => {
                                       

test('Using faker library', async ({page}) => { 
        await page.goto('https://demoqa.com/automation-practice-form');
        await page.getByRole('textbox', { name: 'First Name' }).click();
        await expect.soft(page.locator('h1')).toContainText('Practice Form');

        await page.getByRole('textbox', { name: 'First Name' }).fill(faker.person.firstName());
        await page.getByRole('textbox', { name: 'Last Name' }).click();
        await page.getByRole('textbox', { name: 'Last Name' }).fill(faker.person.lastName());
        await expect(page.locator('#genterWrapper')).toContainText('Male');
        await expect(page.locator('#hobbiesWrapper')).toContainText('Hobbies');
        await expect(page.locator('#genterWrapper')).toContainText('Gender');
    })
    })