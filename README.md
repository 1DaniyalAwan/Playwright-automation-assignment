# Daraz.pk Playwright Automation Project

Automated end-to-end UI testing suite for **Daraz.pk** built with Playwright and the Page Object Model (POM).

The test searches for electronics, selects a brand, applies the 500–5000 PKR price range, verifies displayed prices and product count, opens a product, and checks for a Free Shipping indicator when available.

## Project Structure

- `pages/HomePage.js` - Homepage navigation and search actions
- `pages/SearchResultsPage.js` - Brand/price filtering, product count, and product selection
- `pages/ProductPage.js` - Product details validation and Free Shipping check
- `tests/daraz.spec.js` - Main automated test suite
- `playwright.config.js` - Playwright runner configuration

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npm test
```

To run with a visible browser:

```bash
npm run test:headed
```

To open the HTML report:

```bash
npm run show-report
```
