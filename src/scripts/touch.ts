// The parts of the page that answer a hand: buttons, the tools, and the year on GitHub.

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// A button fills from the point where the pointer comes in, and empties towards where it leaves.
for (const button of document.querySelectorAll<HTMLElement>('.btn')) {
  const from = (event: PointerEvent) => {
    const box = button.getBoundingClientRect();
    button.style.setProperty('--px', `${event.clientX - box.left}px`);
    button.style.setProperty('--py', `${event.clientY - box.top}px`);
  };
  button.addEventListener('pointerenter', from);
  button.addEventListener('pointerleave', from);
}

// Discord has no address to link to, so the name is copied instead.
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  const label = button.querySelector('span');
  const name = button.dataset.copy ?? '';
  let back = 0;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(name);
      if (label) label.textContent = 'Name copied';
      clearTimeout(back);
      back = window.setTimeout(() => label && (label.textContent = name), 1600);
    } catch {
      // the name is on the button, so it can still be read
    }
  });
}

// Tools. The still of the project is there at once; its clip starts only when the pointer has come to rest.
const sets = document.querySelector<HTMLElement>('.sets');
const stage = document.querySelector<HTMLElement>('.stage');
const word = document.querySelector<HTMLElement>('#tool');
const use = document.querySelector<HTMLElement>('#use');
const go = document.querySelector<HTMLAnchorElement>('#go');
if (sets && stage && word && use && go) {
  const tools = [...sets.querySelectorAll<HTMLButtonElement>('.tool')];
  const takes = new Map([...stage.querySelectorAll<HTMLElement>('.take')].map((take) => [take.dataset.take ?? '', take]));
  const plain = takes.get('');
  let chosen = tools.find((tool) => tool.getAttribute('aria-pressed') === 'true') ?? tools[0];
  let on = stage.querySelector<HTMLElement>('.take.on');
  let inView = false;
  let soon = 0;
  let aim = 0; // on its way to one tool a pointer crosses others. Only where it stays a moment something changes
  let aimed: HTMLButtonElement | null = null;

  const play = () => {
    clearTimeout(soon);
    const video = on?.querySelector('video');
    if (!video || !inView || document.documentElement.dataset.videos === 'off') return;
    soon = window.setTimeout(() => {
      if (!video.src) {
        video.src = video.dataset.src ?? '';
        video.addEventListener('playing', () => video.classList.add('ready'), { once: true });
      }
      video.play().catch(() => {});
    }, 240);
  };
  const stop = () => {
    clearTimeout(soon);
    on?.querySelector('video')?.pause();
  };
  const show = (tool: HTMLButtonElement) => {
    clearTimeout(aim);
    aimed = null;
    if (tool === chosen) return;
    chosen.setAttribute('aria-pressed', 'false');
    tool.setAttribute('aria-pressed', 'true');
    chosen = tool;
    word.textContent = `${tool.textContent?.trim()}:`;
    use.textContent = tool.dataset.use ?? '';
    go.hidden = !tool.dataset.show;
    if (tool.dataset.show) go.href = `#${tool.dataset.show}`;
    const next = takes.get(tool.dataset.show ?? '');
    if (next === plain && plain) {
      const logo = tool.querySelector('.logo')!.cloneNode(true) as HTMLElement;
      const colour = logo.querySelector('img');
      if (colour?.dataset.dark && matchMedia('(prefers-color-scheme: dark)').matches) colour.src = colour.dataset.dark;
      plain.replaceChildren(logo);
    }
    if (!next || next === on) return;
    stop();
    on?.classList.remove('on');
    next.classList.add('on');
    on = next;
    play();
  };
  for (const tool of tools) {
    tool.addEventListener('click', () => show(tool));
    tool.addEventListener('focus', () => tool.matches(':focus-visible') && show(tool));
    // the page moving under a still mouse changes nothing, only the mouse itself does
    tool.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse' || tool === aimed) return;
      clearTimeout(aim);
      aimed = tool;
      aim = window.setTimeout(() => show(tool), 60);
    }, { passive: true });
    tool.addEventListener('pointerleave', () => (clearTimeout(aim), (aimed = null)));
  }
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    inView ? play() : stop();
  }, { threshold: 0.3 }).observe(stage);
  document.addEventListener('videos', () => (document.documentElement.dataset.videos === 'off' ? stop() : play()));
}

// The year. The weeks fall into place once, and the days near the pointer grow.
const year = document.querySelector<SVGSVGElement>('.year svg');
if (year && !calm) {
  if (year.getBoundingClientRect().top > innerHeight * 0.9) year.classList.add('wait');
  new IntersectionObserver((entries, watch) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    watch.disconnect();
    year.classList.remove('wait');
    year.classList.add('fall');
  }, { threshold: 0.35 }).observe(year);

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const days = [...year.querySelectorAll<SVGRectElement>('rect')].map((rect) => ({ rect, x: +rect.getAttribute('x')! + 5.5, y: +rect.getAttribute('y')! + 5.5 }));
    let grown: SVGRectElement[] = [];
    const settle = () => {
      for (const rect of grown) rect.style.transform = '';
      grown = [];
    };
    year.addEventListener('pointermove', (event) => {
      const box = year.getBoundingClientRect();
      const unit = year.viewBox.baseVal.width / box.width;
      const x = (event.clientX - box.left) * unit;
      const y = (event.clientY - box.top) * unit;
      const before = grown;
      grown = [];
      for (const day of days) {
        const far = Math.hypot(day.x - x, day.y - y);
        if (far > 34) continue;
        day.rect.style.transform = `scale(${(1 + 0.5 * (1 - far / 34) ** 1.4).toFixed(3)})`;
        grown.push(day.rect);
      }
      for (const rect of before) if (!grown.includes(rect)) rect.style.transform = '';
    });
    year.addEventListener('pointerleave', settle);
  }
}
