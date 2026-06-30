import {test as base,expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import { LogoutPage } from '../pages/LogoutPage';
type Fixtures={
    loginPage:LoginPage;
    logoutPage:LogoutPage;
}
export const test=base.extend<Fixtures>({
    loginPage:async({page},use)=>{
        await use(new LoginPage(page));
    },
    logoutPage:async({page},use)=>{
        await use(new LogoutPage(page));
    }

});
export {expect};