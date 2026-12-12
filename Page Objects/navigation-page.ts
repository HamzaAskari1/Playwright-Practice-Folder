import { Locator, Page } from '@playwright/test';
import { step } from '../helpers/test-step-decorator';

export class NavigationPage {

    private readonly page: Page
    readonly FormLayouts: Locator

    constructor(page: Page) {
        this.page = page
        this.FormLayouts = page.getByText('Form Layouts')
    }
@step
    async formLayoutsPage() {
        await this.selectGroupMenueItem('Forms')
        await this.FormLayouts.click()
    }
@step
    async datePickerPage() {
        await this.selectGroupMenueItem('Forms')
        await this.page.getByText('Datepicker').click()
    }
@step
    async toasterPage() {
        await this.selectGroupMenueItem('Modal & Overlays')
        await this.page.getByText('Toastr').click()
    }
@step
    async tooltipPage() {
        await this.selectGroupMenueItem('Modal & Overlays')
        await this.page.getByText('Tooltip').click()
    }
@step
    async smartTablePage() {
        await this.selectGroupMenueItem('Tables & Data')
        await this.page.getByText('Smart Table').click()
    }

    private async selectGroupMenueItem(groupMenuTitle: string) {
        const grouMenuItem = this.page.getByTitle(groupMenuTitle)
        const groupMenuItemState = await grouMenuItem.getAttribute('aria-expanded')
        if (groupMenuItemState == 'false') {
            await grouMenuItem.click()
        }

    }
}