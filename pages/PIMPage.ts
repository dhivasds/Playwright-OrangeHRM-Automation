import { type Page, type Locator, expect } from '@playwright/test';

export class PIMPage {
  readonly page: Page;
  
  // --- MAIN LOCATOR ---
  readonly menuPIM: Locator;
  readonly headingFormTabel: Locator;
  readonly addButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIDInput: Locator;
  readonly saveButton: Locator;
  readonly successMessage: Locator;
  readonly noRecordsFoundMessage: Locator;

  // --- LOCATOR FEATURE SEARCH & DELETE ---
  readonly employeeListTab: Locator;
  readonly searchNameInput: Locator;
  readonly searchButton: Locator;
  readonly recordsTable: Locator;
  readonly deleteIcon: Locator;
  readonly confirmDeleteButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Navigation & Buttons
    this.menuPIM = page.getByRole('link', { name: 'PIM' });
    this.addButton = page.getByRole('button', { name: 'Add' });

    // Form Input
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.employeeIDInput = page.locator('input').nth(5);
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.successMessage = page.locator('.oxd-toast-content');

    // Search & Table Elements
    this.employeeListTab = page.getByRole('link', { name: 'Employee List' });
    this.searchNameInput = page.locator('form input').first(); 
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.recordsTable = page.locator('.orangehrm-employee-list');

    // 4. Delete Elements
    this.deleteIcon = page.locator('.bi-trash'); 
    this.confirmDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });
    this.noRecordsFoundMessage = page.locator('#oxd-toaster_1').getByText('No Records Found');
  }

  // --- ACTIONS (METHOD) ---

  async gotoAddEmployee() {
    await this.menuPIM.click(); 
    await this.addButton.click(); 
  }

  // Form input table employee
  async addEmployee(firstName: string, lastName: string, employeeId: string) {
    await this.page.waitForLoadState('domcontentloaded'); // wait until html has loaded
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.employeeIDInput.clear();
    await this.employeeIDInput.fill(employeeId);
    await this.saveButton.click();
    await this.page.waitForTimeout(1000); // wait for table to load
  }

  // Find Employee
  async searchEmployee(name: string) {
    await this.employeeListTab.click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.searchNameInput.fill(name);
    await this.searchButton.click();
    await this.page.waitForTimeout(1000); 
  }

  //   Delete Employee has been found in first row
  async deleteEmployee() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.deleteIcon.first().click();
    await this.confirmDeleteButton.click();
  }


}