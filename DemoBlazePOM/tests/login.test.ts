import {test,expect} from '../fixtures/baseFixture'
import loginData from '../test-data/loginData.json'
test.describe('Login Test',()=>{
    test.beforeEach(async({loginPage})=>{
        await loginPage.navigate();
    })
    test("validLogin",async({loginPage})=>{
        await loginPage.login(loginData.validUser.username,loginData.validUser.password);
        await expect(loginPage.welcomemsg).toHaveText("Welcome Admin");
    });
    test("invalid",async({page,loginPage})=>{
        await loginPage.login(loginData.invalidUser.username,loginData.invalidUser.password);
        page.on("dialog", async (alert) => {
        expect(alert.message()).toBe("Wrong password.");
        await alert.accept();
        });
    });
    test('Empty Credentials', async({loginPage})=>{
        await loginPage.login(loginData.emptyCredential.username,loginData.emptyCredential.password);
        loginPage.page.on("dialog", async (alert) => {
        expect(alert.message()).toBe("Please fill out Username and Password.");
        await alert.accept();
        });       
    });
})