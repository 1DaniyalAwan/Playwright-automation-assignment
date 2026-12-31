class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('#q, input[name="q"], input[placeholder*="Search" i]').first();
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async searchFor(keyword) {
    await this.searchInput.waitFor({ state: 'visible', timeout: 20000 });
    await this.searchInput.fill(keyword);
    await this.searchInput.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { HomePage };
