// The big screens: silent loops that play while you look at them, a cover of squares that clears the first time
// a screen is reached, the stack the cards make as you scroll, and the theatre that shows a whole film with sound.

export function films(calm: boolean) {
  const loops = [...document.querySelectorAll<HTMLVideoElement>('video[data-loop]')];
  const looking = new Set<HTMLVideoElement>();
  const covered = new Set<HTMLVideoElement>();
  let still = calm;

  const settle = (video: HTMLVideoElement) => {
    if (!still && looking.has(video) && !covered.has(video) && !theatre?.open) video.play().catch(() => {});
    else video.pause();
  };

  // the still, then the loop itself, are fetched when a screen comes near
  const near = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        const video = target as HTMLVideoElement;
        video.poster = video.dataset.poster ?? '';
        if (!still) video.preload = 'auto';
        near.unobserve(video);
      }
    },
    { rootMargin: '70% 0px' },
  );
  const seen = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        const video = target as HTMLVideoElement;
        isIntersecting ? looking.add(video) : looking.delete(video);
        settle(video);
      }
    },
    { threshold: 0.3 },
  );
  const theatre = document.querySelector<HTMLDialogElement>('#theatre');
  for (const video of loops) {
    near.observe(video);
    seen.observe(video);
  }

  // The cover: squares in the same shape as the ones behind the page. They clear in a wave from the left.
  if (!calm) {
    const lift = (veil: HTMLCanvasElement) => {
      const ctx = veil.getContext('2d');
      if (!ctx) return;
      const { width, height } = veil;
      const style = getComputedStyle(veil);
      const wait = Float32Array.from({ length: width * height }, (_, i) => ((i % width) / width) * 0.55 + (Math.floor(i / width) / height) * 0.12 + Math.random() * 0.2);
      const from = performance.now() + 120;
      const step = (now: number) => {
        const t = (now - from) / 1100;
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < wait.length; i++) {
          const into = (t - wait[i]) / 0.13;
          if (into >= 1) continue;
          ctx.globalAlpha = into > 0 ? 1 - into : 1;
          ctx.fillStyle = into > -0.35 ? style.caretColor : style.color;
          ctx.fillRect(i % width, Math.floor(i / width), 1, 1);
        }
        t < 1.05 ? requestAnimationFrame(step) : veil.remove();
      };
      requestAnimationFrame(step);
    };
    const reach = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          reach.unobserve(target);
          lift(target as HTMLCanvasElement);
        }
      },
      { threshold: 0.22 },
    );
    for (const veil of document.querySelectorAll<HTMLCanvasElement>('.veil')) {
      veil.width = 40;
      veil.height = Math.max(1, Math.round((40 * veil.clientHeight) / Math.max(veil.clientWidth, 1)));
      const ctx = veil.getContext('2d');
      if (ctx) {
        ctx.fillStyle = getComputedStyle(veil).color;
        ctx.fillRect(0, 0, veil.width, veil.height);
      }
      reach.observe(veil);
    }
  } else document.querySelectorAll('.veil').forEach((veil) => veil.remove());

  // On a tall enough window the cards stick and pile up. The one underneath steps back as the next slides over it.
  const cards = [...document.querySelectorAll<HTMLElement>('.case')];
  let queued = false;
  const pile = () => {
    queued = false;
    const boxes = cards.map((card) => ({ top: card.getBoundingClientRect().top, tall: card.offsetHeight }));
    cards.forEach((card, i) => {
      const next = boxes[i + 1];
      const over = next ? Math.min(Math.max(1 - (next.top - boxes[i].top) / boxes[i].tall, 0), 1) : 0;
      if (card.style.getPropertyValue('--p') !== over.toFixed(3)) card.style.setProperty('--p', over.toFixed(3));
      const video = card.querySelector('video');
      if (!video) return;
      const hidden = over > 0.8;
      if (hidden === covered.has(video)) return;
      hidden ? covered.add(video) : covered.delete(video);
      settle(video);
    });
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(pile);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  pile();

  // The theatre. The loop grows into the whole film; closing it shrinks back to where it was.
  const player = theatre?.querySelector('video');
  const name = document.querySelector<HTMLElement>('#film-name');
  let screen: HTMLElement | null = null;
  type Doc = Document & { startViewTransition?: (run: () => void) => { finished: Promise<void> } };
  const morph = (from: HTMLElement | null, to: HTMLElement | null, run: () => void) => {
    const doc = document as Doc;
    if (calm || still || !doc.startViewTransition || !from || !to) return run();
    from.style.setProperty('view-transition-name', 'film');
    const move = doc.startViewTransition(() => {
      from.style.removeProperty('view-transition-name');
      to.style.setProperty('view-transition-name', 'film');
      run();
    });
    move.finished.finally(() => to.style.removeProperty('view-transition-name'));
  };
  const shut = () => {
    if (!theatre?.open || !player) return;
    player.pause();
    morph(player, screen, () => theatre.close());
  };
  if (theatre && player) {
    document.querySelectorAll<HTMLAnchorElement>('[data-film]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return; // open in a new tab as usual
        event.preventDefault();
        screen = link.closest('[data-screen]');
        const loop = screen?.querySelector('video');
        player.poster = loop?.dataset.poster ?? '';
        player.src = link.href;
        if (name) name.textContent = link.dataset.film ?? '';
        morph(screen, player, () => {
          theatre.showModal();
          loops.forEach(settle);
        });
        player.play().catch(() => {}); // the controls are there if the browser says no
      });
    });
    theatre.addEventListener('cancel', (event) => {
      event.preventDefault();
      shut();
    });
    theatre.addEventListener('click', (event) => event.target === theatre && shut());
    document.querySelector('#film-close')?.addEventListener('click', shut);
    theatre.addEventListener('close', () => {
      player.removeAttribute('src');
      player.load();
      loops.forEach(settle);
    });
  }

  // Before and after: the line follows the slider, and with a mouse simply the pointer.
  document.querySelectorAll<HTMLElement>('.wipe').forEach((wipe) => {
    const slider = wipe.querySelector('input');
    if (!slider) return;
    const set = () => wipe.style.setProperty('--x', `${slider.value}%`);
    slider.addEventListener('input', set);
    wipe.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const box = wipe.getBoundingClientRect();
      slider.value = String(Math.round(((event.clientX - box.left) / box.width) * 100));
      set();
    });
    set();
  });

  return {
    pause(on: boolean) {
      still = on;
      if (!on) for (const video of loops) if (video.poster) video.preload = 'auto';
      loops.forEach(settle);
    },
  };
}
