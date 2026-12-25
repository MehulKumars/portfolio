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

// Tools. A mark glides to the chosen one, and its project wipes in on the other side.
const sets = document.querySelector<HTMLElement>('.sets');
const mark = document.querySelector<HTMLElement>('#mark');
const stage = document.querySelector<HTMLElement>('.stage');
const word = document.querySelector<HTMLElement>('#tool');
const use = document.querySelector<HTMLElement>('#use');
const go = document.querySelector<HTMLAnchorElement>('#go');
if (sets && mark && stage && word && use) {
  const tools = [...sets.querySelectorAll<HTMLButtonElement>('.tool')];
  const takes = new Map([...stage.querySelectorAll<HTMLElement>('.take')].map((take) => [take.dataset.take ?? '', take]));
  const plain = takes.get('');
  let chosen = tools.find((tool) => tool.getAttribute('aria-pressed') === 'true') ?? tools[0];
  const place = () => {
    mark.style.width = `${chosen.offsetWidth}px`;
    mark.style.height = `${chosen.offsetHeight}px`;
    mark.style.transform = `translate(${chosen.offsetLeft}px, ${chosen.offsetTop}px)`;
  };
  const show = (tool: HTMLButtonElement) => {
    if (tool === chosen) return;
    chosen.setAttribute('aria-pressed', 'false');
    tool.setAttribute('aria-pressed', 'true');
    chosen = tool;
    place();
    word.textContent = `${tool.textContent?.trim()}:`;
    if (go) {
      go.hidden = !tool.dataset.show;
      go.href = `#${tool.dataset.show}`;
    }
    use.textContent = tool.dataset.use ?? '';
    const next = takes.get(tool.dataset.show ?? '');
    if (next === plain && plain) plain.replaceChildren(tool.querySelector('svg')!.cloneNode(true));
    const now = stage.querySelector<HTMLElement>('.take.on');
    if (!next || next === now) return;
    for (const take of takes.values()) take.classList.remove('was');
    now?.classList.replace('on', 'was'); // stays underneath until the new one covers it
    next.classList.add('on');
  };
  stage.addEventListener('animationend', () => stage.querySelector('.was')?.classList.remove('was'));
  let rest = 0;
  for (const tool of tools) {
    tool.addEventListener('click', () => show(tool));
    tool.addEventListener('focus', () => tool.matches(':focus-visible') && show(tool));
    // a mouse only has to rest on it; passing over, or the page moving under a still mouse, changes nothing
    tool.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse' || tool === chosen || rest) return;
      rest = window.setTimeout(() => {
        rest = 0;
        show(tool);
      }, 70);
    });
    tool.addEventListener('pointerleave', () => {
      clearTimeout(rest);
      rest = 0;
    });
  }
  place();
  sets.classList.add('ready');
  new ResizeObserver(place).observe(sets);
  document.fonts?.ready.then(place);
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
