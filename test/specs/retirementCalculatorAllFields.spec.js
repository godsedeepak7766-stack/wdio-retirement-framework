/**
 * Test Suite: Submit form with all fields filled
 * Author: Deepak Godse
 */

const calculatorPage = require('../pageobjects/retirementCalculatorPage');
const testData = require('../data/testData.json');
const logger = require('../utils/logger');

describe('Retirement Calculator - All Fields Submission', () => {

    beforeEach(async () => {
        await calculatorPage.openCalculator();
    });

    it('should submit the form successfully with all fields filled including Social Security', async () => {
        try {
            logger.info('TEST START: Submit form with all fields');

            // Fill all main fields (required + spouse income)
            await calculatorPage.fillAllMainFields(testData.validData);

            // Fill Social Security section
            await calculatorPage.fillSocialSecurityFields(testData.socialSecurityData);

            // Submit form
            await calculatorPage.clickCalculate();

            const resultDisplayed = await calculatorPage.isResultDisplayed();
            expect(resultDisplayed).toBe(true);

            logger.info('TEST PASS: Form submitted with all fields successfully');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should submit the form with all fields and adjusted default values', async () => {
        try {
            logger.info('TEST START: Submit with all fields + default values');

            // Fill all main fields
            await calculatorPage.fillAllMainFields(testData.validData);

            // Fill Social Security
            await calculatorPage.fillSocialSecurityFields(testData.socialSecurityData);

            // Fill default values
            await calculatorPage.fillDefaultValues(testData.defaultValues);
            await calculatorPage.saveDefaultValues();

            // Submit form
            await calculatorPage.clickCalculate();

            const resultDisplayed = await calculatorPage.isResultDisplayed();
            expect(resultDisplayed).toBe(true);

            logger.info('TEST PASS: Form submitted with all fields and default values');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });
});
