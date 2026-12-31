class SearchResultsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.productCards = page.locator(
      '[data-qa-locator="product-item"], [data-qa-locator="general-products"], .Box--ujueT'
    ).filter({ visible: true });
  }

  async waitForResults() {
    await this.productCards.first().waitFor({ state: 'visible', timeout: 20000 });
  }

  async applyFirstAvailableBrandFilter() {
    const brandHeading = this.page.getByText('Brand', { exact: true }).first();
    await brandHeading.waitFor({ state: 'visible', timeout: 10000 });

    const brandSection = brandHeading.locator(
      'xpath=ancestor::div[contains(@class, "filter") or contains(@class, "Filter")][1]'
    );
    const checkbox = brandSection.locator('input[type="checkbox"]').first();

    if (await checkbox.count()) {
      await checkbox.check({ force: true });
    } else {
      await brandHeading.locator('xpath=following::input[@type="checkbox"][1]').click({ force: true });
    }

    await this.page.waitForLoadState('domcontentloaded');
  }

  async applyPriceFilter(min, max) {
    const minPriceInput = this.page.locator('input[placeholder="Min"], input[placeholder*="Min" i]').first();
    const maxPriceInput = this.page.locator('input[placeholder="Max"], input[placeholder*="Max" i]').first();

    await minPriceInput.waitFor({ state: 'visible', timeout: 10000 });
    await minPriceInput.fill(String(min));
    await maxPriceInput.fill(String(max));
    await maxPriceInput.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getProductCount() {
    await this.waitForResults();
    return this.productCards.count();
  }

  async openFirstProduct() {
    await this.waitForResults();
    const firstProductLink = this.productCards.first().locator('a').first();
    await firstProductLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { SearchResultsPage };
