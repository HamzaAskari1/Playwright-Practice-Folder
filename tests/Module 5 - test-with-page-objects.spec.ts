import { test} from '@playwright/test'
import { PageManager } from '../Page Objects/page-manager'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/');
})

test('Navigate to form layouts page', async ({ page }) => {
    const pom = new PageManager(page)
    await pom.navigateTo.formLayoutsPage()
    await pom.navigateTo.datePickerPage()
    await pom.navigateTo.smartTablePage()
    await pom.navigateTo.toasterPage()
    await pom.navigateTo.tooltipPage()
})

test('Submit using the grid', async ({ page }) => {
    const pom = new PageManager(page)
    await pom.navigateTo.formLayoutsPage()
    await pom.formLayoutsPage.submitUsingTheGrid('hamza@test.com', 'hamzaaa', 'Option 2')
    await pom.navigateTo.datePickerPage()
    await pom.datepickerPage.selectDateFromCurrent(5)
    await pom.datepickerPage.selectDateRange(5, 10)

})