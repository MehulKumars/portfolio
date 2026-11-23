// Small behaviours for the page. No libraries.
// Everything here is an enhancement: with scripting off, all content is still visible.

const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm) root.classList.add('motion');

// 1. Things further down the page arrive when they are scrolled to, once.
const seen = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      seen.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
);
document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));

// 2. The compact bar shows while the sheet covers the hero, and the footer wakes when it is uncovered.
const sheet = document.getElementById('sheet');
const bar = document.getElementById('bar');
const heroNav = document.querySelector<HTMLElement>('.hero .top');
const hello = document.querySelector<HTMLElement>('.hello');
let queued = false;

function place() {
  queued = false;
  if (!sheet || !bar || !heroNav || !hello) return;
  const box = sheet.getBoundingClientRect();
  // the bar waits until the sheet's rounded corners have passed the top edge
  const covered = box.top < -24;
  const ended = box.bottom < innerHeight * 0.6;
  const on = covered && !ended;
  bar.classList.toggle('on', on);
  bar.inert = !on;
  heroNav.inert = box.top < 48;
  hello.inert = box.bottom > innerHeight * 0.95;
  if (box.bottom < innerHeight * 0.72) hello.classList.add('in');
}
function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(place);
}
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
place();

// 3. About me: the same story at the length the visitor picks.
const dial = document.querySelector<HTMLElement>('.dial');
const bio = document.querySelector<HTMLElement>('.bio');
if (dial && bio) {
  const thumb = dial.querySelector<HTMLElement>('.thumb')!;
  const options = [...dial.querySelectorAll<HTMLButtonElement>('[role="radio"]')];
  const panes = [...bio.querySelectorAll<HTMLElement>('[data-len]')];

  const slide = () => {
    const current = options.find((o) => o.getAttribute('aria-checked') === 'true');
    if (!current) return;
    thumb.style.transform = `translateX(${current.offsetLeft}px)`;
    thumb.style.width = `${current.offsetWidth}px`;
  };

  const read = (length: string | undefined, focus = false) => {
    if (!length) return;
    const before = bio.offsetHeight;
    for (const option of options) {
      const picked = option.dataset.len === length;
      option.setAttribute('aria-checked', String(picked));
      option.tabIndex = picked ? 0 : -1;
      if (picked && focus) option.focus();
    }
    for (const pane of panes) pane.hidden = pane.dataset.len !== length;
    thumb.classList.add('live');
    slide();
    const after = bio.offsetHeight;
    if (calm || before === after) return;
    bio.classList.add('busy');
    bio.animate([{ height: `${before}px` }, { height: `${after}px` }], {
      duration: 500,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    }).onfinish = () => bio.classList.remove('busy');
  };

  options.forEach((option, index) => {
    option.addEventListener('click', () => read(option.dataset.len));
    option.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      read(options[(index + step + options.length) % options.length].dataset.len, true);
    });
  });

  slide();
  document.fonts.ready.then(slide);
  addEventListener('resize', () => {
    thumb.classList.remove('live');
    slide();
  });
}
