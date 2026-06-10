export class HomePage {
    constructor(page) {
        this.page = page;
        this.myAccountLink = page.getByRole('link', { name: 'My Account', exact: true });
        this.loginLink = page.getByRole('link', { name: 'Login' });
        this.registerLink = page.getByRole('link', { name: 'Register' });
    }

    async navigateToLoginPage() {

        await this.page.goto('/demo');
        await this.myAccountLink.click();
        await this.loginLink.first().click();
    }

    async navigateToRegisterPage() {
        await this.page.goto('/demo');
        await this.myAccountLink.click();
        await this.registerLink.first().click();
    }
}