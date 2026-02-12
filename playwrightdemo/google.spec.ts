import { test, expect } from '@playwright/test';

test('Search World Cup cricket on DuckDuckGo and fetch first 5 links', async ({ page }) => {

    await page.goto('https://duckduckgo.com');


    await page.fill('input[name="q"]', 'World Cup cricket');


    await page.keyboard.press('Enter');


    await page.waitForSelector('a[data-testid="result-title-a"]');

  
    const links = await page.$$eval(
        'a[data-testid="result-title-a"]',
        elements => elements.slice(0, 5).map(el => (el as HTMLAnchorElement).href)
    );

    console.log('Top 5 DuckDuckGo result links:');
    console.log(links);

    
    expect(links.length).toBeGreaterThan(0);
});
