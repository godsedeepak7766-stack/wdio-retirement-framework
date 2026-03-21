/**
 * WebdriverIO Configuration File
 * Retirement Calculator Automation Framework
 * Author: Deepak Godse
 */

const path = require('path');

exports.config = {
    runner: 'local',
    specs: ['./test/specs/**/*.spec.js'],
    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: process.env.CI
                ? ['--headless', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--window-size=1920,1080']
                : ['--start-maximized']
        }
    }],

    logLevel: 'warn',
    bail: 0,
    baseUrl: 'https://www.securian.com',
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'jasmine',
    jasmineOpts: {
        defaultTimeoutInterval: 60000,
        expectationResultHandler: function (passed, assertion) {}
    },

    reporters: [
        'spec',
        ['allure', {
            outputDir: 'test/reports/allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false
        }]
    ],

    afterTest: async function (test, context, { error, result, duration, passed }) {
        if (!passed) {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const screenshotName = `FAIL_${test.description}_${timestamp}`;
            const screenshotPath = path.join('test', 'reports', 'screenshots', `${screenshotName}.png`);
            await browser.saveScreenshot(screenshotPath);
        }
    },

    before: async function () {
        const fs = require('fs');
        const screenshotDir = path.join('test', 'reports', 'screenshots');
        if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
        }
    }
};
