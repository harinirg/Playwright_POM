import {test,expect} from '../fixtures/baseFixture'
import loginData from '../test-data/loginData.json'
test.describe("Dashboard Test",()=>{
    test.beforeEach(async({loginPage})=>{
        await loginPage.navigate()
        await loginPage.login(loginData.validUser.username,loginData.validUser.password);
    })
    test("Verify quickLaunch",async({dashboardPage})=>{
        await expect(dashboardPage.quickLaunch).toBeVisible();
    })
    test("Verify TimeatWork",async({dashboardPage})=>{
            await expect(dashboardPage.timeAtWorkCard).toHaveText('Time at Work');
    })

    test.afterEach(async({dashboardPage})=>{
        await dashboardPage.Logout();
    })
})
        
