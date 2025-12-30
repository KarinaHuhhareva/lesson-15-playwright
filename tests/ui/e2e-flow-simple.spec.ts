import {test, expect} from "@playwright/test";
import { LoginPage } from '../pages/login-page';
import { OrderPage } from '../pages/order-page';
import { faker } from "@faker-js/faker"
import { USERNAME, PASSWORD } from '../../config/env-data'

test('signIn button disabled when incorrect data inserted', async ({page}) => {
    const authPage = new LoginPage(page);

    await authPage.open();
    await authPage.usernameField.fill(faker.lorem.word(2));
    await authPage.passwordField.fill(faker.lorem.word(7));
    await expect(authPage.signinButton).toBeDisabled();
})

test('login with correct creds and verify order creation page', async ({page}) => {
    const authPage = new LoginPage(page);

    await authPage.open();
    const orderCreationPage = await authPage.signIn(USERNAME, PASSWORD);
    await orderCreationPage.checkInnerComponentsVisible();
})