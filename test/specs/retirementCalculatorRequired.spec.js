/**
 * Test Suite: Submit form with required fields filled
 * Author: Deepak Godse
 */

const calculatorPage = require('../pageobjects/retirementCalculatorPage');
const testData = require('../data/testData.json');
const logger = require('../utils/logger');

describe('Retirement Calculator - Required Fields Submission', () => {

    beforeEach(async () => {
        await calculatorPage.openCalculator();
    });

    it('should submit the form successfully with all required fields filled', async () => {
        try {
            logger.info('TEST START: Submit form with required fields');

            await calculatorPage.fillRequiredFields(testData.validData);
            await calculatorPage.clickCalculate();

            const resultDisplayed = await calculatorPage.isResultDisplayed();
            expect(resultDisplayed).toBe(true);

            logger.info('TEST PASS: Form submitted successfully with required fields');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should display result section after successful calculation', async () => {
        try {
            logger.info('TEST START: Verify result section visibility');

            await calculatorPage.fillRequiredFields(testData.validData);
            await calculatorPage.clickCalculate();

            const resultVisible = await calculatorPage.isResultDisplayed();
            expect(resultVisible).toBe(true);

            logger.info('TEST PASS: Result section is displayed');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });
});
