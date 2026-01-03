import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';
import { faker } from '@faker-js/faker'; // Faker

test.describe('PIM Module Scenarios', () => {
  let loginPage: LoginPage;
  let pimPage: PIMPage;

  // Faker Data Variables
  let firstName: string;
  let lastName: string;
  let employeeId: string;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    pimPage = new PIMPage(page);

    // Generate Faker Data
    firstName = faker.person.firstName();
    lastName = faker.person.lastName();
    employeeId = faker.number.int({ min: 2000, max: 1000000000 }).toString();
    console.log('Data Employee:', { firstName, lastName, employeeId });

    // Login Steps
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
  });

  // SCENARIO 1: Add New Employee
  test('Scenario 1: Add new employee successfully', async () => {
    test.setTimeout(60000);
    await pimPage.gotoAddEmployee();
    await pimPage.addEmployee(firstName, lastName, employeeId);

    await expect(pimPage.successMessage).toBeVisible();
    await expect(pimPage.successMessage).toContainText('Successfully Saved');
  });

  // SCENARIO 2: Search Employee
  test('Scenario 2: Search for existing employee', async ({ page }) => {
    test.setTimeout(60000);
    
    // Create Employee
    await pimPage.gotoAddEmployee();
    await pimPage.addEmployee(firstName, lastName, employeeId);
    await expect(pimPage.successMessage).toBeVisible();
    // Search
    const fullName = `${firstName} ${lastName}`;
    await pimPage.searchEmployee(fullName);
    // Assertions - Verify Table contains the name
    await expect(pimPage.recordsTable).toContainText(fullName);
  });

  // SCENARIO 3: Validation (Negative Test)
  test('Scenario 3: Should show validation error when fields are empty', async ({ page }) => {
    test.setTimeout(60000);
    await pimPage.gotoAddEmployee();
    
    // Click save without input any data
    await pimPage.saveButton.click();

    // Assertion Text Required 
    await expect(page.getByText('Required')).toHaveCount(3);
    // Assertion Class Error (Red Border)
    await expect(pimPage.firstNameInput).toHaveClass(/oxd-input--error/);
    await expect(pimPage.lastNameInput).toHaveClass(/oxd-input--error/);
    
  });

  // SCENARIO 4: Delete Employee
  test('Scenario 4: Should be able to delete an employee', async ({ page }) => {    
    test.setTimeout(60000);
    // Create Employee
    await pimPage.gotoAddEmployee();
    await pimPage.addEmployee(firstName, lastName, employeeId);
    // Assertion Success Message
    await expect(pimPage.successMessage).toBeVisible();

    // Find Employee has been created
    const fullNameToDeleted = `${firstName} ${lastName}`;
    await pimPage.searchEmployee(fullNameToDeleted);
    // Assertion name has been found in table
    await expect(pimPage.recordsTable).toContainText(fullNameToDeleted);

    // Delete Employee
    await pimPage.deleteEmployee();

    // Assertion Success Message Deleted
    await expect(pimPage.successMessage).toBeVisible();
    await expect(pimPage.successMessage).toContainText('Successfully Deleted');

    // Verification data has been deleted
    await pimPage.searchEmployee(fullNameToDeleted);

    // Assertions "No Records Found"
    await expect(pimPage.noRecordsFoundMessage).toBeVisible();
    await expect(pimPage.noRecordsFoundMessage).toContainText('No Records Found');
  });

  
});