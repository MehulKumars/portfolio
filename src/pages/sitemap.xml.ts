// Builds /sitemap.xml, which tells search engines what pages exist. This site has one.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Set `site` in astro.config.mjs: the sitemap needs the real address.');
  const page = new URL(import.meta.env.BASE_URL, site).href;
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${page}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url></urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
