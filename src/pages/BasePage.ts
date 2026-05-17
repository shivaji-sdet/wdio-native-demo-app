// Structural type compatible with both WebdriverIO.Element and ChainablePromiseElement.
// Property syntax (not method shorthand) avoids implicit `this` constraints.
type El = {
    waitForDisplayed: (opts?: { timeout?: number; reverse?: boolean }) => Promise<boolean>;
    click: (opts?: object) => Promise<void>;
    clearValue: () => Promise<void>;
    setValue: (value: string | number, opts?: object) => Promise<void>;
    getText: () => Promise<string>;
    isDisplayed: () => Promise<boolean>;
    getLocation: (prop?: string) => Promise<{ x: number; y: number }>;
    getSize: (prop?: string) => Promise<{ width: number; height: number }>;
};

export default class BasePage {

    async tap(element: El): Promise<void> {
        await element.waitForDisplayed({ timeout: 10000 });
        await element.click();
    }

    async type(element: El, text: string): Promise<void> {
        await element.waitForDisplayed({ timeout: 10000 });
        await element.clearValue();
        await element.setValue(text);
    }

    async getText(element: El): Promise<string> {
        await element.waitForDisplayed({ timeout: 10000 });
        return element.getText();
    }

    async isDisplayed(element: El): Promise<boolean> {
        try {
            return await element.isDisplayed();
        } catch {
            return false;
        }
    }

    async waitForElementToDisappear(element: El, timeout: number = 10000): Promise<void> {
        await element.waitForDisplayed({ timeout, reverse: true });
    }

    async waitUntilCondition(
        condition: () => Promise<boolean>,
        timeout: number = 10000,
        timeoutMsg: string = 'Condition not met within timeout'
    ): Promise<void> {
        await browser.waitUntil(condition, { timeout, timeoutMsg });
    }

    async swipe(direction: 'up' | 'down' | 'left' | 'right', percentage: number = 0.5): Promise<void> {
        const { width, height } = await browser.getWindowSize();
        const centerX = width / 2;
        const centerY = height / 2;

        let startX: number, startY: number, endX: number, endY: number;

        switch (direction) {
            case 'up':
                startX = centerX; startY = centerY + (height * percentage) / 2;
                endX = centerX;   endY = centerY - (height * percentage) / 2;
                break;
            case 'down':
                startX = centerX; startY = centerY - (height * percentage) / 2;
                endX = centerX;   endY = centerY + (height * percentage) / 2;
                break;
            case 'left':
                startX = centerX + (width * percentage) / 2; startY = centerY;
                endX = centerX - (width * percentage) / 2;   endY = centerY;
                break;
            case 'right':
                startX = centerX - (width * percentage) / 2; startY = centerY;
                endX = centerX + (width * percentage) / 2;   endY = centerY;
                break;
        }

        await browser.performActions([{
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: Math.round(startX), y: Math.round(startY) },
                { type: 'pointerDown', button: 0 },
                { type: 'pause', duration: 100 },
                { type: 'pointerMove', duration: 800, x: Math.round(endX), y: Math.round(endY) },
                { type: 'pointerUp', button: 0 },
            ],
        }]);

        await browser.releaseActions();
    }

    async longPress(element: El, duration: number = 1500): Promise<void> {
        await element.waitForDisplayed({ timeout: 10000 });
        const location = await element.getLocation();
        const size = await element.getSize();
        const centerX = Math.round(location.x + size.width / 2);
        const centerY = Math.round(location.y + size.height / 2);

        await browser.performActions([{
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: centerX, y: centerY },
                { type: 'pointerDown', button: 0 },
                { type: 'pause', duration },
                { type: 'pointerUp', button: 0 },
            ],
        }]);

        await browser.releaseActions();
    }

    // Android only — uses UiAutomator UiScrollable
    async scrollToElement(text: string): Promise<El> {
        return $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("${text}"))`) as unknown as El;
    }

    async hideKeyboard(): Promise<void> {
        try {
            await browser.hideKeyboard();
        } catch {
            // keyboard may not be open
        }
    }

    async pause(ms: number): Promise<void> {
        await browser.pause(ms);
    }
}
