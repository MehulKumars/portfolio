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

// The stills are fetched as soon as the page itself is done, so that a quick jump down never lands on empty boxes. For
// visitors who save data, and for the loops themselves, it waits until they come near.
const still = (video: HTMLVideoElement) => {
  if (video.dataset.poster && !video.poster) video.poster = video.dataset.poster;
};
const thrifty = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const spare = window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 300));
if (!thrifty) addEventListener('load', () => spare(() => loops.forEach(still)), { once: true });
const near = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      const video = target as HTMLVideoElement;
      still(video);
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

// The film grows out of the picture that was clicked, and shrinks back into it. So that it stays one picture while it
// grows, the film opens on the very frame the loop had reached.
const frame = (video?: HTMLVideoElement | null) => {
  if (!video || video.readyState < 2) return video?.poster ?? '';
  const copy = document.createElement('canvas');
  copy.width = 1280;
  copy.height = 720;
  copy.getContext('2d')?.drawImage(video, 0, 0, 1280, 720);
  return copy.toDataURL('image/jpeg', 0.86);
};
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
    player.blur(); // or a ring flashes up around the picture while it shrinks
    morph(player, screen, () => theatre.close());
  };
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-film]')) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return; // open in a new tab as usual
      event.preventDefault();
      screen = link.closest('.piece')?.querySelector<HTMLElement>('.screen') ?? null;
      player.poster = frame(screen?.querySelector('video'));
      player.src = link.href;
      if (name) name.textContent = link.dataset.film ?? '';
      // the controls wait until the film has its full size, or a loading ring would grow with it
      player.controls = false;
      morph(screen, player, () => {
        theatre.showModal();
        loops.forEach(settle);
      });
      // a timer set right here in the click, because Safari plays sound only when a click led to it
      setTimeout(() => {
        player.controls = true;
        if (theatre.open) player.play().catch(() => {}); // the controls are there if the browser says no
      }, calm ? 0 : 480);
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
