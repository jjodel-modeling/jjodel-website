import type { APIContext } from 'astro';

// Static list of the site's pages. Add a line here when a page is added.
const PAGES = [
  '/',
  '/whats-new/',
  '/activity/',
  '/research/',
  '/teaching/',
  '/team/',
  '/sponsor/',
  '/privacy/',
  '/terms/',
  '/app-privacy/',
];

export function GET(context: APIContext) {
  const site = (context.site ?? new URL('https://jjodel.io')).toString().replace(/\/$/, '');
  const urls = PAGES.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
