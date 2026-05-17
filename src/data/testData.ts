export const LoginData = {
    validCredentials: {
        email: 'test@webdriver.io',
        password: 'Test@1234',
    },
    invalidEmail: {
        email: 'invalid-email',
        password: 'Test@1234',
    },
    shortPassword: {
        email: 'test@webdriver.io',
        password: '123',
    },
    emptyCredentials: {
        email: '',
        password: '',
    },
    passwordBoundary: {
        exactlyEightChars: 'Pass1234',
        sevenChars: 'Pass123',
    },
};

export const FormsData = {
    sampleText: 'Hello WebDriverIO!',
    specialCharacters: '!@#$%^&*()_+{}|:"<>?',
    longText: 'A'.repeat(100),
    emptyText: '',
    numericText: '1234567890',
    dropdownOptions: [
        'webdriver.io is awesome',
        'Appium is awesome',
        'This app is awesome',
    ],
};

export const SwipeData = {
    totalCards: 6,
    maxSwipeAttempts: 10,
    hiddenMessageText: 'You found me!!!',
};

export const EnvConfig = {
    implicitWait: parseInt(process.env.IMPLICIT_WAIT || '10000'),
    explicitWait: parseInt(process.env.EXPLICIT_WAIT || '15000'),
    appiumPort: parseInt(process.env.APPIUM_PORT || '4723'),
};
