# WDIO Retirement Calculator Framework

**Author:** Deepak Godse

## Overview

This is a WebdriverIO (WDIO) automation framework for testing the [Securian Retirement Calculator](https://www.securian.com/insights-tools/retirement-calculator.html) web application. It uses **Jasmine** as the test framework and follows the **Page Object Model (POM)** design pattern.

---

## Tech Stack

| Component         | Technology            |
| ----------------- | --------------------- |
| Automation Tool   | WebdriverIO (v8)      |
| Test Framework    | Jasmine               |
| Language          | JavaScript (Node.js)  |
| Design Pattern    | Page Object Model     |
| Logging           | Winston               |
| Reporting         | Spec Reporter + Allure|

---

## Project Structure

```
wdio-retirement-framework/
├── test/
│   ├── data/
│   │   └── testData.json                         # External test data
│   ├── pageobjects/
│   │   ├── basePage.js                            # Base page with common methods
│   │   └── retirementCalculatorPage.js            # Calculator page selectors & actions
│   ├── specs/
│   │   ├── retirementCalculatorRequired.spec.js   # Required fields submission
│   │   ├── retirementCalculatorAllFields.spec.js  # All fields submission
│   │   ├── socialSecurityToggle.spec.js           # Social Security toggle tests
│   │   ├── defaultCalculatorValues.spec.js        # Default values modal tests
│   │   └── negativeScenarios.spec.js              # Negative/validation tests
│   ├── utils/
│   │   ├── helper.js                              # Reusable interaction methods
│   │   └── logger.js                              # Winston logger configuration
│   └── reports/                                   # Generated reports & screenshots
├── wdio.conf.js                                   # WDIO configuration
├── package.json                                   # Project dependencies & scripts
├── .gitignore                                     # Git ignore rules
└── README.md                                      # This file
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [Google Chrome](https://www.google.com/chrome/) browser installed
- Internet connection (tests run against a live URL)

---

## Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/godsedeepak7766-stack/wdio-retirement-framework.git
   cd wdio-retirement-framework
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

---

## Running Tests

### Run all test suites:
```bash
npm test
```

### Run individual test suites:
```bash
npm run test:required     # Required fields submission
npm run test:allfields    # All fields submission
npm run test:toggle       # Social Security toggle
npm run test:defaults     # Default calculator values
npm run test:negative     # Negative scenarios
```

---

## Test Coverage

| # | Test Suite                        | Description                                       |
|---|-----------------------------------|---------------------------------------------------|
| 1 | Required Fields Submission        | Submit form with only required fields filled       |
| 2 | Social Security Toggle            | Validate show/hide of Social Security fields       |
| 3 | All Fields Submission             | Submit form with all fields including SS & defaults|
| 4 | Default Calculator Values         | Open, update, save, and cancel default values      |
| 5 | Negative Scenarios                | Empty fields, invalid inputs, age validation       |

---

## Reports

- **Spec Reporter:** Results are displayed in the terminal after each test run.
- **Allure Reports:** Generated in `test/reports/allure-results/`. To view:
  ```bash
  npx allure generate test/reports/allure-results --clean -o test/reports/allure-report
  npx allure open test/reports/allure-report
  ```
- **Screenshots on Failure:** Saved in `test/reports/screenshots/`.
- **Execution Log:** Written to `test/reports/test-execution.log`.

---

## Key Design Decisions

- **No `browser.pause()`** — All synchronization uses explicit waits (`waitForDisplayed`, `waitForClickable`).
- **External Test Data** — All test data is stored in `test/data/testData.json` for easy maintenance.
- **Reusable Helpers** — Common actions (clear & type, click, scroll) are centralized in `test/utils/helper.js`.
- **Structured Logging** — Winston logger provides timestamped logs to both console and log file.
- **Try-Catch in Tests** — Every test has error handling with meaningful log messages.

---

## Before Submission

> **Important:** Delete `node_modules` and `package-lock.json` before submitting:
> ```bash
> npm run clean
> ```

---

## Author

**Deepak Godse**
