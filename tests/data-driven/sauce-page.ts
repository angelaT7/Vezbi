import { expect,type Locator, type Page} from '@playwright/test'; 
import * as  fs from 'fs';
const data = JSON.parse(fs.readFileSync('..\\Vezbi\\tests\\data-driven\\data-driven-file.json', 'utf-8'));

export class sauceDataDriven {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator; 
    readonly loginBtn: Locator;

    constructor(page: Page){
        this.page = page;
        this.username = page.locator('[data-test=\"username\"]');
        this.password = page.locator('[data-test=\"password\"]');
        this.loginBtn = page.locator('[data-test=\"login-button\"]');
    }

    async goto() {
        await this.page.goto('https://saucedemo.com');
       
    }
    async enterUsername(user: string){
        await this.username.fill(user);
    }
    async enterpassword(user: string){
        await this.password.fill(user);
    }
    async clickLongIn(){
        await this.loginBtn.click();
    }


}