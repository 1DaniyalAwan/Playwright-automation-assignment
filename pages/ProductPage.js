class ProductPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.productTitle = page.locator('h1').first();
    this.freeShippingBadge = page.getByText(/free shipping|free delivery/i).first();
  }

  async verifyPageLoaded() {
    await this.productTitle.waitFor({ state: 'visible', timeout: 20000 });
  }

  async isFreeShippingVisible() {
    try {
      await this.freeShippingBadge.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = { ProductPage };
