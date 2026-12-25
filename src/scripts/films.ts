// The videos. Silent loops play while they are on screen. A click on a project that has a film opens it with sound.

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const loops = [...document.querySelectorAll<HTMLVideoElement>('video[data-loop]')];
const theatre = document.querySelector<HTMLDialogElement>('#theatre');
const player = theatre?.querySelector('video');
const looking = new Set<HTMLVideoElement>();
let paused = calm;

const settle = (video: HTMLVideoElement) => {
  if (!paused && looking.has(video) && !theatre?.open) video.play().catch(() => {});
  else video.pause();
};

// the still, then the loop itself, are fetched when a video comes near
const near = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      const video = target as HTMLVideoElement;
      if (video.dataset.poster) video.poster = video.dataset.poster;
      if (!paused) video.preload = 'auto';
      near.unobserve(video);
    }
  },
  { rootMargin: '60% 0px' },
);
const seen = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      const video = target as HTMLVideoElement;
      isIntersecting ? looking.add(video) : looking.delete(video);
      settle(video);
    }
  },
  { threshold: 0.25 },
);
for (const video of loops) {
  near.observe(video);
  seen.observe(video);
}

// One button stops them all. The choice is remembered on this device.
const button = document.querySelector<HTMLButtonElement>('#motion');
const setPaused = (on: boolean) => {
  paused = on;
  if (button) button.textContent = on ? 'Play videos' : 'Pause videos';
  document.documentElement.dataset.videos = on ? 'off' : 'on';
  document.dispatchEvent(new Event('videos')); // the tools have a clip of their own
  loops.forEach(settle);
};
if (button) {
  button.hidden = false;
  button.addEventListener('click', () => {
    setPaused(!paused);
    try {
      localStorage.setItem('videos', paused ? 'off' : 'on');
    } catch {
      // the choice still holds for this visit
    }
  });
}
try {
  if (localStorage.getItem('videos') === 'off') paused = true;
} catch {
  // no stored choice to read
}
setPaused(paused);

// The film grows out of the picture that was clicked, and shrinks back into it.
const name = document.querySelector<HTMLElement>('#film-name');
let screen: HTMLElement | null = null;
type Doc = Document & { startViewTransition?: (run: () => void) => { finished: Promise<void> } };
const morph = (from: HTMLElement | null, to: HTMLElement | null, run: () => void) => {
  const doc = document as Doc;
  if (calm || !doc.startViewTransition || !from || !to) return run();
  from.style.setProperty('view-transition-name', 'film');
  const move = doc.startViewTransition(() => {
    from.style.removeProperty('view-transition-name');
    to.style.setProperty('view-transition-name', 'film');
    run();
  });
  move.finished.finally(() => to.style.removeProperty('view-transition-name'));
};
if (theatre && player) {
  const shut = () => {
    if (!theatre.open) return;
    player.pause();
    morph(player, screen, () => theatre.close());
  };
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-film]')) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return; // open in a new tab as usual
      event.preventDefault();
      screen = link.closest('.piece')?.querySelector<HTMLElement>('.screen') ?? null;
      player.poster = screen?.querySelector('video')?.poster ?? '';
      player.src = link.href;
      if (name) name.textContent = link.dataset.film ?? '';
      morph(screen, player, () => {
        theatre.showModal();
        loops.forEach(settle);
      });
      player.play().catch(() => {}); // the controls are there if the browser says no
    });
  }
  theatre.addEventListener('cancel', (event) => {
    event.preventDefault();
    shut();
  });
  theatre.addEventListener('submit', (event) => {
    event.preventDefault();
    shut();
  });
  theatre.addEventListener('click', (event) => event.target === theatre && shut());
  theatre.addEventListener('close', () => {
    player.removeAttribute('src');
    player.load();
    loops.forEach(settle);
  });
}
