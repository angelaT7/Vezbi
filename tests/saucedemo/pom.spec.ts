import {test,expect, type Page} from '@playwright/test';
import { sauceDemoClass,  } from './saucedemo-page';

test('Login to Sauce Demo Page', async({page}) => {
    const saucedemoClass = new sauceDemoClass(page);
    
    saucedemoClass.goto();
    await saucedemoClass.enterUsername();
    await saucedemoClass.enterPassword('secret_sauce');
    await saucedemoClass.clickLogin();

})