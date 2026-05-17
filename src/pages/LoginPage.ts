import BasePage from './BasePage';

class LoginPage extends BasePage {

    get loginTab()            { return $('~Login'); }
    get emailField()          { return $('~input-email'); }
    get passwordField()       { return $('~input-password'); }
    get loginButton()         { return $('~button-LOGIN'); }
    get emailErrorMessage()   { return $('//android.widget.TextView[@text="Please enter a valid email address"]'); }
    get passwordErrorMessage(){ return $('//android.widget.TextView[@text="Please enter at least 8 characters"]'); }
    get successTitle()        { return $('//*[@resource-id="android:id/alertTitle"]'); }
    get successMessage()      { return $('//*[@resource-id="android:id/message"]'); }
    get okButton()            { return $('//*[@resource-id="android:id/button1"]'); }

    async openLoginTab(): Promise<void> {
        await this.tap(this.loginTab);
    }

    async enterEmail(email: string): Promise<void> {
        await this.type(this.emailField, email);
        await this.hideKeyboard();
    }

    async enterPassword(password: string): Promise<void> {
        await this.type(this.passwordField, password);
        await this.hideKeyboard();
    }

    async tapLoginButton(): Promise<void> {
        await this.tap(this.loginButton);
    }

    async login(email: string, password: string): Promise<void> {
        await this.openLoginTab();
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.tapLoginButton();
    }

    async isLoginSuccessful(): Promise<boolean> {
        try {
            await this.successTitle.waitForDisplayed({ timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async getSuccessMessage(): Promise<string> {
        return this.getText(this.successMessage);
    }

    async dismissSuccessDialog(): Promise<void> {
        await this.tap(this.okButton);
    }

    async isEmailErrorDisplayed(): Promise<boolean> {
        return this.isDisplayed(this.emailErrorMessage);
    }

    async isPasswordErrorDisplayed(): Promise<boolean> {
        return this.isDisplayed(this.passwordErrorMessage);
    }
}

export default new LoginPage();
