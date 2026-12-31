class SearchResultsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('[data-qa-locator="product-item"]');
  }

  async waitForResults() {
    await this.productCards.first().waitFor({ state: 'visible', timeout: 20000 });
  }

  async applyFirstAvailableBrandFilter() {
    const brandHeading = this.page.getByText('Brand', { exact: true }).first();
    await brandHeading.waitFor({ state: 'visible', timeout: 10000 });

    const checkbox = brandHeading.locator('xpath=following::input[@type="checkbox"][1]');
    const brandHref = await checkbox.evaluate(element => element.closest('a')?.href);
    if (!brandHref) {
      throw new Error('The first brand filter does not have a navigation link.');
    }
    const brandPath = new URL(brandHref, this.page.url()).pathname;
    await Promise.all([
      this.page.waitForURL(url => url.pathname === brandPath, { timeout: 20000 }),
      checkbox.check({ force: true }),
    ]);
    await this.page.waitForLoadState('domcontentloaded');
    return checkbox;
  }

  async applyPriceFilter(min, max) {
    const minPriceInput = this.page.locator('input[placeholder="Min"], input[placeholder*="Min" i]').first();
    const maxPriceInput = this.page.locator('input[placeholder="Max"], input[placeholder*="Max" i]').first();

    await minPriceInput.waitFor({ state: 'visible', timeout: 10000 });
    await minPriceInput.fill(String(min));
    await maxPriceInput.fill(String(max));
    await Promise.all([
      this.page.waitForURL(
        url => url.searchParams.get('price') === `${min}-${max}`,
        { timeout: 20000 }
      ),
      maxPriceInput.locator('xpath=following-sibling::button').click(),
    ]);
  }

  async getProductCount() {
    await this.waitForResults();
    return this.productCards.count();
  }

  async getProductPrices() {
    return this.productCards.evaluateAll(cards => cards.flatMap(card => {
      const match = card.innerText.match(/Rs\.?\s*([\d,]+)/);
      return match ? [Number(match[1].replace(/,/g, ''))] : [];
    }));
  }

  async openFirstProduct() {
    await this.waitForResults();
    const firstProductLink = this.productCards.first().locator('a').first();
    await firstProductLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { SearchResultsPage };
