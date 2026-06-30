import {Page,Locator} from "@playwright/test"
export class LoginPage{
    readonly page:Page;
    readonly loginbutton:Locator;
    readonly username:Locator;
    readonly password:Locator;
    readonly submit:Locator;
    readonly welcomemsg:Locator;
    constructor(page:Page){
        this.page=page;
        this.loginbutton=page.getByRole("link",{name:"Log in"});
        this.username=page.locator('#loginusername')
        this.password=page.locator('#loginpassword')
        this.submit=page.getByRole("button",{name:"Log in"});
        this.welcomemsg=page.getByRole("link",{name:"Welcome Admin"});
    }
    async navigate(){
        await this.page.goto(process.env.BASE_URL!, {
        waitUntil: 'domcontentloaded'
    });
    }
    async login(username:string,password:string){
        await this.loginbutton.click();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.submit.click();
    }
    async successmsg(){
        return await this.welcomemsg.textContent();
    }
}