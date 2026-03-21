/**
 * Test Suite: Update default calculator values
 * Author: Deepak Godse
 */

const calculatorPage = require('../pageobjects/retirementCalculatorPage');
const testData = require('../data/testData.json');
const logger = require('../utils/logger');
const helper = require('../utils/helper');

describe('Retirement Calculator - Update Default Calculator Values', () => {

    beforeEach(async () => {
        await calculatorPage.openCalculator();
    });

    it('should open the default values modal when clicking Adjust Default Values', async () => {
        try {
            logger.info('TEST START: Open default values modal');

            await calculatorPage.openDefaultValuesModal();

            const additionalIncomeVisible = await helper.isDisplayed(await calculatorPage.additionalIncomeInput);
            expect(additionalIncomeVisible).toBe(true);

            logger.info('TEST PASS: Default values modal opened successfully');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should update default values and save them', async () => {
        try {
            logger.info('TEST START: Update and save default values');

            await calculatorPage.fillDefaultValues(testData.defaultValues);
            await calculatorPage.saveDefaultValues();

            // Verify modal is closed after saving
            const modalClosed = await (await calculatorPage.additionalIncomeInput)
                .waitForDisplayed({ timeout: 3000, reverse: true })
                .then(() => true)
                .catch(() => false);

            expect(modalClosed).toBe(true);

            logger.info('TEST PASS: Default values updated and saved successfully');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should calculate successfully after updating default values', async () => {
        try {
            logger.info('TEST START: Calculate after updating defaults');

            // Fill required fields
            await calculatorPage.fillRequiredFields(testData.validData);

            // Update default values
            await calculatorPage.fillDefaultValues(testData.defaultValues);
            await calculatorPage.saveDefaultValues();

            // Calculate
            await calculatorPage.clickCalculate();

            const resultDisplayed = await calculatorPage.isResultDisplayed();
            expect(resultDisplayed).toBe(true);

            logger.info('TEST PASS: Calculation successful after updating default values');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });

    it('should cancel default value changes without saving', async () => {
        try {
            logger.info('TEST START: Cancel default value changes');

            await calculatorPage.openDefaultValuesModal();

            // Modify a field
            await helper.clearAndType(await calculatorPage.additionalIncomeInput, '9999');

            // Click cancel
            await helper.clickElement(await calculatorPage.cancelDefaultsBtn);

            // Verify modal closed
            const modalClosed = await (await calculatorPage.additionalIncomeInput)
                .waitForDisplayed({ timeout: 3000, reverse: true })
                .then(() => true)
                .catch(() => false);

            expect(modalClosed).toBe(true);

            logger.info('TEST PASS: Default value changes cancelled successfully');
        } catch (error) {
            logger.error(`TEST FAIL: ${error.message}`);
            throw error;
        }
    });
});
