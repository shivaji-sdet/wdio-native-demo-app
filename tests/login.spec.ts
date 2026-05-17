import loginPage from '../src/pages/LoginPage';
import homePage from '../src/pages/HomePage';
import { LoginData } from '../src/data/testData';

describe('Login Feature', () => {

    beforeEach(async () => {
        await homePage.waitForHomeScreen();
        await loginPage.openLoginTab();
    });

    it('should login successfully with valid credentials', async () => {
        const { email, password } = LoginData.validCredentials;
        await loginPage.enterEmail(email);
        await loginPage.enterPassword(password);
        await loginPage.tapLoginButton();

        expect(await loginPage.isLoginSuccessful()).toBe(true);
        expect(await loginPage.getSuccessMessage()).toContain('You are logged in');
        await loginPage.dismissSuccessDialog();
    });

    it('should show error for invalid email format', async () => {
        const { email, password } = LoginData.invalidEmail;
        await loginPage.enterEmail(email);
        await loginPage.enterPassword(password);
        await loginPage.tapLoginButton();

        expect(await loginPage.isEmailErrorDisplayed()).toBe(true);
    });

    it('should show error when email is empty', async () => {
        await loginPage.enterPassword(LoginData.validCredentials.password);
        await loginPage.tapLoginButton();

        expect(await loginPage.isEmailErrorDisplayed()).toBe(true);
    });

    it('should show error for password shorter than 8 characters', async () => {
        const { email, password } = LoginData.shortPassword;
        await loginPage.enterEmail(email);
        await loginPage.enterPassword(password);
        await loginPage.tapLoginButton();

        expect(await loginPage.isPasswordErrorDisplayed()).toBe(true);
    });

    it('should show error when password is empty', async () => {
        await loginPage.enterEmail(LoginData.validCredentials.email);
        await loginPage.tapLoginButton();

        expect(await loginPage.isPasswordErrorDisplayed()).toBe(true);
    });

    it('should accept password with exactly 8 characters', async () => {
        await loginPage.enterEmail(LoginData.validCredentials.email);
        await loginPage.enterPassword(LoginData.passwordBoundary.exactlyEightChars);
        await loginPage.tapLoginButton();

        expect(await loginPage.isPasswordErrorDisplayed()).toBe(false);
    });

    it('should reject password with 7 characters', async () => {
        await loginPage.enterEmail(LoginData.validCredentials.email);
        await loginPage.enterPassword(LoginData.passwordBoundary.sevenChars);
        await loginPage.tapLoginButton();

        expect(await loginPage.isPasswordErrorDisplayed()).toBe(true);
    });

    it('should login using the composite login method', async () => {
        const { email, password } = LoginData.validCredentials;
        await loginPage.login(email, password);

        expect(await loginPage.isLoginSuccessful()).toBe(true);
        await loginPage.dismissSuccessDialog();
    });
});
