/**
 * Test Suite: Negative Scenarios
 * Author: Deepak Godse
 */

const calculatorPage = require('../pageobjects/retirementCalculatorPage');
const testData = require('../data/testData.json');
const logger = require('../utils/logger');
const helper = require('../utils/helper');

describe('Retirement Calculator - Negative Scenarios', () => {

    beforeEach(async () => {
        await calculatorPage.openCalculator();
    });

    it('should show error when submitting with empty required fields', async () => {
        try {
            logger.info('TEST START: Submit with empty required fields');

            await calculatorPage.clickCalculate();

            const errorDisplayed = await calculatorPage.isErrorAlertDisplayed();
            expect(errorDisplayed).toBe(true);

            logger.info('TEST PASS: Error alert displayed for empty required fields');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should show error when retirement age is less than current age', async () => {
        try {
            logger.info('TEST START: Retirement age less than current age');

            const invalidData = testData.invalidData.retirementAgeLessThanCurrentAge;
            await calculatorPage.fillRequiredFields(invalidData);
            await calculatorPage.clickCalculate();

            const errorDisplayed = await calculatorPage.isErrorAlertDisplayed();
            expect(errorDisplayed).toBe(true);

            logger.info('TEST PASS: Error displayed for retirement age < current age');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should show error for invalid non-numeric inputs', async () => {
        try {
            logger.info('TEST START: Invalid non-numeric inputs');

            const invalidData = testData.invalidData.invalidNumericInputs;
            await helper.clearAndType(await calculatorPage.currentAgeInput, invalidData.currentAge);
            await helper.clearAndType(await calculatorPage.retirementAgeInput, invalidData.retirementAge);
            await calculatorPage.clickCalculate();

            const errorDisplayed = await calculatorPage.isErrorAlertDisplayed();
            expect(errorDisplayed).toBe(true);

            logger.info('TEST PASS: Error displayed for invalid numeric inputs');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should show error when only current age is filled', async () => {
        try {
            logger.info('TEST START: Only current age filled');

            await helper.clearAndType(await calculatorPage.currentAgeInput, '40');
            await calculatorPage.clickCalculate();

            const errorDisplayed = await calculatorPage.isErrorAlertDisplayed();
            expect(errorDisplayed).toBe(true);

            logger.info('TEST PASS: Error displayed when only current age is filled');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should clear form when Clear Form button is clicked', async () => {
        try {
            logger.info('TEST START: Clear form functionality');

            // Fill fields first
            await calculatorPage.fillRequiredFields(testData.validData);

            // Click clear form
            await calculatorPage.clickClearForm();

            // Verify fields are cleared
            const currentAgeValue = await (await calculatorPage.currentAgeInput).getValue();
            expect(currentAgeValue).toBe('');

            logger.info('TEST PASS: Form cleared successfully');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });
});
