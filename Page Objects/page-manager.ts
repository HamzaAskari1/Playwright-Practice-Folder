import { Page } from '@playwright/test'
import { NavigationPage } from '../Page Objects/navigation-page'
import { FormLayoutsPage } from '../Page Objects/form-layouts-page'
import { DatepickerPage } from '../Page Objects/datepicker-page'

export class PageManager {

    readonly navigateTo: NavigationPage
    readonly formLayoutsPage: FormLayoutsPage
    readonly datepickerPage: DatepickerPage

    constructor(page: Page) {
        this.navigateTo = new NavigationPage(page)
        this.formLayoutsPage = new FormLayoutsPage(page)
        this.datepickerPage = new DatepickerPage(page)
    }

}