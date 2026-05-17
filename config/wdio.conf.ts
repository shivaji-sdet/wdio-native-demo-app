import path from 'path';

export const baseConfig: Partial<WebdriverIO.Config> = {

    runner: 'local',
    specs: ['../tests/**/*.spec.ts'],
    exclude: [],

    maxInstances: 1,
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'mocha',
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
    },

    reporters: [
        'spec',
        ['allure', {
            outputDir: path.join(__dirname, '..', 'allure-results'),
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }],
    ],

    beforeSession: async function () {
        const fs = await import('fs');
        const screenshotDir = path.join(__dirname, '..', 'screenshots');
        if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
        }
    },

    afterTest: async function (test, _context, { passed }) {
        if (!passed) {
            try {
                const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
                const filename = `FAIL-${test.title.replace(/\s+/g, '_')}-${timestamp}.png`;
                const screenshotPath = path.join(__dirname, '..', 'screenshots', filename);
                await browser.saveScreenshot(screenshotPath);

                const allure = await import('@wdio/allure-reporter');
                allure.default.addAttachment(
                    `Failure: ${test.title}`,
                    Buffer.from(await browser.takeScreenshot(), 'base64'),
                    'image/png'
                );
            } catch (e) {
                console.error('Screenshot failed:', e);
            }
        }
    },
};
