import { test, expect } from '@playwright/test';

test.beforeEach('login to saucedemo', async function ({ page }) {
    await page.goto('https://saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
})

test('verify heading on dashbord page', async function ({ page }) {
    await page.goto('https://www.saucedemo.com/inventory.html');
    const headingTxt = await page.getByText('Products').isVisible();
    expect(headingTxt).toBeTruthy();
})


test('verify selected product match with cart item', async function ({ page }) {
    const selectedProd = 'Sauce Labs Backpack';
    await page.getByText(selectedProd).click();
    await page.locator('#add-to-cart').click();
    // console.log('Product selected is:',selectedProd);
    await page.locator('[data-test="shopping-cart-link"]').click();
    const cartProduct = await page.locator('[data-test="inventory-item-name"]').textContent();
    // console.log('Cart product name:' , cartProduct);
    expect(cartProduct).toBe(selectedProd);
})