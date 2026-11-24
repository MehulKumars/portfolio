// Builds /icons.svg: the technology marks, in one file the browser fetches once and keeps.
import type { APIRoute } from 'astro';
import { brand, slug, inlineBrands } from '../components/icons';

export const GET: APIRoute = () => {
  const symbols = Object.entries(brand)
    .filter(([name]) => !inlineBrands.includes(name))
    .map(([name, mark]) => `<symbol id="${slug(name)}" viewBox="0 0 24 24"><path d="${mark.path}"/></symbol>`)
    .join('');
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
};
