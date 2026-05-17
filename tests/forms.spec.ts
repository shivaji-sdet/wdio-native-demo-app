import formsPage from '../src/pages/FormsPage';
import homePage from '../src/pages/HomePage';
import { FormsData } from '../src/data/testData';

describe('Forms Feature', () => {

    beforeEach(async () => {
        await homePage.waitForHomeScreen();
        await formsPage.openFormsTab();
    });

    it('should display typed text in the result field', async () => {
        const result = await formsPage.typeAndGetResult(FormsData.sampleText);
        expect(result).toBe(FormsData.sampleText);
    });

    it('should handle special characters in text input', async () => {
        const result = await formsPage.typeAndGetResult(FormsData.specialCharacters);
        expect(result).toBe(FormsData.specialCharacters);
    });

    it('should handle long text input', async () => {
        const result = await formsPage.typeAndGetResult(FormsData.longText);
        expect(result).toBe(FormsData.longText);
    });

    it('should handle numeric input', async () => {
        const result = await formsPage.typeAndGetResult(FormsData.numericText);
        expect(result).toBe(FormsData.numericText);
    });

    it('should toggle switch from default state', async () => {
        const initialState = await formsPage.isSwitchOn();
        await formsPage.toggleSwitch();
        expect(await formsPage.isSwitchOn()).not.toBe(initialState);
    });

    it('should toggle switch back to original state', async () => {
        const initialState = await formsPage.isSwitchOn();
        await formsPage.toggleSwitch();
        await formsPage.toggleSwitch();
        expect(await formsPage.isSwitchOn()).toBe(initialState);
    });

    it('should update switch text when toggled', async () => {
        const initialText = await formsPage.getSwitchText();
        await formsPage.toggleSwitch();
        expect(await formsPage.getSwitchText()).not.toBe(initialText);
    });

    it('should select first dropdown option', async () => {
        await formsPage.selectDropdownOption(FormsData.dropdownOptions[0]);
    });

    it('should select each dropdown option', async () => {
        for (const option of FormsData.dropdownOptions) {
            await formsPage.selectDropdownOption(option);
        }
    });

    it('should tap Active button without errors', async () => {
        await formsPage.tapActiveButton();
    });

    it('should tap Inactive button without errors', async () => {
        await formsPage.tapInactiveButton();
    });
});
