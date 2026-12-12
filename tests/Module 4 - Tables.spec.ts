import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/');
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

})


test('Web Tables Navigation and Looping', async ({ page }) => {

    // select any row by any visible text
    const tableRowByEmail = page.getByRole('row', { name: 'twitter@outlook.com' })

    await tableRowByEmail.locator('.nb-edit').click()
    await tableRowByEmail.getByPlaceholder('Age').fill('35')
    await tableRowByEmail.locator('.nb-checkmark').click()
    await expect(tableRowByEmail.locator('td').last()).toHaveText('35')

    //get row by speciic value
    const tableRowByID = page.getByRole('row').filter({ has: page.getByRole('cell')})
    await tableRowByID.locator('.nb-edit').click()

    await page.locator('tbody').getByPlaceholder('E-mail').fill('hamza@test')
    await page.locator('.nb-checkmark').click()
    await expect(tableRowByID.locator('td').nth(5)).toHaveText('hamza@test')

    //loop through loops

    const ages = ["20", "30", "40", "50"]

    for (const age of ages) {
        // type age in input field.
        await page.getByPlaceholder('Age').fill(age)


        if (age === "50") {
            // handle age 200
            await expect(page.locator('tbody')).toContainText('No data found')
        }

        else {
            // handle the remaining ages

            //below line to confirm at least the first line contains the desired row based on the filter and once done
            // then remaining ro
            await expect(page.locator('tbody tr').first().locator('td').last()).toHaveText(age)

            // .all() method collects all table rows
            const alltablerows = await page.locator('tbody tr').all()
            for (let row of alltablerows) {
                await expect(row.locator('td').last()).toHaveText(age)
            }

        }
    }


})