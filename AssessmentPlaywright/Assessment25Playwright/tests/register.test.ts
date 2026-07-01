import { test, expect } from '../fixtures/basefixture';
import registerData from '../test-data/registerData.json';

test.describe('Register Test', () => {

    test.beforeEach(async ({ homePage }) => {
        await homePage.navigate(process.env.BASE_URL!);
        await homePage.clickregister();
    });
    test('Validate New User Registration @smoke', async ({registerPage }) => {
        await expect(registerPage.registerTitle).toHaveText('Register Account');
        await registerPage.personalDetails(registerData.validUser.firstname,registerData.validUser.lastname,registerData.validUser.email,registerData.validUser.telephone);
        await registerPage.passwordgenerate(registerData.validUser.password,registerData.validUser.confirmPassword);
        await registerPage.registercontinue();
        await expect(registerPage.confirmMsg).toBeVisible({ timeout: 10000 });
        await expect(registerPage.confirmMsg).toHaveText('Your Account Has Been Created!');
        await registerPage.registerconfirmation();
    });

});