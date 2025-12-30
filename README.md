# Playwright Test Project

This project contains end-to-end tests using Playwright for testing both remote authentication and local component functionality.

## Prerequisites

- Node.js (version 14 or higher recommended)
- npm or yarn package manager

## Project Setup

1. Install project dependencies:
   npm install
    2. Install Playwright browsers (if not already installed):
       npx playwright install
    3. Ensure the following files exist in your project:
    - `src/order-flow.html` - Required for local component tests

## Running Tests

### Run all testsh
npx playwright test### Run specific test file
# Run remote authentication tests
npx playwright test hw16-remote-auth.test.ts

# Run local component tests
npx playwright test hw16-local-component.test.ts### Run tests in headed mode (with browser UI)
npx playwright test --headed### Run tests in debug mode
npx playwright test --debug## Environment Variables

For remote authentication tests, you can optionally set the `APP_URL` environment variable:

# Linux/Mac
export APP_URL="http://your-app-url.com"
npx playwright test hw16-remote-auth.test.ts

# Windows
set APP_URL=http://your-app-url.com
npx playwright test hw16-remote-auth.test.tsIf `APP_URL` is not set, the tests will default to `localhost`.

## Test Suites

- **Remote Auth Tests** (`hw16-remote-auth.test.ts`): Tests authentication functionality on a remote application
- **Local Component Tests** (`hw16-local-component.test.ts`): Tests a local HTML component for order flow functionality