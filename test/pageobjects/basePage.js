/**
 * Base Page - Common page methods and navigation
 * Author: Deepak Godse
 */

const logger = require('../utils/logger');
const helper = require('../utils/helper');

class BasePage {

    async open(path) {
        logger.info(`Navigating to: ${browser.options.baseUrl}${path}`);
        await browser.url(path);
    }

    async getTitle() {
        return await browser.getTitle();
    }

    async acceptCookies() {
        try {
            const cookieBtn = await $('button#onetrust-accept-btn-handler');
            if (await helper.isDisplayed(cookieBtn)) {
                logger.info('Accepting cookie consent');
                await helper.clickElement(cookieBtn);
            }
        } catch (e) {
            logger.info('No cookie consent banner found');
        }
    }
}

module.exports = BasePage;
