import type { ImageMetadata } from 'astro';

// Every image in src/assets is available by file name.
export const images = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{png,jpg,jpeg,webp,avif}', { eager: true });
export const image = (file: string) => {
  const hit = images[`../assets/${file}`];
  if (!hit) throw new Error(`Missing image: src/assets/${file}`);
  return hit.default;
};

// Never ask for an image wider than the original.
export const widths = (meta: ImageMetadata, wanted: number[]) => {
  const fits = wanted.filter((w) => w <= meta.width);
  return fits.length === wanted.length ? fits : [...fits, meta.width];
};
