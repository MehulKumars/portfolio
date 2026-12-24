// Small behaviours for the page. No libraries.
// Everything here is an enhancement: with scripting off, all content is still visible.

import { cells } from './cells';
import { field } from './field';
import { films } from './films';

const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm) root.classList.add('motion');

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;

// 1. Theme. The choice is remembered on this device; the switch opens outwards from the button.
const themeButton = $('theme');
const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

function label() {
  const dark = root.dataset.theme === 'dark';
  themeButton?.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  // the two page colours are written on the tag itself, in src/layouts/Base.astro
  if (themeMeta) themeMeta.content = themeMeta.dataset[dark ? 'dark' : 'light'] ?? themeMeta.content;
}
function flip() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // private windows can refuse storage; the theme still switches for this visit
  }
  label();
}
function switchTheme() {
  const start = (document as Document & { startViewTransition?: (run: () => void) => { ready: Promise<void> } })
    .startViewTransition;
  if (!start || calm || !themeButton) return flip();
  const box = themeButton.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  start
    .call(document, flip)
    .ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        { duration: 620, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => {});
}
themeButton?.addEventListener('click', switchTheme);
label();

// 2. The clock: the time where I am, and how far that is from the visitor.
const clock = $('clock');
if (clock) {
  const zone = clock.dataset.zone ?? 'UTC';
  const short = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone });
  const full = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: zone });
  const date = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: zone });
  const fullEl = $('clock-full');
  const dateEl = $('clock-date');

  // minutes ahead of UTC over there, read from the browser's own time zone data
  let ahead = 0;
  let zoneName = zone;
  try {
    const part = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'shortOffset' })
      .formatToParts(new Date())
      .find((p) => p.type === 'timeZoneName')?.value;
    const m = part?.match(/GMT(?:([+-])(\d{1,2})(?::(\d{2}))?)?/);
    if (m) {
      ahead = (m[1] === '-' ? -1 : 1) * (Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0));
      zoneName = (part ?? '').replace('GMT', 'UTC');
    }
  } catch {
    // older browsers: leave the zone name as it is
  }
  const zoneEl = $('clock-zone');
  if (zoneEl) zoneEl.textContent = zoneName;

  const gapEl = $('clock-gap');
  if (gapEl) {
    const gap = ahead + new Date().getTimezoneOffset();
    const hours = Math.floor(Math.abs(gap) / 60);
    const minutes = Math.abs(gap) % 60;
    const span =
      minutes === 0
        ? `${hours} hour${hours === 1 ? '' : 's'}`
        : minutes === 30 && hours > 0
          ? `${hours}½ hours`
          : hours === 0
            ? `${minutes} minutes`
            : `${hours} h ${minutes} min`;
    gapEl.textContent = gap === 0 ? 'Same time' : `${span} ${gap > 0 ? 'ahead' : 'behind'}`;
  }

  const tick = () => {
    const now = new Date();
    const text = short.format(now);
    if (clock.textContent !== text) {
      clock.textContent = text;
      clock.setAttribute('datetime', now.toISOString());
      if (dateEl) dateEl.textContent = date.format(now);
    }
    if (fullEl) fullEl.textContent = full.format(now);
  };
  tick();
  setInterval(tick, 1000);
}

// The clock's card opens on hover; a click or tap pins it.
const mod = document.querySelector<HTMLElement>('.mod');
const modButton = $('clock-button');
const shut = () => {
  mod?.classList.remove('open');
  modButton?.setAttribute('aria-expanded', 'false');
};
modButton?.addEventListener('click', () => {
  const open = mod!.classList.toggle('open');
  modButton.setAttribute('aria-expanded', String(open));
});
addEventListener('click', (event) => {
  if (mod && !mod.contains(event.target as Node)) shut();
});

// 3. The section tabs: a pill sits behind the section being read and follows the pointer.
const tabs = document.querySelector<HTMLElement>('.tabs');
const pill = tabs?.querySelector<HTMLElement>('.pill');
const tabLinks = tabs ? [...tabs.querySelectorAll<HTMLAnchorElement>('a')] : [];
const sections = [...document.querySelectorAll<HTMLElement>('[data-spy]')];
let current: HTMLAnchorElement | null = null;

function movePill(to: HTMLAnchorElement | null) {
  if (!pill) return;
  pill.style.opacity = to ? '1' : '0';
  if (!to) return;
  pill.style.width = `${to.offsetWidth}px`;
  pill.style.transform = `translateX(${to.offsetLeft}px)`;
}
function spy() {
  const line = innerHeight * 0.4;
  let reading = sections[0];
  for (const section of sections) if (section.getBoundingClientRect().top <= line) reading = section;
  if (innerHeight + scrollY >= root.scrollHeight - 4) reading = sections[sections.length - 1];
  const next = tabLinks.find((a) => a.hash === `#${reading?.id}`) ?? null;
  if (next === current) return;
  current = next;
  for (const a of tabLinks) a === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  movePill(current);
}
tabs?.addEventListener('pointerover', (event) => {
  const link = (event.target as Element).closest('a');
  if (link) movePill(link as HTMLAnchorElement);
});
tabs?.addEventListener('pointerleave', () => movePill(current));

