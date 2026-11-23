# Mehul Kumar: personal site

A one-page personal site built with [Astro](https://astro.build). It ships as plain HTML, CSS and a few lines of script: no framework runs in the browser and both typefaces are served from the site itself.

## Run it

```
npm install        # once
npm run dev        # work on it, with live reload, at http://localhost:4321
npm run build      # produce the finished site in dist/
npm run preview    # serve dist/ locally to check the real build
```

Needs Node 22.23.4 or newer.

## Change what it says

Everything the site says is in `src/data/site.ts`: your name and role, the bio at each length, the "What I work on" list, the projects, the "Now" list and the contact links.

- **Contact links:** fill in `links`. A link with an empty `href` is not shown.
- **The long bio:** add paragraphs to `bio.more` and a third option, "The long version", appears in the About section.
- **Your photo:** put a file named `portrait.jpg` (or `.png`, `.webp`, `.avif`) in `src/assets/`. It replaces the "MK" monogram in the hero. A portrait shape (4:5) fits best.
- **A new project:** put its screenshot in `src/assets/` and add an entry to `projects`. Use `shape: 'window'` for a normal screenshot and `shape: 'strip'` for a very wide, short one. Add `href` to make the project name a link.

## Change how it looks

Colours, typefaces and spacing are the variables at the top of `src/styles/global.css`. The dark-mode colours are in the block right below them and follow the visitor's system setting.

## Before publishing

1. Add your email and LinkedIn in `src/data/site.ts`, and check the GitHub address there.
2. Set `site` in `astro.config.mjs` to your real address. That switches on the canonical link and the `og:url` tag.

## Deploy

`npm run build` writes a fully static site to `dist/`. Any static host works. On hosts that build from a repository (Cloudflare Pages, Netlify, Vercel, GitHub Pages), use build command `npm run build` and output folder `dist`.

## Where things are

```
src/data/site.ts       the words
src/pages/index.astro  the page
src/layouts/Base.astro the <head>: fonts, meta tags
src/styles/global.css  all styling and motion
src/scripts/site.ts    the small behaviours (reveals, the bar, the About control)
src/assets/            images, optimised at build time
public/                files copied as they are (favicon, robots.txt)
designs/               earlier design prototypes, not part of the site
```
