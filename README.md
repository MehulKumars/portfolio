# Mehul Kumar: personal site

The source of [mehulkumar.dev](https://mehulkumar.dev). One page, built with [Astro](https://astro.build): plain HTML and CSS, and four small scripts.

## Run it

```
npm install        # once
npm run dev        # work on it, with live reload, at http://localhost:4321
npm run build      # produce the finished site in dist/
npm run preview    # serve dist/ locally to check the real build
```

Needs Node 22.23.4 or newer.

## The idea

White page, black text (the other way round for visitors whose system is dark), one typeface in five sizes, no boxes. The projects bring the colour. Yellow appears only where the visitor's pointer is, and a logo gets its own colours only when it is pointed at. What answers a hand takes less than a fifth of a second, or a little more for a button's fill.

The order is the order a person hiring needs: what I do and how to reach me, where I have worked, how much I ship, what I use, then the work itself. Nothing is claimed without a place to see it: every tool shows the project it was used in, or says that the project isn't public.

## Change what it says

Everything is in `src/data/site.ts`: the intro, the stack, the projects, the games, experience, education and the contact links. Text written as `[words](https://address)` becomes a link. An empty contact link is not shown. Line breaks look after themselves: `src/lib/typeset.ts` keeps numbers with what they count and never leaves one short word on the last line.

- **A project:** add an entry to `projects`. It needs `src/assets/loops/<id>.mp4`, a silent loop of about ten seconds (1280 by 720), and a still, `<id>.jpg`. Write into `src/assets/loops/stills.json` at which second the still is taken and run `npm run stills`: the loop starts there, so the still begins to move instead of jumping. Pick a second at which the loop has a full frame (every other one, with a keyframe every 60 frames), or it takes longer to start. An `<id>.av1.mp4` beside it is used where the browser can play it. For a whole film with sound, put it in `public/films/<id>.mp4` and set `length`. The first three projects run across the page (their loops are 1920 wide, with an `<id>.small.mp4` of 1280 for the tools), the rest stand two to a row.
- **A small game:** the same, in `games`, with a loop 480 wide and 986 tall.
- **How a project is built:** `icons` are the logos beside its name, `built` the lines under it. Logo names are the ones on [simpleicons.org](https://simpleicons.org).
- **A tool:** add it to `stack` with one sentence on where it was used. `show` is the project from Work that appears beside it; without one its own logo is shown. Its colours, for a hover, are in `src/assets/logos/<icon>.svg`.
- **The big game:** `horror`, with its picture in `src/assets/my-sins.jpg`.
- **The photo:** replace `src/assets/portrait.jpg`. The icons in `public/` are made from it.
- **The sharing picture:** `public/og.png` is a screenshot of `scripts/og.html`.

Every loop shows the real thing. The games were recorded from the games themselves, playing their own levels.

## How it gets online

`.github/workflows/site.yml` builds the site and publishes it with GitHub Pages after every push to `main`, and every Monday so that the squares of the last year stay current. The numbers come from the public GitHub profile (`npm run activity`). If GitHub doesn't answer, the site keeps the numbers it has.

The domain's records are at Cloudflare: four `A` and four `AAAA` records for `@` that point at GitHub Pages, and a `CNAME` for `www`. Keep all of them on **DNS only**. With Cloudflare's proxy switched on, GitHub can't renew the certificate.

## Where things are

```
src/data/site.ts           the words
src/lib/typeset.ts         where a line may not break
src/pages/index.astro      the page
src/pages/404.astro        shown for an address that doesn't exist
src/layouts/Base.astro     the <head>: typeface, sharing tags, facts for search engines
src/components/Loop.astro  a silent loop
src/components/Year.astro  the last year on GitHub, a square a day
src/components/Tools.astro the tools, and where each was used
src/styles/global.css      the look
src/scripts/films.ts       plays the loops, opens the films
src/scripts/reading.ts     the bar that steps aside, the words next to the pointer
src/scripts/touch.ts       buttons, tools and the squares: whatever answers a hand
src/scripts/birds.ts       the flock at the end of the page that lands as my name
src/assets/logos/          the tools' logos in their own colours
src/assets/fonts/          the typeface, Mona Sans cut down to what the page uses
src/assets/loops/          the loops and their stills
public/                    files copied as they are: icons, the sharing picture, the films
designs/                   earlier design prototypes, not part of the site
```
