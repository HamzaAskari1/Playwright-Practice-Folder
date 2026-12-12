import { Page, expect } from '@playwright/test';
import { step } from '../helpers/test-step-decorator';

export class DatepickerPage {

    private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }
@step
    async selectDateFromCurrent(dayFromToday: number) {

        const formpicker = this.page.getByPlaceholder('Form Picker')
        await formpicker.click()
        const expectedDate = await this.selectDateInCalendar(dayFromToday)
        await expect(formpicker).toHaveValue(expectedDate)
    }
@step
    async selectDateRange(dayStart: number, dayEnd: number) {

        const formpicker = this.page.getByPlaceholder('Range Picker')
        await formpicker.click()
        const expectedDateStart = await this.selectDateInCalendar(dayStart)
        const expectedDateEnd = await this.selectDateInCalendar(dayEnd)
        const expectedDateRange = `${expectedDateStart} - ${expectedDateEnd}`
        await expect(formpicker).toHaveValue(expectedDateRange)
    }

    private async selectDateInCalendar(dayFromToday: number) {

        const date = new Date();
        date.setDate(date.getDate() + dayFromToday) //The getDate() method of Date instances returns the day of the month for this date according to local time.
        const expecteddate = date.getDate().toString() //The getDate() method of Date instances returns the day of the month for this date according to local time. and transforms it to string
        const expectedmonth = date.toLocaleString('en-US', { month: 'short' })
        const expectedmonthLong = date.toLocaleString('en-US', { month: 'long' })
        const expectedyear = date.getFullYear()
        const expectedDate = `${expectedmonth} ${expecteddate}, ${expectedyear}`
        let currentmonthandyear = await this.page.locator('nb-calendar-view-mode').textContent() // variable to have the value of the month & year of current calendar 
        const expectedMonthAndYear = `${expectedmonthLong} ${expectedyear}` //concatenate the exepcted month and year based on the calculations in row 84
        while (!currentmonthandyear?.includes(expectedMonthAndYear)) { //the expected set date set in step 84 and compare it with the current view of the calendar then move to next month
            await this.page.locator('.next-month').click()
            currentmonthandyear = await this.page.locator('nb-calendar-view-mode').textContent()
        }
        await this.page.locator('.day-cell:not(.bounding-month)').getByText(expecteddate, { exact: true }).click()
        return expectedDate
    }
}