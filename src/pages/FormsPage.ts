import BasePage from './BasePage';

class FormsPage extends BasePage {

    get formsTab()       { return $('~Forms'); }
    get textInputField() { return $('~text-input'); }
    get inputResultText(){ return $('~input-text-result'); }
    get switchToggle()   { return $('~switch'); }
    get switchText()     { return $('~switch-text'); }
    get dropdownField()  { return $('~Dropdown'); }
    get activeButton()   { return $('~button-Active'); }
    get inactiveButton() { return $('~button-Inactive'); }

    async openFormsTab(): Promise<void> {
        await this.tap(this.formsTab);
    }

    async typeAndGetResult(text: string): Promise<string> {
        await this.type(this.textInputField, text);
        await this.hideKeyboard();
        return this.getText(this.inputResultText);
    }

    async getInputText(): Promise<string> {
        return this.getText(this.textInputField);
    }

    async toggleSwitch(): Promise<void> {
        await this.tap(this.switchToggle);
    }

    async getSwitchText(): Promise<string> {
        return this.getText(this.switchText);
    }

    async isSwitchOn(): Promise<boolean> {
        const checked = await this.switchToggle.getAttribute('checked');
        return checked === 'true';
    }

    async tapActiveButton(): Promise<void> {
        await this.tap(this.activeButton);
        try {
            const ok = $('//*[@resource-id="android:id/button1"]');
            await this.tap(ok);
        } catch {
            // no dialog appeared
        }
    }

    async tapInactiveButton(): Promise<void> {
        await this.tap(this.inactiveButton);
    }

    async selectDropdownOption(optionText: string): Promise<void> {
        await this.tap(this.dropdownField);
        const option = $(`//android.widget.CheckedTextView[@text="${optionText}"]`);
        await this.tap(option);
    }

    async isFormsScreenDisplayed(): Promise<boolean> {
        return this.isDisplayed(this.textInputField);
    }
}

export default new FormsPage();
