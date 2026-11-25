// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // The site's real address. It is used for the canonical link, the sharing tags and the sitemap.
  site: 'https://mehulkumar.dev',
  // The stylesheet is small, so it is written into the page itself: one request fewer before the first paint.
  build: { inlineStylesheets: 'always' },
});
