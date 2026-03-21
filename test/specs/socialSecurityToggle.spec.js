/**
 * Test Suite: Validate Social Security toggle (show/hide fields)
 * Author: Deepak Godse
 */

const calculatorPage = require('../pageobjects/retirementCalculatorPage');
const logger = require('../utils/logger');

describe('Retirement Calculator - Social Security Toggle', () => {

    beforeEach(async () => {
        await calculatorPage.openCalculator();
    });

    it('should show marital status and override fields when Social Security is set to Yes', async () => {
        try {
            logger.info('TEST START: Social Security toggle - Yes');

            await calculatorPage.selectSocialSecurityYes();

            const fieldsVisible = await calculatorPage.isSocialSecurityFieldsVisible();
            expect(fieldsVisible).toBe(true);

            logger.info('TEST PASS: Social Security fields are visible when Yes is selected');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should hide marital status and override fields when Social Security is set to No', async () => {
        try {
            logger.info('TEST START: Social Security toggle - No');

            // First select Yes to show fields
            await calculatorPage.selectSocialSecurityYes();
            let fieldsVisible = await calculatorPage.isSocialSecurityFieldsVisible();
            expect(fieldsVisible).toBe(true);

            // Then select No to hide fields
            await calculatorPage.selectSocialSecurityNo();
            fieldsVisible = await calculatorPage.isSocialSecurityFieldsVisible();
            expect(fieldsVisible).toBe(false);

            logger.info('TEST PASS: Social Security fields are hidden when No is selected');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should default Social Security toggle to No', async () => {
        try {
            logger.info('TEST START: Verify default Social Security toggle state');

            const fieldsVisible = await calculatorPage.isSocialSecurityFieldsVisible();
            expect(fieldsVisible).toBe(false);

            logger.info('TEST PASS: Social Security defaults to No (fields hidden)');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });
});
