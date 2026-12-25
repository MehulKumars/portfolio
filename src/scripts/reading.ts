// Two small helps while reading: the bar at the top, and the words next to the pointer.

// The bar steps aside on the way down and returns on the way up. It also marks the section being read.
const bar = document.querySelector<HTMLElement>('.top');
const links = [...document.querySelectorAll<HTMLAnchorElement>('.top nav a[href^="#"]')];
const sections = links.map((link) => document.querySelector<HTMLElement>(link.hash));
let last = scrollY;
let queued = false;
const read = () => {
  queued = false;
  const now = scrollY;
  if (Math.abs(now - last) > 6) {
    bar?.classList.toggle('away', now > last && now > 240);
    last = now;
  }
  const line = innerHeight * 0.45;
  const at = sections.findLastIndex((section) => section && section.getBoundingClientRect().top < line);
  links.forEach((link, i) => (i === at ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')));
};
addEventListener('scroll', () => queued || ((queued = true), requestAnimationFrame(read)), { passive: true });
read();

// With a mouse, a picture says what a click on it does. The words trail the pointer a little.
const hint = document.querySelector<HTMLElement>('#hint');
if (hint && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0, y = 0; // where the pointer is
  let hx = 0, hy = 0; // where the words are
  let over: HTMLElement | null = null;
  let moving = false;
  let wide = 0; // how wide the words are
  const follow = () => {
    const pull = calm ? 1 : 0.34;
    hx += (x - hx) * pull;
    hy += (y - hy) * pull;
    const left = Math.min(hx + 16, innerWidth - wide - 12);
    hint.style.transform = `translate(${left.toFixed(1)}px, ${(hy + 18).toFixed(1)}px)`;
    moving = Math.abs(x - hx) + Math.abs(y - hy) > 0.3;
    if (moving) requestAnimationFrame(follow);
  };
  const look = (target: Element | null) => {
    const next = target?.closest<HTMLElement>('[data-hint]') ?? null;
    if (next === over) return;
    if (next && !over) (hx = x), (hy = y); // appear where the pointer is, not where it last left
    over = next;
    if (next) {
      hint.textContent = next.dataset.hint ?? '';
      wide = hint.offsetWidth;
    }
    hint.classList.toggle('on', !!next);
  };
  addEventListener('pointermove', (event) => {
    x = event.clientX;
    y = event.clientY;
    look(event.target as Element);
    if (over && !moving) (moving = true), requestAnimationFrame(follow);
  }, { passive: true });
  // scrolling moves the page under a pointer that stands still
  addEventListener('scroll', () => look(document.elementFromPoint(x, y)), { passive: true });
  document.documentElement.addEventListener('pointerleave', () => look(null));
  addEventListener('click', () => look(null));
}
