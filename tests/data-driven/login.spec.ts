import {test,expect, type Page} from '@playwright/test';
import { sauceDataDriven } from './sauce-page';
import * as fs from 'fs';
const users = JSON.parse(fs.readFileSync('..\\Vezbi\\tests\\data-driven\\data-driven-file.json', 'utf-8'));

users.forEach((user) => {
    test(`Data Driven Login ${user.username}`, async ({page}) => {
        const saucePage = new sauceDataDriven(page);

        await saucePage.goto();
        await saucePage.enterUsername(user.username);
        await saucePage.enterpassword(user.password);
        await saucePage.clickLongIn();

    });

});


