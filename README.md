# Mehul Kumar: personal site

A one-page personal site built with [Astro](https://astro.build), at [mehulkumar.dev](https://mehulkumar.dev). It ships as plain HTML, CSS and a small script: no framework runs in the browser, and the typefaces and icons are served from the site itself.

## Run it

```
npm install        # once
npm run dev        # work on it, with live reload, at http://localhost:4321
npm run build      # produce the finished site in dist/
npm run preview    # serve dist/ locally to check the real build
npm run sync       # refresh the GitHub activity chart (needs the GitHub CLI, signed in)
```

Needs Node 22.23.4 or newer.

## Change what it says

Everything the site says is in `src/data/site.ts`: the headline and intro, the About text, the Now list, experience, education, the stack, the projects and the contact links. Text written as `[words](https://address)` becomes a link.

- **Experience:** each entry has `org`, `role`, `period` and `detail`. `period` is free text, for example `Sep 2025 – Present`. `detail` is what opens when a visitor clicks the row.
- **Contact links:** fill in `links`. An empty one is not shown. Adding `email` also adds "Email me", a copy button and a search action; without one, the contact panel's main button goes to LinkedIn. `discord` is a username, shown with a copy button, because Discord has no public profile address by name.
- **A project with a film:** add an entry to `films`. It needs four files named after its `id`: a silent loop of about 12 seconds in `src/assets/loops/<id>.mp4` (1280 wide, no sound; an `.av1.mp4` beside it is used where the browser can play it), a still in `src/assets/loops/<id>.jpg`, and the whole film in `public/films/<id>.mp4`. `length` is what the button says.
- **The featured project's facts:** the four short facts on the skillaudit card are `featured.facts`. Keep them true to the tool's own README.
- **Your photo:** `src/assets/portrait.jpg` (or `.png`, `.webp`, `.avif`). Replace the file to change it. Without one, your initials show.
- **A new project:** put its screenshot in `src/assets/` and add an entry to `tools` or `games`. `loop` plays a silent loop instead of the still, and `before` adds a second picture and turns the card into a before-and-after slider. `fit` controls how the screenshot sits in its frame: `cover` fills it, `zoom` shows the top-left of a large screenshot, `phone` is for a tall phone screenshot.
- **The terminal on the skillaudit card:** it replays the lines in `demo`, as text. Change the lines there to show a different run.
- **The stack:** add a name to `stack`. If it needs an icon that is not wired up yet, import it from `simple-icons` in `src/components/icons.ts` and list it there.

## The activity chart

The chart and the squares beside the first screen read `src/data/github.json`: contributions per day, as my public GitHub profile shows them. The website's own build refreshes the numbers every day, and `npm run sync` does it by hand. The site does not contact GitHub when someone visits.

## The squares

The grid behind the page is a display. In the middle, behind the content, it stays almost dark so that nothing gets in the way of reading. In the empty space on both sides it draws something for the part of the page you're looking at: bars that sort themselves for Platform Zero, a search through a wall of screenshots for Screenshelf, a scan for skillaudit, a sushi belt for the games. At the top and beside About it's my GitHub year, a week per row.

- Each drawing is a scene in `src/scripts/scenes.ts`: a small function that says how bright one square is at one moment. Give a project a `scene` in `src/data/site.ts` to pick one.
- `src/scripts/field.ts` draws the grid, changes scenes as you scroll, and adds the light under the pointer and the ring from a click.
- The button in the bar stops everything that moves by itself, films included. Visitors who prefer less motion get still pictures from the start.

## Change how it looks

Colours, the typefaces and the easing curve are the variables at the top of `src/styles/global.css`. Each colour is written once as `light-dark(light value, dark value)`. Visitors get the theme their system asks for, and the button in the bar switches it and remembers the choice.

- **Palette:** indigo for the page and the text, marigold for anything live or clickable. `--accent` is marigold used as ink (text, outlines), `--gold` is marigold used as paint (fills, the main button).
- **Typefaces:** headings are set in Fraunces (`--display`), everything else in Mona Sans (`--font`). To go back to one typeface, set `--display` to `var(--font)`.
- **The two page colours** are also written once in `src/layouts/Base.astro` (`paper`), for the browser's own bars on phones. Change them there if you change `--bg`.

## The sharing picture

`public/og.png` is the picture shown when the site's link is shared. Its source is `scripts/og.html`: edit the words there, open it in a browser window sized 1200 by 630, and save a screenshot over `public/og.png`.

## How it gets online

`.github/workflows/site.yml` builds the site and publishes it with GitHub Pages after every push to `main`. It also runs once a day, which refreshes the activity chart with the numbers my public GitHub profile shows. If GitHub doesn't answer, the numbers saved in `src/data/github.json` are used.

The address is set in the repository's settings, under Pages. The domain's records are at Namecheap: four `A` records and four `AAAA` records for `@` that point at GitHub Pages, and a `CNAME` for `www`. `site` in `astro.config.mjs` must be the same address. It feeds the canonical link, the sharing tags, `/sitemap.xml` and `/robots.txt`.

## What search engines read

The title, the description and the facts about me (as [schema.org](https://schema.org) data) are made in `src/layouts/Base.astro` from the same `src/data/site.ts` the page uses, so they can't say something different from the page.

## Where things are

```
src/data/site.ts          the words
src/data/github.json      the activity chart's numbers (written by npm run sync)
src/pages/index.astro     the page
src/pages/404.astro       shown for an address that doesn't exist
src/components/Card.astro a project in the grid
src/components/Loop.astro a silent loop
src/pages/icons.svg.ts    builds /icons.svg, the technology icons
src/pages/sitemap.xml.ts  builds /sitemap.xml
src/pages/robots.txt.ts   builds /robots.txt
src/components/           icons (the list, the drawing, the in-page sprite) and the terminal replay
src/layouts/Base.astro    the <head>: fonts, theme, meta tags
src/styles/global.css     all styling and motion
src/scripts/site.ts       the behaviours: theme, clock, tabs, search, chart tooltip, card tilt, copy
src/scripts/field.ts      the display of squares behind the page
src/scripts/scenes.ts     what the squares draw
src/scripts/films.ts      the loops, the stack of cards, the film player, the before-and-after slider
src/scripts/cells.ts      the small field of squares in the contact panel
src/assets/               images, optimised at build time
public/                   files copied as they are (favicon, the sharing picture, the whole films)
scripts/sync-github.mjs   the activity chart refresh
scripts/og.html           the source of the sharing picture
designs/                  earlier design prototypes, not part of the site
```
