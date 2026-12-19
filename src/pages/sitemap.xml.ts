import type { APIRoute } from 'astro';
import { pages } from '../lib/site.ts';

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((page) => `  <url><loc>${new URL(page.path, site).href}</loc></url>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
