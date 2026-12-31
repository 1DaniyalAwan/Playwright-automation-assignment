const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { ProductPage } = require('../pages/ProductPage');

test.describe('Daraz.pk E-Commerce Automation Suite', () => {
  test('Search electronics, filter by brand and price, open product, check free shipping', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);
    const productPage = new ProductPage(page);

    await homePage.goto();
    await expect(page).toHaveURL(/daraz\.pk/i);

    await homePage.searchFor('electronics');
    await expect(page).toHaveURL(/electronics/i);
    await searchResultsPage.waitForResults();

    await searchResultsPage.applyFirstAvailableBrandFilter();
    await expect(searchResultsPage.productCards.first()).toBeVisible();

    await searchResultsPage.applyPriceFilter(500, 5000);

    const productCount = await searchResultsPage.getProductCount();
    console.log(`Total products found: ${productCount}`);
    expect(productCount).toBeGreaterThan(0);

    await searchResultsPage.openFirstProduct();
    await productPage.verifyPageLoaded();
    await expect(productPage.productTitle).toBeVisible();

    const hasFreeShipping = await productPage.isFreeShippingVisible();
    console.log(`Free Shipping Available: ${hasFreeShipping}`);
  });
});
