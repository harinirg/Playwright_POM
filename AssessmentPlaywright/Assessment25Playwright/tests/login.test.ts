import { test, expect } from "../fixtures/basefixture";
import { readLoginData, LoginUser } from "../utils/csvReader";

const users: LoginUser[] = readLoginData();

const validUser = users.find(user => user.type === "valid")!;
const invalidEmail = users.find(user => user.type === "invalidEmail")!;
const invalidPassword = users.find(user => user.type === "invalidPassword")!;

test.describe("Login Test", () => {

    test.beforeEach(async ({ homePage }) => {
        await homePage.navigate(process.env.BASE_URL!);
        await homePage.clicklogin();
    });

    test("Valid Login", async ({ loginPage }) => {
        await loginPage.login(validUser.email, validUser.password);
        await expect(loginPage.Logout).toBeVisible();
    });

    test("Invalid Email", async ({ loginPage }) => {
        await loginPage.login(invalidEmail.email, invalidEmail.password);
        await expect(loginPage.errormsg).toBeVisible();
    });

    test("Invalid Password", async ({ loginPage }) => {
        await loginPage.login(invalidPassword.email, invalidPassword.password);
        await expect(loginPage.errormsg).toBeVisible();
    });

});