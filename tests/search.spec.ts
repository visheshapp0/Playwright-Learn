import { test, expect } from '@playwright/test';
import { DuckDuckGoPage } from '../pages/DuckDuckGoPage';



test('DuckDuckGo search', async ({ page }) => {
    await page.goto('https://duckduckgo.com');


    const searchBox = page.locator('input[name="q"]');


    await searchBox.waitFor({ state: 'visible' });

    await searchBox.fill('World Cup cricket');

    await page.keyboard.press('Enter');


    await page.waitForSelector('a[data-testid="result-title-a"]');

    const links = await page.$$eval(
        'a[data-testid="result-title-a"]',
        elements => elements.slice(0, 5).map(el => (el as HTMLAnchorElement).href)
    );

    console.log(links);

    expect(links.length).toBeGreaterThan(0);
});
