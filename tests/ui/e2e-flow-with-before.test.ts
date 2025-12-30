import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login-page'
import { faker } from '@faker-js/faker'
import { PASSWORD, USERNAME } from '../../config/env-data'

let loginPage: LoginPage

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await loginPage.open()
})

test('signIn button disabled when incorrect data inserted', async ({}) => {
    await loginPage.usernameField.fill(faker.lorem.word(2))
    await loginPage.passwordField.fill(faker.lorem.word(7))
    await expect(loginPage.signinButton).toBeDisabled()
})

test.skip('error message displayed when incorrect credentials used', async ({}) => {
    // implement test
})

test('login with correct credentials and verify order creation page', async ({}) => {
    const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
    await expect(orderCreationPage.statusButton).toBeVisible()
    await orderCreationPage.checkInnerComponentsVisible();
})

test('login and create order', async ({page}) => {
    const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
    await orderCreationPage.nameField.fill(faker.lorem.word(2))
    await orderCreationPage.phoneField.fill(faker.lorem.word(7))
    await orderCreationPage.commentField.fill(faker.lorem.word(7))

    await orderCreationPage.checkCreationPopupVisible(false)
    await orderCreationPage.createOrderButton.click();
    await page.waitForTimeout(1000);
    await orderCreationPage.checkCreationPopupVisible(true)
})