import { expect } from '@playwright/test';
import {Screenshots} from '../utils/Screenshots';

export class LoginPage {
    constructor(page) {
        this.page = page;
        this.Screenshots = new Screenshots(page);

        this.emailInput = page.getByLabel('E-Mail Address');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.validationMessage = page.getByText('Warning: No match for E-Mail Address and/or Password.');
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.Screenshots.takeScreenshot('Credentials Entered');
        await this.loginButton.click();
        await this.Screenshots.takeScreenshot('Login Attempted');
    }

}