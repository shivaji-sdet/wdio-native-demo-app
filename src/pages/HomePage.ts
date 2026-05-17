import BasePage from './BasePage';

class HomePage extends BasePage {

    get loginNavTab()  { return $('~Login'); }
    get formsNavTab()  { return $('~Forms'); }
    get swipeNavTab()  { return $('~Swipe'); }
    get dragNavTab()   { return $('~Drag'); }
    get webViewNavTab(){ return $('~Webview'); }

    async waitForHomeScreen(): Promise<void> {
        await this.loginNavTab.waitForDisplayed({ timeout: 30000 });
    }

    async isHomeScreenDisplayed(): Promise<boolean> {
        return this.isDisplayed(this.loginNavTab);
    }

    async goToLogin():   Promise<void> { await this.tap(this.loginNavTab); }
    async goToForms():   Promise<void> { await this.tap(this.formsNavTab); }
    async goToSwipe():   Promise<void> { await this.tap(this.swipeNavTab); }
    async goToDrag():    Promise<void> { await this.tap(this.dragNavTab); }
    async goToWebView(): Promise<void> { await this.tap(this.webViewNavTab); }
}

export default new HomePage();
