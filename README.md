# 🎭 Playwright Automation - OrangeHRM

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=Playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

## 📄 Project Overview
This repository contains an automated End-to-End (E2E) test suite for the **OrangeHRM** demo application. The framework is built using **Playwright** with **TypeScript**, following the **Page Object Model (POM)** design pattern to ensure code reusability and maintainability.

The goal of this project is to demonstrate modern test automation practices, including handling dynamic elements, data isolation, and robust assertions.

## 🚀 Key Features
* **Page Object Model (POM):** Separates page details (selectors) from test logic for better maintainability.
* **Dynamic Data Generation:** Uses `@faker-js/faker` combined with Timestamps to create unique test data, preventing "Duplicate ID" errors and race conditions.
* **Robust Assertions:** Implements specific assertions (e.g., checking specific validation messages on exact input fields).
* **Auto-Wait & Retry:** Handles network lag and "Toast Messages" gracefully using Playwright's auto-waiting and custom wait logic.
* **Cross-Browser Support:** Configured for Chromium, Firefox, and WebKit.
* **Reporting:** Generates detailed HTML reports with **Video** and **Screenshots** attached upon test failure.

## 🛠️ Tech Stack
* **Framework:** [Playwright](https://playwright.dev/)
* **Language:** TypeScript
* **Data Generation:** Faker.js
* **Target App:** [OrangeHRM Open Source Demo](https://opensource-demo.orangehrmlive.com/)

## 📂 Project Structure
```text
├── pages/                # Page Object Classes
│   ├── LoginPage.ts      # Locators & Methods for Login
│   ├── PIMPage.ts        # Locators & Methods for PIM (Employee Management)
│   └── DashboardPage.ts  
├── tests/                # Test Specifications
│   ├── login.spec.ts     
│   └── pim.spec.ts       
├── utils/                # Helper functions (optional)
├── playwright.config.ts  # Global Configuration
└── README.md
```


## 💻 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/dhivasds/Playwright-OrangeHRM-Automation.git](https://github.com/dhivasds/Playwright-OrangeHRM-Automation.git)
    cd Playwright-OrangeHRM-Automation  
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Install Playwright Browsers**
    ```bash
    npx playwright install
    ```


## ▶️ Running the Tests

**Run all tests (Headless mode):**
```bash
npx playwright test
```

**Run tests with UI (Headed mode):**
```bash
npx playwright test --headed
```
**View the HTML Report:**

```bash

npx playwright show-report
```


## 🧪 Test Scenarios Covered

##### PIM Module (`pim.spec.ts`)
1.  **Create Employee:** Verify successful employee creation with dynamic ID.
2.  **Search Employee:** Verify data indexing and search functionality using Full Name.
3.  **Validation (Negative Test):** Verify error messages ("Required") and UI states (Red Borders) when saving empty forms.
4.  **Delete Employee:** End-to-end flow of Creating -> Searching -> Deleting an employee.
