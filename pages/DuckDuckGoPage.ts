import { Page, Locator } from '@playwright/test';

export class DuckDuckGoPage {
    readonly page: Page;
    readonly searchBox: Locator;
    readonly resultLinks: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.getByRole('textbox');
        this.resultLinks = page.locator('a[data-testid="result-title-a"]');
    }

    async navigate() {
        await this.page.goto('https://duckduckgo.com');
    }

    async search(text: string) {
        await this.searchBox.fill(text);
        await this.page.keyboard.press('Enter');
    }

    async getTopLinks(count: number) {
        await this.resultLinks.first().waitFor();

        return await this.resultLinks.evaluateAll((elements, count) =>
            elements.slice(0, count).map(el => (el as HTMLAnchorElement).href),
            count
        );
    }
}
