import { test, expect } from '@playwright/test';

test('Test Something', async ({ page }) => {
    await page.goto('https://store.johnwillneverdie.com');

    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();

    await page.getByLabel('Main').getByRole('link', { name: 'Shop' }).click();

    await expect(page).toHaveURL('https://store.johnwillneverdie.com/shop/');

    await expect()
});