import {test,expect} from '../fixtures/baseFixture'
import loginData from '../test-data/loginData.json'
test.describe('Login Test',()=>{
    test.beforeEach(async({loginPage})=>{
        await loginPage.navigate();
        await loginPage.login(loginData.validUser.username,loginData.validUser.password);
    })
    test("logout",async({loginPage,dashboardPage})=>{
        await dashboardPage.Logout();
        await expect(loginPage.loginbutton).toBeVisible();
    })
})
