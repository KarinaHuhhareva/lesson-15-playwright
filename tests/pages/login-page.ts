import {Locator, Page} from "@playwright/test";
import { OrderPage } from "./order-page";
import { SERVICE_URL } from '../../config/env-data';

export class LoginPage {
    readonly page: Page;
    readonly url: string = SERVICE_URL;
    readonly signinButton: Locator;
    readonly usernameField: Locator;
    readonly passwordField: Locator;

    constructor(page: Page) {
        this.page = page;
        this.signinButton = page.getByTestId('signIn-button');
        this.usernameField = page.getByTestId('username-input');
        this.passwordField = page.getByTestId('password-input');
    }

    async open() {
        await this.page.goto(this.url);
    }

    async signIn(username: string, password: string) {
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.signinButton.click();
        return new OrderPage(this.page);
    }
}