/**
 * Helper Utility - Reusable browser interaction methods
 * Author: Deepak Godse
 */

const logger = require('./logger');

const helper = {

    /**
     * Waits for an element to be displayed
     * @param {WebdriverIO.Element} element
     * @param {number} timeout - timeout in ms
     */
    async waitForDisplayed(element, timeout = 10000) {
        await element.waitForDisplayed({ timeout });
    },

    /**
     * Waits for an element to be clickable
     * @param {WebdriverIO.Element} element
     * @param {number} timeout - timeout in ms
     */
    async waitForClickable(element, timeout = 10000) {
        await element.waitForClickable({ timeout });
    },

    /**
     * Clears a field and types a value
     * @param {WebdriverIO.Element} element
     * @param {string} value
     */
    async clearAndType(element, value) {
        await this.waitForDisplayed(element);
        await element.click();
        await browser.keys(['Control', 'a']);
        await browser.keys('Delete');
        await element.setValue(value);
    },

    /**
     * Clicks an element after waiting for it to be clickable
     * @param {WebdriverIO.Element} element
     */
    async clickElement(element) {
        await this.waitForClickable(element);
        await element.click();
    },

    /**
     * Returns the text content of an element
     * @param {WebdriverIO.Element} element
     * @returns {string}
     */
    async getElementText(element) {
        await this.waitForDisplayed(element);
        return await element.getText();
    },

    /**
     * Checks if an element is currently displayed
     * @param {WebdriverIO.Element} element
     * @returns {boolean}
     */
    async isDisplayed(element) {
        try {
            return await element.isDisplayed();
        } catch (e) {
            return false;
        }
    },

    /**
     * Scrolls the element into view
     * @param {WebdriverIO.Element} element
     */
    async scrollIntoView(element) {
        await element.scrollIntoView({ block: 'center' });
    }
};

module.exports = helper;
