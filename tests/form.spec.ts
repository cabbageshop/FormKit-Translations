import { test, expect } from '@playwright/test';
import { customerLocale } from '../src/customerLocale';

test.describe('FormKit Translation Experiment', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display labels from the customer locale', async ({ page }) => {
    const labels = customerLocale.en.ui;
    
    // Check if initial labels from customerLocale are present
    await expect(page.getByLabel(labels.first_name)).toBeVisible();
    await expect(page.getByLabel(labels.last_name)).toBeVisible();
    await expect(page.getByLabel(labels.email)).toBeVisible();
    
    // Check placeholders
    await expect(page.getByPlaceholder(labels.first_name_placeholder)).toBeVisible();
    await expect(page.getByPlaceholder(labels.email_placeholder)).toBeVisible();
  });

  test('should update form labels in real-time when edited in the translation editor', async ({ page }) => {
    const newFirstNameLabel = 'Actually my first name';
    
    // Find the input in the editor for first_name
    // In App.vue we have <label for="first_name">first name</label>
    const firstNameEditorInput = page.locator('input#first_name');
    
    // Update the label in the editor
    await firstNameEditorInput.fill(newFirstNameLabel);
    
    // The form on the right should now have the new label
    await expect(page.getByLabel(newFirstNameLabel)).toBeVisible();
  });

  test('should show custom validation messages from the customer locale', async ({ page }) => {
    // Submit empty form to trigger validation
    await page.getByRole('button', { name: /submit/i }).click();
    
    // Check for custom required message
    // Our custom required message is: `Please provide your ${name.replace('_', ' ')}.`
    await expect(page.getByText('Please provide your first name.')).toBeVisible();
    await expect(page.getByText('Please provide your email.')).toBeVisible();
  });
});
