import {Screenshots} from '../utils/Screenshots';

export class RegisterPage {
    constructor(page) {
        this.page = page;
        this.Screenshots = new Screenshots(page);

        this.firstNameInput = page.getByLabel('First Name');
        this.lastNameInput = page.getByLabel('Last Name');
        this.emailInput = page.getByLabel('E-Mail');
        this.telephoneInput = page.getByLabel('Telephone');
        this.passwordInput = page.locator("//input[@id='input-password']");
        this.confirmPasswordInput = page.locator("//input[@id='input-confirm']");
        this.subscribeYesRadio = page.getByLabel('Yes');
        this.subscribeNoRadio = page.getByLabel('No');
        this.privacyPolicyCheckbox = page.locator("//input[@name='agree']");
        this.continueButton = page.getByRole('button', { name: 'Continue' });
    }

    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }

    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async enterTelephone(telephone) {
        await this.telephoneInput.fill(telephone);
    }

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    async enterConfirmPassword(confirmPassword) {
        await this.confirmPasswordInput.fill(confirmPassword);
    }

    async selectYesForSubscribe() {
        await this.subscribeYesRadio.check();
    }

    async selectNoForSubscribe() {
        await this.subscribeNoRadio.check();
    }

    async acceptPrivacyPolicy() {
        await this.privacyPolicyCheckbox.check();
        await this.Screenshots.takeScreenshot('Entered all data');
    }

    async clickContinue() {
        await this.continueButton.click();
    }

}