let queued = false;
const onScroll = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    spy();
  });
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', () => {
  spy();
  movePill(current);
});
spy();
document.fonts.ready.then(() => movePill(current));

// 4. Things further down the page settle in once, when they are reached,
//    and the rule beside each section heading draws itself.
const seen = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      seen.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);
document.querySelectorAll('[data-reveal], [data-draw]').forEach((el) => seen.observe(el));

// 5. With a mouse, a soft light follows the pointer over panels and cards,
//    and the smaller project cards lean a little towards it while their picture shifts the other way.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const LEAN = 5; // degrees from one edge of a card to the other
  let lit: HTMLElement | null = null;
  let px = 0;
  let py = 0;
  let waiting = false;
  const level = (el: HTMLElement | null) => {
    for (const name of ['--rx', '--ry', '--sx', '--sy']) el?.style.removeProperty(name);
  };
  addEventListener(
    'pointermove',
    (event) => {
      const next = (event.target as Element).closest?.<HTMLElement>('.glow') ?? null;
      if (next !== lit) level(lit);
      lit = next;
      if (!lit) return;
      px = event.clientX;
      py = event.clientY;
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(() => {
        waiting = false;
        if (!lit) return;
        const box = lit.getBoundingClientRect();
        lit.style.setProperty('--mx', `${px - box.left}px`);
        lit.style.setProperty('--my', `${py - box.top}px`);
        if (calm || !('tilt' in lit.dataset)) return;
        const across = (px - box.left) / box.width - 0.5; // from -0.5 at the left edge to 0.5 at the right
        const down = (py - box.top) / box.height - 0.5;
        lit.style.setProperty('--ry', `${(across * LEAN).toFixed(2)}deg`);
        lit.style.setProperty('--rx', `${(-down * LEAN).toFixed(2)}deg`);
        lit.style.setProperty('--sx', across.toFixed(3));
        lit.style.setProperty('--sy', down.toFixed(3));
      });
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => {
    level(lit);
    lit = null;
  });
}

// The squares behind the page and in the contact panel, and the films.
const canvas = document.querySelector<HTMLCanvasElement>('#field');
const display = canvas ? field(canvas, calm) : { pause() {} };
cells(calm);
const reel = films(calm);

// One button stops everything that moves by itself. The choice is remembered on this device.
const motionButton = $('motion');
let paused = false;
function setMotion(off: boolean) {
  paused = off;
  root.classList.toggle('still', off);
  motionButton?.setAttribute('aria-pressed', String(off));
  display.pause(off);
  reel.pause(off);
}
function switchMotion() {
  setMotion(!paused);
  try {
    localStorage.setItem('motion', paused ? 'off' : 'on');
  } catch {
    // the choice still holds for this visit
  }
}
if (calm) motionButton?.remove(); // nothing moves by itself, so there is nothing to stop
else {
  motionButton?.addEventListener('click', switchMotion);
  try {
    if (localStorage.getItem('motion') === 'off') setMotion(true);
  } catch {
    // no stored choice to read
  }
}

// The contribution total counts up while the chart fills in.
const counter = document.querySelector<HTMLElement>('[data-count]');
if (counter && !calm) {
  const total = Number(counter.dataset.count);
  const from = performance.now() + 650;
  counter.textContent = '0';
  const count = (now: number) => {
    const t = Math.min(Math.max((now - from) / 1200, 0), 1);
    counter.textContent = String(Math.round(total * (1 - (1 - t) ** 3)));
    if (t < 1) requestAnimationFrame(count);
  };
  requestAnimationFrame(count);
}

// The skillaudit terminal plays when it comes into view, and again on request.
const term = document.querySelector<HTMLElement>('[data-term]');
if (term && !calm) {
  const play = () => {
    term.classList.remove('run');
    void term.offsetWidth; // let the browser notice, so the animations start over
    term.classList.add('run');
  };
  new IntersectionObserver(
    (entries, watcher) => {
      if (!entries[0].isIntersecting) return;
      play();
      watcher.disconnect();
    },
    { threshold: 0.4 },
  ).observe(term);
  term.querySelector('.again')?.addEventListener('click', play);
} else {
  term?.querySelector('.again')?.remove(); // nothing to replay when motion is off
}

