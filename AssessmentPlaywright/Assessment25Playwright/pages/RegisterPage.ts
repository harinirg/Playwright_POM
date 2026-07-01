import {Page,Locator} from "@playwright/test"
export class RegisterPage{
    readonly page:Page;
    readonly registerTitle:Locator;
    readonly fname:Locator;
    readonly lname:Locator;
    readonly mail:Locator;
    readonly phone:Locator;
    readonly password:Locator;
    readonly passwordConfirm:Locator;
    readonly privacyPolicy:Locator;
    readonly continue:Locator;
    readonly confirmMsg:Locator;
    readonly confirmContinue:Locator;
    constructor(page:Page){
        this.page=page;
        this.registerTitle=page.locator('//h1[text()="Register Account"]')
        this.fname=page.getByPlaceholder("First Name");
        this.lname=page.getByPlaceholder("Last Name");
        this.mail=page.getByPlaceholder("E-Mail");
        this.phone=page.getByPlaceholder("Telephone");
        this.password = page.locator('input[name="password"]');
        this.passwordConfirm = page.locator('input[name="confirm"]');
        this.privacyPolicy=page.locator("//input[@name='agree']");
        this.continue=page.getByRole('button', { name: 'Continue' });
        this.confirmMsg=page.locator('//h1[text()="Your Account Has Been Created!"]');
        this.confirmContinue=page.getByRole("link",{name:"Continue"});
    }
    async personalDetails(fname:string,lname:string,email:string,telephone:string){
        await this.fname.fill(fname);
        await this.lname.fill(lname);
        await this.mail.fill(email);
        await this.phone.fill(telephone);
    }
    async passwordgenerate(pass:string,passconfirm:string){
        await this.password.fill(pass);
        await this.passwordConfirm.fill(passconfirm);
    }
    async registercontinue(){
        await this.privacyPolicy.click();
        await this.continue.click();
    }
    async registerconfirmation(){
        await this.confirmContinue.click();
    }

}
