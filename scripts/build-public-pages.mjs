import { build } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

await build({
  build: { ssr: 'src/prerender.tsx', outDir: 'dist-ssr', copyPublicDir: false },
});
const { pages, render, origin } = await import('../dist-ssr/prerender.js');
const template = await readFile('dist/index.html', 'utf8');
// 계정, 랭킹, 이전 주소에는 홈 본문과 canonical을 보내지 않는다.
await writeFile('dist/spa.html', template);

const urls = [];
for (const page of pages) {
  const { head, body } = render(page);
  const html = template
    .replace(/<title>.*?<\/title>\s*<meta\s+name="description"[^>]*>/s, () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${page.path}">${body}</div>`);
  if (!html.includes(head) || !html.includes(body)) throw new Error(`Missing markup for ${page.path}`);
  const file = `dist${page.path === '/' ? '/index' : page.path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  urls.push(`  <url><loc>${origin}${page.path}</loc></url>`);
}

await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`);
await writeFile('dist/robots.txt', `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`);
console.log(`Generated ${urls.length} pages and sitemap.xml`);
