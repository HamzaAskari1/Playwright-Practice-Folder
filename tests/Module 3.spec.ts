import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/');
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})




test('locator Syntax Rules', async ({ page }) => {
    //by tag
    page.locator('input')

    //by id
    page.locator('#inputEmail1')  //this is an ID for this locator

    //by class
    page.locator('.input-full-width')  //this is a class for this locator

    //find any atribute  
    page.locator('[placeholder="Email"]')  //this is a placeholder for this locator

    //find full class
    page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')  //this is a full class for this locator

    //find by partial text
    page.locator(':text("Using")')  //this is a text for this locator

    //find by exact text
    page.locator(':text-is("Using the Grid")')  //this is a text for this locator

})


test('User-Visible Locators', async ({ page }) => {

    await page.getByRole('button', { name: 'Sign in' }).first().click()
    await page.getByRole('textbox', { name: 'Email' }).nth(1).fill('hamza1askari@gmail.com')

    await page.getByLabel('Email address').fill('123456')
    await page.getByPlaceholder('Jane Doe').fill('Hamzaaaa')
    await page.getByText('Sign in').nth(1).click()
    await page.getByTestId('inputEmail1').fill('ASKARI')
    await page.getByTitle('Modal & Overlays').click()
})


test('Locating Child Elements', async ({ page }) => {

    //await page.locator('nb-card nb-radio-group :text-is("Option 2")' ).click()
    //await page.locator('nb-card').filter({ hasText: 'Inline form' }).getByPlaceholder('Email').fill('hamza1askari@gmail.com')
    await page.locator('nb-card').filter({ hasText: 'Using the Grid' }).getByText('Option 1').click()
})


test('Locating Parent Elements', async ({ page }) => {
    const parentCard = await page.locator('nb-card').filter({ hasText: 'Using the Grid' });
    await parentCard.getByRole('button', { name: 'Sign in' }).click()

    await page.locator('nb-card', { has: page.locator('#inputEmail1') }).getByRole('button', { name: 'Sign in' }).click()

    await page.locator('nb-card ')
        .filter({ has: page.locator('nb-checkbox') })
        .filter({ hasText: 'Sign in' })
        .getByPlaceholder('Email')
        .fill('hamzawi@gmail.com')

    await page.locator('nb-card')
        .locator('#inputEmail1')
        .fill('hamzawi@gmail.com')

    await page.getByText('Using the Grid').locator('..').getByRole('button').click()
})

test('Getting Text from Web Elements', async ({ page }) => {

    // Extracting text
    const BasicFormText = await page.locator('nb-card').filter({ hasText: 'Basic form' })
    const textContent = await BasicFormText.getByRole('button').textContent()
    //console.log(textContent)
    expect(textContent).toEqual('Submit')

    //extact multiple text values
    const UsingTheGrid = await page.locator('nb-radio').allTextContents()
    // console.log(UsingTheGrid)
    expect(UsingTheGrid).toEqual(['Option 1', 'Option 2', 'Disabled Option'])

    //extact input field values

    const emailinputfield = await BasicFormText.getByRole('textbox', { name: 'Email' })
    await emailinputfield.fill('hamzawiwwwww')
    const inputValue1 = await emailinputfield.inputValue()
    console.log(inputValue1)
    expect(inputValue1).toEqual('hamzawiwwwww')

    //extract attribute value
    const emailplaceholder = await emailinputfield.getAttribute('class')
    console.log(emailplaceholder)
    //expect(emailplaceholder).toEqual('Email')

})


test('Assertions', async ({ page }) => {

    //general assertion
    const BasicFormTextbutton = await page.locator('nb-card').filter({ hasText: 'Basic form' }).getByRole('button')
    const buttontextContent = await BasicFormTextbutton.textContent()
    expect(buttontextContent).toEqual('Submit')

    //locator assertion
    await expect(BasicFormTextbutton).toHaveText('Submit')

})



test('Code Generation', async ({ page }) => {
//await page.getByRole('textbox', { name: 'Jane Doe' }).fill('Hamza Askari')
await page.locator('form').filter({ hasText: 'Remember meSubmit' })
          .getByPlaceholder('Email')
          .fill('hamzaaaa.test')


})
