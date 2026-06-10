import { test } from '@playwright/test';

export class Screenshots {

    constructor(page) {
        this.page = page;
    }

    async takeScreenshot(name) {

        const screenshot = await this.page.screenshot({ fullPage: true });

        await test.info().attach(name, {
            body: screenshot,
            contentType: "image/png"
        });
    }
}