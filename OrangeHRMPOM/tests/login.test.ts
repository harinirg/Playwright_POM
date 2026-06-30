import {test,expect} from '../fixtures/baseFixture'
import loginData from '../test-data/loginData.json'
test.describe('Login Test',()=>{
    test.beforeEach(async({loginPage})=>{
        await loginPage.navigate();
    });
    test('ValidLogin',async({loginPage,dashboardPage})=>{
        await loginPage.login(loginData.validUser.username,loginData.validUser.password);
        await expect(dashboardPage.DashboardTitle).toHaveText('Dashboard');
        });
    test('InvalidLogin',async({loginPage})=>{
        await loginPage.login(loginData.invalidUser.username,loginData.invalidUser.password);
        await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
    })
})