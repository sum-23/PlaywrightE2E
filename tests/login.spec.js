//@ts-check
import { test, expect } from 'playwright/test';
import { userData1 } from '../data/userData';
import { AppPages } from '../utils/AppPages';
import { faker } from '@faker-js/faker';
const logger = require('../utils/logger')

test.beforeEach(async ({ page }) => {
    logger.info('Test Starts');
})

test.afterEach(async ({ page }) => {
    logger.info('Test Ends');
});

test.describe.serial("Check login functionality", () => {

    test('Login with valid credentials', async ({ page }) => {

        let app = new AppPages(page);

        await app.homePage.navigateToLoginPage();
        logger.info('Navigated to login page');
        logger.info('Attempting login with valid credentials');
        await app.loginPage.login(userData1.validUser.email, userData1.validUser.password);
        await expect(page).toHaveURL(/.*account/);
        logger.info('Login successful, navigated to account page');
    });

    test('Login with invalid credentials', async ({ page }) => {

        let app = new AppPages(page);

        await app.homePage.navigateToLoginPage();
        logger.info('Navigated to login page');
        logger.info('Attempting login with invalid credentials');
        await app.loginPage.login(faker.internet.email(), userData1.invalidUser.password);
        await expect(app.loginPage.validationMessage).toBeVisible();
        logger.info('Login failed with invalid credentials');

    });

});