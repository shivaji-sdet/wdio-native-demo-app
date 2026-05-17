# WDIO Native Demo App - Mobile Automation Framework

A production-grade mobile automation framework using **Appium + WebDriverIO + TypeScript** with Singleton POM pattern. Built for the [WebDriverIO Native Demo App](https://github.com/webdriverio/native-demo-app).

## Tech Stack

| Tool | Purpose |
|------|---------|
| WebDriverIO 9 | Test runner and browser/device automation |
| Appium 2.x | Mobile automation server |
| UiAutomator2 | Android automation driver |
| TypeScript 5 | Type-safe test code |
| Mocha | Test framework (describe/it) |
| Allure | HTML test reports with screenshots |
| GitHub Actions | CI/CD pipeline |

## Framework Architecture

```
wdio-native-demo-app/
├── config/                     # WDIO configuration (base + platform-specific)
│   ├── wdio.conf.ts            # Shared settings, hooks, reporters
│   └── wdio.android.conf.ts    # Android capabilities, Appium service
├── src/
│   ├── pages/                  # Singleton Page Object Model
│   │   ├── BasePage.ts         # Common actions: tap, type, swipe, wait
│   │   ├── HomePage.ts         # Home screen navigation
│   │   ├── LoginPage.ts        # Login form interactions
│   │   ├── FormsPage.ts        # Form inputs, switch, dropdown
│   │   └── SwipePage.ts        # Carousel swipe gestures
│   ├── utils/                  # Utilities
│   │   ├── GestureHelper.ts    # Advanced gestures: drag-drop, pinch, zoom
│   │   ├── WaitHelper.ts       # Smart wait strategies
│   │   └── Logger.ts           # Structured logging
│   └── data/
│       └── testData.ts         # Centralized test data
├── tests/                      # Test specifications
│   ├── login.spec.ts           # Login feature tests (8 tests)
│   ├── forms.spec.ts           # Forms feature tests (10 tests)
│   └── swipe.spec.ts           # Swipe gesture tests (7 tests)
├── apps/                       # APK files (gitignored)
├── .github/workflows/ci.yml    # GitHub Actions CI/CD
└── allure-results/             # Allure raw data (gitignored)
```

## Prerequisites

1. **Node.js** (v18+)
2. **Java JDK** (11 or 17)
3. **Android Studio** with:
   - Android SDK
   - Android Emulator
   - An AVD created (e.g., Pixel_7_API_34)
4. **Environment variables:**
   ```
   ANDROID_HOME = <path-to-android-sdk>
   JAVA_HOME = <path-to-jdk>
   PATH includes: %ANDROID_HOME%\platform-tools, %ANDROID_HOME%\emulator
   ```

## Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/shivaji-sdet/wdio-native-demo-app.git
cd wdio-native-demo-app

# 2. Install dependencies
npm install

# 3. Install Appium and UiAutomator2 driver (if not installed)
npm install -g appium
appium driver install uiautomator2

# 4. Download the WDIO Demo App APK
# From: https://github.com/webdriverio/native-demo-app/releases
# Save to: apps/android-wdio-demo.apk

# 5. Start your Android emulator
emulator -avd Pixel_7_API_34

# 6. Update device config (if your emulator name differs)
# Edit config/wdio.android.conf.ts → deviceName and platformVersion

# 7. Run all tests
npm test

# 8. Run specific test suite
npm run test:login
npm run test:forms
npm run test:swipe

# 9. Generate and view Allure report
npm run allure:report
```

## Design Decisions

**Why Singleton POM?** Each page object has one instance, preventing stale references and matching how the app works (one login screen at a time). Same pattern used in my Lumberfi Playwright framework.

**Why Getter locators?** `get emailField() { return $('~input-email'); }` evaluates fresh on each access, avoiding stale element references after navigation or re-renders.

**Why Accessibility ID as primary locator?** Stable across app versions, cross-platform (Android + iOS), and fast to query. XPath is fallback only.

**Why W3C Actions API for gestures?** Percentage-based coordinates make swipes device-independent. Works on any screen size without modification.

## Key Interview Points

This framework demonstrates:
- **Singleton POM** with getter-based lazy locators
- **W3C Actions API** for gesture automation (swipe, pinch, drag-drop)
- **Smart waits** (no hardcoded sleeps) with configurable timeouts
- **Layered config** (base + platform-specific) for cross-platform readiness
- **CI/CD integration** with GitHub Actions + Android Emulator
- **Allure reporting** with failure screenshots auto-attached
- **Centralized test data** with environment variable support
- **Boundary and negative testing** patterns

## Author

**Shivaji N Lanje** — QA Automation Engineer | [LinkedIn](https://www.linkedin.com/in/shivaji-lanje) | [GitHub](https://github.com/shivaji-sdet)
