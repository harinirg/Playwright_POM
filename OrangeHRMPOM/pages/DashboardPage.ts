import {Page,Locator} from '@playwright/test'
export class DashboardPage{
    readonly page:Page;
    readonly DashboardTitle:Locator;
    readonly quickLaunch:Locator;
    readonly timeAtWorkCard:Locator;
    readonly profile:Locator;
    readonly logout:Locator;
    constructor(page:Page){
        this.page=page;
        this.DashboardTitle=page.locator("h6");
        this.quickLaunch=page.getByText('Quick Launch');
        this.timeAtWorkCard=page.getByText('Time at Work');
        this.profile=page.locator(".oxd-userdropdown-tab");
        this.logout = page.getByRole('menuitem', { name: 'Logout' });
    }
    async getDashboardTitle(){
        return await this.DashboardTitle.textContent();
    }
    async Logout() {
    //console.log("Before profile click");
    await this.profile.click();
    //console.log("Profile clicked");
    await this.logout.click();
    //console.log("Logout clicked");
}
}