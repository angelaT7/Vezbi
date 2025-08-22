import {expect,type Locator, type Page} from '@playwright/test'
import * as fs from 'fs';
const login=JSON.parse(fs.readFileSync('..\\Vezbi\\tests\\saucedemo\\login-variables.json', 'utf-8'));


// kreiram klasa sto mozam da ja importiram vo drug fajl

export class sauceDemoClass {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginBtn: Locator;


    constructor(page: Page) {
        this.page = page; 
        this.username = page.locator(login.username);
        this.password = page.locator(login.password);
        this.loginBtn = page.locator(login.loginBtn);
    }

    
// Metodi (edna akcija vo edna metoda)

    // URL from the config file
    async goto() {
        await this.page.goto("https://saucedemo.com");
    }

    // Hardcoded variable
    async enterUsername(){
        await this.username.fill("standard_user");
    }

    async enterPassword(pass){
        await this.password.fill(pass);
    }

    async clickLogin(){
        await this.loginBtn.click();
    }


    // Aplication actions (povekje akcii grupirame vo edna metoda)

    async logInForm(username, pass){
        await this.page.goto('/');
        await this.username.fill(username);
        await this.password.fill(pass);
        await this.loginBtn.click();
    }

}