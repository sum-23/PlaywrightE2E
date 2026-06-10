import { test, expect } from '@playwright/test';
const logger = require('../utils/logger')

test.beforeEach(async ({ page }) => {

    logger.info('Test Starts');
    await page.goto('/demo');
    logger.info('Navigated to demo page');

});

test.afterEach(async ({ page }) => {
    
    logger.info('Test Ends');
});

test.describe.serial("Check base functionality", () => {

    test('Check page url', async ({ page }) => {
        await expect(page).toHaveURL(/.*demo/)
        logger.info('URL is correct');
    });

    test('Check page title', async ({ page }) => {
        await expect(page).toHaveTitle('Your Store');
        logger.info('Title is correct');
    });

}
);
