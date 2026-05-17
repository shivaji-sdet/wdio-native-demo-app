import path from 'path';
import { baseConfig } from './wdio.conf';

export const config: WebdriverIO.Config = {
    ...baseConfig,

    services: [
        ['appium', {
            args: { port: 4723 },
        }],
    ],

    port: 4723,

    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': process.env.DEVICE_NAME || 'Pixel_6',
        'appium:platformVersion': process.env.PLATFORM_VERSION || '14',
        'appium:app': path.resolve(__dirname, '..', 'apps', 'android-wdio-demo.apk'),
        'appium:appPackage': 'com.wdiodemoapp',
        'appium:appActivity': 'com.wdiodemoapp.MainActivity',
        'appium:noReset': false,
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 300,
    }],
};
