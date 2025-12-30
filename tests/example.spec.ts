import {test, expect, Locator} from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.waitForLoadState('load');

  // Click the get started link.
  //await page.getByRole('link', { name: 'Get started' }).click();
    const getStartedButton = page.locator("a[class^='getStarted_']");
    await getStartedButton.click();

  // Expects page to have a heading with the name of Installation.
  //await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

    const InstallationHeader: Locator = page.locator("header h1");
    await expect(InstallationHeader).toBeVisible();
    await expect(InstallationHeader).toHaveText("Installation");
});