// 6. The activity chart: each square says what it stands for.
const heat = document.querySelector<HTMLElement>('.heat');
const tip = $('tip');
if (heat && tip) {
  const cells = [...heat.querySelectorAll<HTMLElement>('i')];
  const from = Date.parse(`${heat.dataset.from}T00:00:00Z`);
  const dayName = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  heat.addEventListener('pointerover', (event) => {
    const cell = (event.target as HTMLElement).closest<HTMLElement>('i');
    if (!cell) return;
    const count = Number(cell.dataset.c ?? 0);
    const day = dayName.format(new Date(from + cells.indexOf(cell) * 864e5));
    tip.textContent = `${count || 'No'} contribution${count === 1 ? '' : 's'} on ${day}`;
    const box = cell.getBoundingClientRect();
    const half = tip.offsetWidth / 2 + 8;
    const x = Math.min(Math.max(box.left + box.width / 2, half), innerWidth - half);
    tip.style.transform = `translate(${x}px, ${box.top}px)`;
    tip.classList.add('on');
  });
  heat.addEventListener('pointerleave', () => tip.classList.remove('on'));
  addEventListener('scroll', () => tip.classList.remove('on'), { passive: true });
}

// 7. Copying an address or a username. A short message at the bottom of the screen confirms it,
//    and the button that was pressed shows a tick for a moment.
const toast = $('toast');
let toastTimer = 0;
function say(words: string) {
  if (!toast) return;
  toast.textContent = words;
  toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('on'), 1800);
}
async function copy(text: string, said = 'Copied', button?: HTMLElement | null) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    return say('Could not copy. Select the text and copy it by hand.');
  }
  say(said);
  if (!button) return;
  button.classList.add('copied');
  setTimeout(() => button.classList.remove('copied'), 1800);
}
document.querySelectorAll<HTMLElement>('[data-copy]').forEach((button) => {
  button.addEventListener('click', () => copy(button.dataset.copy ?? '', button.dataset.said, button));
});

// 8. Search: Ctrl K (or the button) opens a list of sections, links and actions.
const palette = $<HTMLDialogElement>('palette');
const query = $<HTMLInputElement>('query');
const none = $('none');
const findKey = $('find-key');
if (findKey && /Mac|iPhone|iPad/.test(navigator.platform)) findKey.textContent = '⌘K';

if (palette && query) {
  if (calm) $('do-motion')?.remove();
  const options = [...palette.querySelectorAll<HTMLElement>('[role="option"]')];
  let picked = 0;
  const shown = () => options.filter((option) => !option.hidden);

  const pick = (index: number) => {
    const list = shown();
    picked = list.length ? (index + list.length) % list.length : 0;
    for (const option of options) option.setAttribute('aria-selected', 'false');
    const target = list[picked];
    if (target) {
      target.setAttribute('aria-selected', 'true');
      query.setAttribute('aria-activedescendant', target.id);
      target.scrollIntoView({ block: 'nearest' });
    } else {
      query.removeAttribute('aria-activedescendant');
    }
    if (none) none.hidden = list.length > 0;
  };
  const filter = () => {
    const words = query.value.trim().toLowerCase();
    for (const option of options) option.hidden = !!words && !option.textContent!.toLowerCase().includes(words);
    pick(0);
  };
  const run = (option?: HTMLElement) => {
    if (!option) return;
    palette.close();
    const { go, open, value } = option.dataset;
    if (go) location.hash = go;
    else if (open) window.open(open, '_blank', 'noopener');
    else if (option.dataset.do === 'theme') switchTheme();
    else if (option.dataset.do === 'motion') switchMotion();
    else if (option.dataset.do === 'copy' && value) copy(value, option.dataset.said);
  };
  const show = () => {
    shut();
    query.value = '';
    filter();
    palette.showModal();
    query.focus();
  };

  $('find')?.addEventListener('click', show);
  addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      palette.open ? palette.close() : show();
    } else if (event.key === '/' && !palette.open && !/^(INPUT|TEXTAREA|SELECT)$/.test((event.target as Element).tagName)) {
      event.preventDefault();
      show();
    } else if (event.key === 'Escape') {
      shut();
    }
  });
  query.addEventListener('input', filter);
  query.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') pick(picked + 1);
    else if (event.key === 'ArrowUp') pick(picked - 1);
    else if (event.key === 'Enter') run(shown()[picked]);
    else return;
    event.preventDefault();
  });
  palette.addEventListener('pointermove', (event) => {
    const option = (event.target as Element).closest<HTMLElement>('[role="option"]');
    if (option && option.getAttribute('aria-selected') !== 'true') pick(shown().indexOf(option));
  });
  palette.addEventListener('click', (event) => {
    if (event.target === palette) return palette.close(); // a click on the dimmed backdrop
    run((event.target as Element).closest<HTMLElement>('[role="option"]') ?? undefined);
  });
}
