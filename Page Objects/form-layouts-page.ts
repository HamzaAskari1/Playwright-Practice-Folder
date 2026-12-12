import { Locator, Page } from '@playwright/test';
import { step } from '../helpers/test-step-decorator';

export class FormLayoutsPage {

 private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }
    @step
    async submitUsingTheGrid(email: string, password: string, optionText: string) {

        const UsingTheGridForm = this.page.locator('nb-card', { hasText: "Using the Grid" })

        await UsingTheGridForm.getByRole('textbox', { name: 'Email' }).fill(email)
        await UsingTheGridForm.getByRole('textbox', { name: 'Password' }).fill(password)
        await UsingTheGridForm.getByRole('radio', { name: optionText }).check({ force: true })
        await UsingTheGridForm.getByRole('button', { name: 'Sign in' }).click()

    }

}