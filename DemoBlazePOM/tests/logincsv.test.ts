import { test, expect } from '../fixtures/baseFixture'
import { readLoginData, LoginUser } from '../utils/csvReader'

const users: LoginUser[] = readLoginData();
console.log('CSV Data:', users);

const validUser = users.find(user => user.type === 'valid');
const invalidUser = users.find(user => user.type === 'invalid');
const emptyUser = users.find(user => user.type === 'empty');

test.describe('Login Test', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigate();
    });

    test('ValidLogin', async ({ loginPage }) => {
        if (!validUser) {
            throw new Error('Valid user not found in loginData.csv');
        }
        await loginPage.login(validUser.username, validUser.password);
        await expect(loginPage.welcomemsg).toHaveText('Welcome Admin');
    });

    test('InvalidLogin', async ({ page, loginPage }) => {
        if (!invalidUser) {
            throw new Error('Invalid user not found in loginData.csv');
        }
        page.on('dialog', async (alert) => {
            expect(alert.message()).toBe('Wrong password.');
            await alert.accept();
        });

        await loginPage.login(invalidUser.username, invalidUser.password);
    });
});