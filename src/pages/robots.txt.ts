// Builds /robots.txt: every crawler may read the site, and here is the sitemap.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/'); // the site's folder, always ending in a slash
  if (site) lines.push('', `Sitemap: ${new URL(`${base}sitemap.xml`, site).href}`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain' } });
};
