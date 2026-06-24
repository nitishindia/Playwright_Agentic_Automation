// spec: spec/GreenKart-TestPlan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Display', () => {
  test('Verify product card layout and controls', async ({ page }) => {
    // Navigate to GreenKart home page
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/');

    // 1. Observe a single product card
    // Verify product image is displayed
    await expect(page.getByRole('img', { name: 'Brocolli - 1 Kg' })).toBeVisible();

    // Verify product name is shown as a heading
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();

    // Verify price in rupees is visible
    await expect(page.getByText('120')).toBeVisible();

    // Verify quantity adjustment spinbutton is visible
    await expect(page.getByRole('spinbutton').first()).toBeVisible();

    // Verify ADD TO CART button is visible
    await expect(page.getByRole('button', { name: 'ADD TO CART' }).first()).toBeVisible();

    // 2. Test quantity adjustment controls
    // Verify initial quantity value is 1
    const getFirstProductQuantity = async () => {
      return await page.evaluate(() => {
        const inputs = document.querySelectorAll('input[type="number"]');
        return inputs[0].value;
      });
    };

    let initialQuantity = await getFirstProductQuantity();
    expect(initialQuantity).toBe('1');

    // Test clicking + button increases quantity
    await page.getByRole('link', { name: '+' }).first().click();
    let updatedQuantity = await getFirstProductQuantity();
    expect(updatedQuantity).toBe('2');

    // Verify clicking + button one more time
    await page.getByRole('link', { name: '+' }).first().click();
    updatedQuantity = await getFirstProductQuantity();
    expect(updatedQuantity).toBe('3');

    // Test clicking - button decreases quantity
    await page.getByRole('link', { name: '–' }).first().click();
    updatedQuantity = await getFirstProductQuantity();
    expect(updatedQuantity).toBe('2');

    // Test quantity can be manually edited in the input field
    await page.evaluate(() => {
      const inputs = document.querySelectorAll('input[type="number"]');
      inputs[0].click();
      inputs[0].select();
      inputs[0].value = '5';
      inputs[0].dispatchEvent(new Event('change', { bubbles: true }));
    });
    updatedQuantity = await getFirstProductQuantity();
    expect(updatedQuantity).toBe('5');

    // Reset for verification of multiple products
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/');

    // 3. Verify that multiple products have the same structure
    // Verify Cauliflower (second product) has consistent layout
    await expect(page.getByRole('img', { name: 'Cauliflower - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Cauliflower - 1 Kg' })).toBeVisible();
    await expect(page.getByText('60').first()).toBeVisible(); // Cauliflower price

    // Verify second product has functional quantity controls
    const getSecondProductQuantity = async () => {
      return await page.evaluate(() => {
        const inputs = document.querySelectorAll('input[type="number"]');
        return inputs[1].value;
      });
    };

    initialQuantity = await getSecondProductQuantity();
    expect(initialQuantity).toBe('1');

    // Click + button for second product
    await page.getByRole('link', { name: '+' }).nth(1).click();
    updatedQuantity = await getSecondProductQuantity();
    expect(updatedQuantity).toBe('2');

    // Verify all product cards have ADD TO CART button
    const addToCartButtons = page.getByRole('button', { name: 'ADD TO CART' });
    const buttonCount = await addToCartButtons.count();
    expect(buttonCount).toBeGreaterThan(5); // At least more than 5 products visible

    // Verify Cucumber (third product) has same layout
    await expect(page.getByRole('img', { name: 'Cucumber - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Cucumber - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('spinbutton').nth(2)).toBeVisible();
  });
});
