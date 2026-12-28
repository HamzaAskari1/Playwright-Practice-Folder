import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }, TestInfo) => {
    await page.goto('https://playground.bondaracademy.com/');
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()
    TestInfo.setTimeout(TestInfo.timeout + 10000) //this will add 10 seconds to the default timeout of this test (in config file)   
})


test('Auto-Waiting', async ({ page }) => {
    test.setTimeout(10000)
    await page.getByRole('button', { name: 'Open with delay 3 seconds' }).click({timeout: 5000})
    const dialogpopup = await page.locator('nb-dialog-container')
    const friendlyreminderbox = await dialogpopup.locator('nb-card-header')


    //*****************//
    //wait for element//
    //***************//

    // await dialogpopup.waitFor()
    // await page.waitForSelector('nb-dialog-container')
    // const friendlyreminderbox = await dialogpopup.locator('nb-card-header').allTextContents()
    // expect(friendlyreminderbox).toContain('Friendly reminder')

    //*********************//
    //wait for API response//
    //********************//

    // await page.waitForResponse('**/delay/*')
    // expect(friendlyreminderbox).toContain('Friendly reminder')


    //**********************//
    //locator assertion wait//
    //**********************//

    // await expect(friendlyreminderbox).toHaveText('Friendly reminder')


})

//hamza 1
//hamza 2
//hamza 3