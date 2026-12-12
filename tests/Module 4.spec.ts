import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/');
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()

})

test('input fields', async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    const UsingTheGridForm = page.locator('nb-card', { hasText: "Using the Grid" })

    await UsingTheGridForm.getByPlaceholder('Email').fill('hamzawii.com')
    await UsingTheGridForm.getByPlaceholder('Email').clear()
    await UsingTheGridForm.pressSequentially('hamzaaaa', {delay: 500})

})


test('Radio Buttons', async ({ page }) => {

    const UsingTheGridForm = page.locator('nb-card', { hasText: "Using the Grid" })
    const radio1 = UsingTheGridForm.getByRole('radio', { name: 'Option 1' })
    const radio2 = UsingTheGridForm.getByRole('radio', { name: 'Option 2' })

    await radio1.check({ force: true })
    await radio2.check({ force: true })
    await expect(radio2).toBeChecked()
    await expect(radio1).not.toBeChecked()

    //await UsingTheGridForm.getByLabel('Option 1').check({ force: true })
    //await UsingTheGridForm.getByRole('radio', { name: 'Option 2' }).check({ force: true }) //do not use click()
    // const radiostatus1 = await UsingTheGridForm.getByRole('radio', { name: 'Option 2' }).isChecked()
    // expect(radiostatus).toBeTruthy() //not the right way
    // await expect(UsingTheGridForm.getByRole('radio', { name: 'Option 2' })).toBeChecked()
    // await expect(UsingTheGridForm.getByRole('radio', { name: 'Option 1' })).not.toBeChecked()
})


test('Checkboxes', async ({ page }) => {
    const checkbox1 = await page.locator('nb-checkbox').getByRole('checkbox', { name: 'Hide on click' })
    await checkbox1.uncheck({ force: true })
    //await checkbox1.uncheck({force: true})
    expect(checkbox1).not.toBeChecked()

    const allboxes = await page.getByRole('checkbox') // all checkboxes on the page

    for (const box of await allboxes.all()) {
        await box.uncheck({ force: true })
        await expect(box).not.toBeChecked()
    }
})

test('Tooltips', async ({ page }) => {
    await page.getByText('Tooltip').click()
    await page.getByRole('button', { name: 'Top' }).hover()
    await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')

})

test('Browser Dialog Box', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    //must declare the dialog event before clicking the button that triggers it
    await page.on('dialog', dialog => {
        console.log(dialog.message())
        expect(dialog.message()).toEqual('Are you sure you want to delete?')
        dialog.accept()
    })
    await page.locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash').click()
    expect(page.locator('tr', { hasText: 'mdo@gmail.com' })).not.toBeVisible()

})


test('HTML Dialog Box', async ({ page }) => {
    await page.getByText('Dialog').click()

    const OpenDialogButton = await page.
        locator('nb-card', { hasText: 'Open Dialog' }).
        getByRole('button', { name: 'Open Dialog with component' })

    await OpenDialogButton.click()

    const DialogBox = await page.locator('nb-card', { hasText: 'This is a title passed to the dialog component' })
    const DialogBoxButton = DialogBox.getByRole('button')

    await expect(DialogBox).toBeVisible()
    await expect(DialogBox).toContainText('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras convallis tincidunt tincidunt. Vestibulum vulputate maximus massa vel tristique. Suspendisse potenti. Duis aliquet purus sed dictum dictum. Donec fringilla, purus at fermentum imperdiet, velit enim malesuada turpis, quis luctus arcu arcu nec orci. Duis eu mattis felis. Quisque sollicitudin elementum nunc vel tincidunt. Vestibulum egestas mi nec iaculis varius. Morbi in risus sed sapien ultricies feugiat. Quisque pulvinar mattis purus, in aliquet massa aliquet et.')
    await expect(DialogBoxButton).toBeVisible()
    await DialogBoxButton.click()
})

test('Date Picker by Text', async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const formpicker = await page.getByPlaceholder('Form Picker')

    await formpicker.click()

    await page.locator('.day-cell:not(.bounding-month)').getByText('2', { exact: true }).click()

})

test('Date Picker by date object', async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()
    const formpicker = await page.getByPlaceholder('Form Picker')
    await formpicker.click()

    const date = new Date()
    date.setDate(date.getDate() + 60) //The getDate() method of Date instances returns the day of the month for this date according to local time.

    const expecteddate = date.getDate().toString() //The getDate() method of Date instances returns the day of the month for this date according to local time. and transforms it to string

    const expectedmonth = date.toLocaleString('en-US', { month: 'short' })
    const expectedmonthLong = date.toLocaleString('en-US', { month: 'long' })
    const expectedyear = date.getFullYear()
    const expectedDate = `${expectedmonth} ${expecteddate}, ${expectedyear}`


    let currentmonthandyear = await page.locator('nb-calendar-view-mode').textContent() // variable to have the value of the month & year of current calendar 
    const expectedMonthAndYear = `${expectedmonthLong} ${expectedyear}` //concatenate the exepcted month and year based on the calculations in row 84

    while (!currentmonthandyear?.includes(expectedMonthAndYear)) { //the expected set date set in step 84 and compare it with the current view of the calendar then move to next month

        await page.locator('.next-month').click()
        currentmonthandyear = await page.locator('nb-calendar-view-mode').textContent()
    }

    await page.locator('.day-cell:not(.bounding-month)').getByText(expecteddate, { exact: true }).click()
    await expect(formpicker).toHaveValue(expectedDate)
})

test('iFrames', async ({ page }) => {
    await page.getByText('Dialog').click()

    const iframelocator = page.frameLocator('[data-cy="esc-close-iframe"]')
    await iframelocator.getByRole('button', { name: 'Open Dialog with esc close' }).click()

})

test('DragNdrop', async ({ page }) => {
    await page.getByText('Extra Components').click()
    await page.getByText('Drag & Drop').click()

    //Option 1
    await page.getByText('Get groceries').dragTo(page.locator('#drop-list'))

    //Option 2
    await page.getByText('Feed the dog').hover()
    await page.mouse.down()
    await page.locator('#drop-list').hover()
    await page.mouse.up()
})


test('Lists & Dropdowns', async ({ page }) => {

    //standard dropdown
    await page.locator('.form-group', { hasText: 'Toast type:' }).getByRole('combobox').selectOption('info')
    await expect(page.getByRole('combobox')).toHaveValue('info')

    //custom dropdowns
    await page.locator('.form-group', { hasText: 'Position' }).locator('nb-select').click()

    //option 1
    await page.getByRole('list').getByText('bottom-right').click() //filter list then go to the option

    //option 2
    // await page.locator('nb-option', { hasText: 'bottom-end' }).click() //go directly to the option
    // await expect(page.locator('.form-group', { hasText: 'Position' }).locator('nb-select')).toHaveText('bottom-end')

    //looping through the list
    const positionofdropdownfield = page.locator('.form-group', { hasText: 'Position' }).locator('nb-select')
    await positionofdropdownfield.click()

    const alllistvalues = await page.locator('nb-option').allTextContents()
console.log(alllistvalues)
    for (const listvalue of alllistvalues) {

        await page.locator('nb-option', { hasText: listvalue }).click()
        expect(positionofdropdownfield).toHaveText(listvalue)
        await positionofdropdownfield.click()

    }

})

test('SLiders', async ({ page }) => {



})