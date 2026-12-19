import { expect, test } from '@playwright/test';

test('검색 허용 규칙과 사이트맵이 공개 본문을 가리킨다', async ({ request }) => {
  const origin = 'https://theevilent.com';
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('User-agent: *\nAllow: /');
  expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`);
  const xml = await (await request.get('/sitemap.xml')).text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  const book = await (await request.get('/arcane-casters/magic')).text();
  const links = [...book.matchAll(/href="(\/arcane-casters\/magic\/[^"]+)"/g)];
  expect(links.length).toBeGreaterThan(0);
  const paths = [
    '/', '/team', '/terms', '/privacy', '/arcane-casters/news', '/arcane-casters/magic',
    ...new Set(links.map(match => match[1])),
  ];
  expect(urls.sort()).toEqual(paths.map(path => origin + path).sort());
  for (const path of paths) {
    const html = await (await request.get(path)).text();
    expect(html).toContain(`rel="canonical" href="${origin}${path}"`);
    expect(html).toContain('<main id="main-content"');
    expect(html).not.toContain('noindex');
  }
  for (const path of ['/arcane-casters/comic/ko', '/arcane-casters/comic/1/en']) {
    expect(await (await request.get(path)).text()).toContain('noindex, noimageindex');
  }
});

test.describe('JavaScript 없이 읽는 도감', () => {
  test.use({ javaScriptEnabled: false });
  test('마법 링크를 따라가면 해당 마법의 설명이 보인다', async ({ page }) => {
    await page.goto('/arcane-casters/magic');
    await page.locator('main a[href="/arcane-casters/magic/healing_totem"]').first().click();
    await expect(page).toHaveTitle(/회복 토템/);
    await expect(page.locator('.magic-detail-description')).toContainText('일정 간격으로 회복');
  });
});

test('정적 본문을 연결하고 도감 이동과 뒤로 가기에 맞춰 대표 주소를 갱신한다', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const canonical = page.locator('link[rel="canonical"]');
  const book = 'https://theevilent.com/arcane-casters/magic';
  await page.goto('/arcane-casters/magic/cannon');
  await expect(canonical).toHaveAttribute('href', book + '/cannon');
  await page.locator('main a[href="/arcane-casters/magic/healing_totem"]').first().click();
  await expect(canonical).toHaveAttribute('href', book + '/healing_totem');
  await expect(page).toHaveTitle(/회복 토템/);
  await page.goBack();
  await expect(canonical).toHaveAttribute('href', book + '/cannon');
  await expect(page).toHaveTitle(/대포/);
  expect(errors).toEqual([]);
});
