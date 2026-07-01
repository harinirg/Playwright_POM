import {Page,Locator} from "@playwright/test"
export class HomePage{
    readonly page:Page;
    readonly myAccount:Locator;
    readonly loginlink:Locator;
    readonly registerlink:Locator;
    constructor(page:Page){
        this.page=page;
        this.myAccount = page.locator(".dropdown-toggle[title='My Account']");
        this.loginlink=page.getByRole("link",{name:"Login"});
        this.registerlink=page.getByRole("link",{name:"Register"});
    }
    async navigate(url:string){
        await this.page.goto(url, {
            waitUntil: "domcontentloaded"
        });
    }
        async clicklogin(){
            await this.myAccount.click();
            await this.loginlink.click();
        }
        async clickregister(){
            await this.myAccount.click();
            await this.registerlink.click();
        }
    }
