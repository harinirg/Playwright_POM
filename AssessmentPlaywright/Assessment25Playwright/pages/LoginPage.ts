import {Page,Locator} from "@playwright/test"
export class LoginPage{
    readonly page:Page;
    readonly LoginTitle:Locator;
    readonly email:Locator;
    readonly password:Locator;
    readonly LoginButton:Locator;
    readonly Logout:Locator;
    readonly errormsg:Locator;
    constructor(page:Page){
        this.page=page;
        this.LoginTitle=page.locator('//h2[text()="Returning Customer"]')
        this.email=page.getByPlaceholder("E-Mail Address");
        this.password = page.locator('input[name="password"]');
        this.LoginButton=page.getByRole('button', { name: 'Login' });
        this.Logout=page.getByRole("link",{name:"Logout"});
        this.errormsg = page.getByText('Warning: No match for E-Mail Address and/or Password.');
    }
    async login(email:string,password:string){
        await this.email.fill(email);
        await this.password.fill(password);
        await this.LoginButton.click();
    }
}
