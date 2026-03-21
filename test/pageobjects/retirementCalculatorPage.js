/**
 * Retirement Calculator Page Object
 * Contains all selectors and page-specific methods for the Retirement Calculator
 * Author: Deepak Godse
 */

const BasePage = require('./basePage');
const logger = require('../utils/logger');
const helper = require('../utils/helper');

class RetirementCalculatorPage extends BasePage {

    // ==================== SELECTORS ====================

    // Main Form Fields
    get currentAgeInput()       { return $('input#current-age'); }
    get retirementAgeInput()    { return $('input#retirement-age'); }
    get currentIncomeInput()    { return $('input#current-income'); }
    get spouseIncomeInput()     { return $('input#spouse-income'); }
    get currentSavingsInput()   { return $('input#current-total-savings'); }
    get annualSavingsInput()    { return $('input#current-annual-savings'); }
    get savingsIncreaseInput()  { return $('input#savings-increase-rate'); }

    // Social Security Toggle
    get socialSecurityYesBtn()  { return $('label[for="yes-social-benefits"]'); }
    get socialSecurityNoBtn()   { return $('label[for="no-social-benefits"]'); }
    get socialSecurityYesRadio(){ return $('input#yes-social-benefits'); }
    get socialSecurityNoRadio() { return $('input#no-social-benefits'); }

    // Social Security Fields (visible when 'Yes' is selected)
    get maritalStatusSingle()   { return $('label[for="single"]'); }
    get maritalStatusMarried()  { return $('label[for="married"]'); }
    get ssOverrideInput()       { return $('input#social-security-override'); }

    // Adjust Default Values Modal
    get adjustDefaultValuesLink() { return $('a[data-target="#default-values-modal"]'); }
    get additionalIncomeInput()   { return $('input#additional-income'); }
    get retirementDurationInput() { return $('input#retirement-duration'); }
    get inflationYesBtn()         { return $('label[for="yes-inflation"]'); }
    get inflationNoBtn()          { return $('label[for="no-inflation"]'); }
    get retirementAnnualIncomeInput() { return $('input#retirement-annual-income'); }
    get preRetirementRoiInput()   { return $('input#pre-retirement-roi'); }
    get postRetirementRoiInput()  { return $('input#post-retirement-roi'); }
    get saveDefaultsBtn()         { return $('#default-values-modal button.dsg-btn-primary'); }
    get cancelDefaultsBtn()       { return $('#default-values-modal button.dsg-btn-tertiary'); }

    // Form Action Buttons
    get calculateBtn()  { return $('button[data-tag-id="submit"]'); }
    get clearFormBtn()  { return $('button[data-tag-id="clear-fields"]'); }

    // Results & Error Messages
    get resultSection()    { return $('#results-section'); }
    get resultMessage()    { return $('#result-message'); }
    get errorAlert()       { return $('p#calculator-input-alert-desc'); }
    get inputAlertBox()    { return $('#calculator-input-alert'); }

    // ==================== PAGE ACTIONS ====================

    async openCalculator() {
        await this.open('/insights-tools/retirement-calculator.html');
        logger.info('Opened Retirement Calculator page');
        await this.acceptCookies();
    }

    async fillRequiredFields(data) {
        logger.info('Filling required form fields');
        await helper.clearAndType(await this.currentAgeInput, data.currentAge);
        await helper.clearAndType(await this.retirementAgeInput, data.retirementAge);
        await helper.clearAndType(await this.currentIncomeInput, data.currentIncome);
        await helper.clearAndType(await this.currentSavingsInput, data.currentSavings);
        await helper.clearAndType(await this.annualSavingsInput, data.annualSavings);
        await helper.clearAndType(await this.savingsIncreaseInput, data.savingsIncreaseRate);
        logger.info('Required fields filled successfully');
    }

    async fillAllMainFields(data) {
        await this.fillRequiredFields(data);
        logger.info('Filling spouse income field');
        await helper.clearAndType(await this.spouseIncomeInput, data.spouseIncome);
        logger.info('All main fields filled successfully');
    }

    async selectSocialSecurityYes() {
        logger.info('Selecting Social Security: Yes');
        await helper.scrollIntoView(await this.socialSecurityYesBtn);
        await helper.clickElement(await this.socialSecurityYesBtn);
    }

    async selectSocialSecurityNo() {
        logger.info('Selecting Social Security: No');
        await helper.scrollIntoView(await this.socialSecurityNoBtn);
        await helper.clickElement(await this.socialSecurityNoBtn);
    }

    async fillSocialSecurityFields(ssData) {
        logger.info('Filling Social Security details');
        await this.selectSocialSecurityYes();

        if (ssData.maritalStatus === 'married') {
            await helper.clickElement(await this.maritalStatusMarried);
        } else {
            await helper.clickElement(await this.maritalStatusSingle);
        }

        if (ssData.socialSecurityOverride) {
            await helper.clearAndType(await this.ssOverrideInput, ssData.socialSecurityOverride);
        }
        logger.info('Social Security fields filled');
    }

    async openDefaultValuesModal() {
        logger.info('Opening Adjust Default Values modal');
        await helper.scrollIntoView(await this.adjustDefaultValuesLink);
        await helper.clickElement(await this.adjustDefaultValuesLink);
        await (await this.additionalIncomeInput).waitForDisplayed({ timeout: 5000 });
        logger.info('Default Values modal opened');
    }

    async fillDefaultValues(defaultData) {
        await this.openDefaultValuesModal();
        logger.info('Filling default calculator values');

        await helper.clearAndType(await this.additionalIncomeInput, defaultData.additionalIncome);
        await helper.clearAndType(await this.retirementDurationInput, defaultData.retirementDuration);

        if (defaultData.inflationIncrease) {
            await helper.clickElement(await this.inflationYesBtn);
        } else {
            await helper.clickElement(await this.inflationNoBtn);
        }

        await helper.clearAndType(await this.retirementAnnualIncomeInput, defaultData.retirementAnnualIncome);
        await helper.clearAndType(await this.preRetirementRoiInput, defaultData.preRetirementRoi);
        await helper.clearAndType(await this.postRetirementRoiInput, defaultData.postRetirementRoi);
        logger.info('Default values filled');
    }

    async saveDefaultValues() {
        logger.info('Saving default values');
        await helper.clickElement(await this.saveDefaultsBtn);
    }

    async clickCalculate() {
        logger.info('Clicking Calculate button');
        await helper.scrollIntoView(await this.calculateBtn);
        await helper.clickElement(await this.calculateBtn);
    }

    async clickClearForm() {
        logger.info('Clicking Clear Form button');
        await helper.clickElement(await this.clearFormBtn);
    }

    async isResultDisplayed() {
        try {
            await (await this.resultSection).waitForDisplayed({ timeout: 10000 });
            return await (await this.resultSection).isDisplayed();
        } catch (e) {
            return false;
        }
    }

    async isErrorAlertDisplayed() {
        try {
            await (await this.inputAlertBox).waitForDisplayed({ timeout: 5000 });
            return await (await this.inputAlertBox).isDisplayed();
        } catch (e) {
            return false;
        }
    }

    async getErrorAlertText() {
        await (await this.errorAlert).waitForDisplayed({ timeout: 5000 });
        return await (await this.errorAlert).getText();
    }

    async isSocialSecurityFieldsVisible() {
        try {
            return await (await this.maritalStatusSingle).isDisplayed();
        } catch (e) {
            return false;
        }
    }
}

module.exports = new RetirementCalculatorPage();
