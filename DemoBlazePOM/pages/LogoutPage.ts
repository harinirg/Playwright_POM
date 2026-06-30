import {Page,Locator} from "@playwright/test"
export class LogoutPage{
    readonly page:Page;
    readonly logout:Locator;
    constructor(page:Page){
        this.page=page;
        this.logout=page.getByRole("link",{name:"Log out"});
    }
    async Logout(){
        await this.logout.click();
    }
}