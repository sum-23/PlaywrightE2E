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

test.describe.serial("Check registration functionality", () => {

    test('Register with mandatory data', async ({ page }) => {

        let app = new AppPages(page);
        

        await app.homePage.navigateToRegisterPage();
        logger.info('Navigated to register page');

        await app.registerPage.enterFirstName(faker.person.firstName());
        logger.info('Entered first name');

        await app.registerPage.enterLastName(faker.person.lastName());
        logger.info('Entered last name');

        await app.registerPage.enterEmail(faker.internet.email());
        logger.info('Entered email');

        await app.registerPage.enterTelephone(faker.string.numeric(10));
        logger.info('Entered telephone');

        await app.registerPage.enterPassword(userData1.password.pass);
        logger.info('Entered password');

        await app.registerPage.enterConfirmPassword(userData1.password.passConfirm);
        logger.info('Entered confirm password');

        await app.registerPage.acceptPrivacyPolicy();
        logger.info('Accepted privacy policy');

        await app.registerPage.clickContinue();
        logger.info('Clicked continue');

        await expect(page).toHaveURL(/.*success/);
        logger.info('Registration successful, navigated to success page');

    });

    test('Register with all data', async ({ page }) => {

        let app = new AppPages(page);

        await app.homePage.navigateToRegisterPage();
        logger.info('Navigated to register page');

        await app.registerPage.enterFirstName(faker.person.firstName());
        logger.info('Entered first name');

        await app.registerPage.enterLastName(faker.person.lastName());
        logger.info('Entered last name');

        await app.registerPage.enterEmail(faker.internet.email());
        logger.info('Entered email');

        await app.registerPage.enterTelephone(faker.string.numeric(10));
        logger.info('Entered telephone');

        await app.registerPage.enterPassword(userData1.password.pass);
        logger.info('Entered password');

        await app.registerPage.enterConfirmPassword(userData1.password.passConfirm);
        logger.info('Entered confirm password');

        await app.registerPage.selectYesForSubscribe();
        logger.info('Selected yes for subscribe');

        await app.registerPage.acceptPrivacyPolicy();
        logger.info('Accepted privacy policy');

        await app.registerPage.clickContinue();
        logger.info('Clicked continue');

        await expect(page).toHaveURL(/.*success/);
        logger.info('Registration successful, navigated to success page');

    });

});