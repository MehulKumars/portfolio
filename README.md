# Mehul Kumar: personal site

The source of [mehulkumar.dev](https://mehulkumar.dev). One page, built with [Astro](https://astro.build): plain HTML and CSS, and two small scripts.

## Run it

```
npm install        # once
npm run dev        # work on it, with live reload, at http://localhost:4321
npm run build      # produce the finished site in dist/
npm run preview    # serve dist/ locally to check the real build
```

Needs Node 22.23.4 or newer.

## The idea

White page, black text (the other way round for visitors whose system is dark), one typeface in five sizes, no boxes. The projects bring the colour. If something new needs a card, an icon or a badge to make sense, the words probably need work first.

## Change what it says

Everything is in `src/data/site.ts`: the intro, the stack, the projects, the games, experience, education and the contact links. Text written as `[words](https://address)` becomes a link. An empty contact link is not shown.

- **A project:** add an entry to `projects`. It needs `src/assets/loops/<id>.mp4`, a silent loop of about ten seconds (1280 by 720), and a still, `<id>.jpg`. An `<id>.av1.mp4` beside it is used where the browser can play it. For a whole film with sound, put it in `public/films/<id>.mp4` and set `length`. The first project runs across the page (its loop is 1920 wide), the rest stand two to a row.
- **A small game:** the same, in `games`, with a loop 480 wide and 986 tall.
- **The big game:** `horror`, with its picture in `src/assets/my-sins.jpg`.
- **The photo:** replace `src/assets/portrait.jpg`. The icons in `public/` are made from it.
- **The sharing picture:** `public/og.png` is a screenshot of `scripts/og.html`.

Every loop shows the real thing. The games were recorded from the games themselves, playing their own levels.

## How it gets online

`.github/workflows/site.yml` builds the site and publishes it with GitHub Pages after every push to `main`.

The domain's records are at Cloudflare: four `A` and four `AAAA` records for `@` that point at GitHub Pages, and a `CNAME` for `www`. Keep all of them on **DNS only**. With Cloudflare's proxy switched on, GitHub can't renew the certificate.

## Where things are

```
src/data/site.ts           the words
src/pages/index.astro      the page
src/pages/404.astro        shown for an address that doesn't exist
src/layouts/Base.astro     the <head>: typeface, sharing tags, facts for search engines
src/components/Loop.astro  a silent loop
src/styles/global.css      the look
src/scripts/films.ts       plays the loops, opens the films
src/scripts/reading.ts     the bar that steps aside, the words next to the pointer
src/assets/fonts/          the typeface, Mona Sans cut down to what the page uses
src/assets/loops/          the loops and their stills
public/                    files copied as they are: icons, the sharing picture, the films
designs/                   earlier design prototypes, not part of the site
```
