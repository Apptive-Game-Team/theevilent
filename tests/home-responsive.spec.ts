import { test, expect } from '@playwright/test';

for (const language of ['ko', 'en'] as const) {
  test(`home logo and play buttons fit phone and tablet widths: ${language}`, async ({ page }, info) => {
    await page.addInitScript(locale => localStorage.setItem('arcane-casters-language', locale), language);
    await page.route('**/api/auth/refresh', route => route.fulfill({ status: 401 }));
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const clipped: string[] = [];
    for (const width of [320, 390, 767, 768, 820, 900, 1024, 1100, 1101, 1200, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const failures = await page.locator('.home-hero-logo img, .home-hero-buttons :is(a, button)').evaluateAll(elements =>
        elements.filter(element => {
          const bounds = element.getBoundingClientRect();
          return bounds.left < -1 || bounds.right > innerWidth + 1
            || element.scrollWidth > element.clientWidth + 1;
        }).map(element => element.textContent?.trim() || 'logo'),
      );
      if (failures.length) clipped.push(`${width}px: ${failures.join(', ')}`);
      await expect(page.locator('.home-hero-buttons a')).toHaveCount(3);
      if (width === 820 || width === 1200) {
        await page.locator('.home-hero').screenshot({ path: info.outputPath(`home-hero-${width}.png`) });
      }
    }
    expect(clipped).toEqual([]);
  });

  test(`home trailer opens on demand and stops when closed: ${language}`, async ({ page }, info) => {
    await page.setViewportSize(language === 'ko' ? { width: 390, height: 844 } : { width: 1440, height: 900 });
    await page.addInitScript(locale => localStorage.setItem('arcane-casters-language', locale), language);
    await page.route('**/api/auth/refresh', route => route.fulfill({ status: 401 }));
    const requests: string[] = [];
    page.on('request', request => {
      if (request.url().endsWith('/gameplay/combos-ko.mp4')) requests.push(request.url());
    });
    await page.goto('/');
    const trigger = page.getByRole('button', { name: language === 'ko' ? /트레일러 보기/ : /Watch Trailer/ });
    const dialog = page.getByRole('dialog');
    const video = page.locator('.home-trailer video');
    await expect(trigger).toBeVisible();
    expect(requests).toHaveLength(0);
    await trigger.click();
    await expect(dialog).toBeVisible();
    await expect(video).toHaveAttribute('src', '/gameplay/combos-ko.mp4');
    await expect(video.locator('track[default]')).toHaveCount(language === 'en' ? 1 : 0);
    await expect.poll(() => requests.length).toBeGreaterThan(0);
    await expect(dialog).toBeInViewport({ ratio: 0.99 });
    await page.screenshot({ path: info.outputPath('trailer.png') });
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(video).not.toHaveAttribute('src');
    await expect(trigger).toBeFocused();
    await trigger.click();
    await dialog.getByRole('button').click();
    await expect(dialog).toBeHidden();
  });
}
