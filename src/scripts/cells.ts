// The background: a quiet field of squares, the same shape as the activity chart.
// Behind the first screen the field is lit from the top right; in the contact panel it is evenly faint.
// Squares light up under the pointer, a click sends a ring through them, and now and then one lights by itself.
// It draws only while it is on screen and something is lit; otherwise it sleeps.

const PITCH = 26; // distance from one square to the next
const SIZE = 22;
const ROUND = 5;
const REACH = 120; // how far the pointer's light carries
const RING = 1500; // how long a click's ring lasts, in ms

export function cells(calm: boolean) {
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-cells]').forEach((canvas) => field(canvas, calm));
}

function field(canvas: HTMLCanvasElement, calm: boolean) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const base = document.createElement('canvas'); // the resting grid, drawn once and reused
  let cols = 0;
  let rows = 0;
  let width = 0;
  let height = 0;
  let left = 0;
  let scale = 1;
  let heat = new Float32Array(0);
  let glow = '';
  let pointerX = -1e4;
  let pointerY = -1e4;
  let moved = -1e4;
  let rings: { x: number; y: number; at: number }[] = [];
  let seen = false;
  let queued = false;
  let last = 0;
  let nextSpark = 0;
  let timer = 0;

  const square = (to: CanvasRenderingContext2D, col: number, row: number) => {
    to.beginPath();
    if (to.roundRect) to.roundRect(left + col * PITCH, row * PITCH, SIZE, SIZE, ROUND);
    else to.rect(left + col * PITCH, row * PITCH, SIZE, SIZE);
    to.fill();
  };

  const rest = () => {
    // colours come from the stylesheet, so the field follows the theme
    const style = getComputedStyle(canvas);
    glow = style.caretColor;
    base.width = canvas.width;
    base.height = canvas.height;
    const to = base.getContext('2d')!;
    to.setTransform(scale, 0, 0, scale, 0, 0);
    // The field behind the first screen (data-cells="lit") is brightest and warmest near the top right, where
    // the page's warm light is, and falls away from there. Any other field is evenly faint.
    const lit = canvas.dataset.cells === 'lit';
    const span = Math.max(width * 0.62, 420);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        let near = 0;
        if (lit) {
          const away = Math.hypot(left + col * PITCH + SIZE / 2 - width * 0.82, row * PITCH + SIZE / 2) / span;
          near = Math.max(0, 1 - away) ** 1.6;
        }
        to.fillStyle = style.color;
        to.globalAlpha = lit ? 0.02 + 0.05 * near : 0.05;
        square(to, col, row);
        if (near < 0.05) continue;
        to.fillStyle = glow;
        to.globalAlpha = 0.07 * near;
        square(to, col, row);
      }
    }
  };

  const draw = () => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1;
    ctx.drawImage(base, 0, 0);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = glow;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const level = heat[row * cols + col];
        if (level < 0.01) continue;
        ctx.globalAlpha = level * 0.32; // kept low so text over a lit square stays easy to read
        square(ctx, col, row);
      }
    }
  };

  const measure = () => {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    scale = Math.min(devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    cols = Math.ceil(width / PITCH) + 1;
    rows = Math.ceil(height / PITCH) + 1;
    left = (width - (cols * PITCH - (PITCH - SIZE))) / 2;
    heat = new Float32Array(cols * rows);
    rest();
    draw();
  };

  const frame = (now: number) => {
    queued = false;
    const fade = Math.pow(0.004, Math.min(now - last, 60) / 1000);
    last = now;
    const near = now - moved < 140;
    rings = rings.filter((ring) => now - ring.at < RING);
    let lit = false;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col;
        const x = left + col * PITCH + SIZE / 2;
        const y = row * PITCH + SIZE / 2;
        let level = heat[i] * fade;
        if (near) {
          const away = Math.hypot(x - pointerX, y - pointerY);
          if (away < REACH) level = Math.max(level, (1 - away / REACH) ** 2);
        }
        for (const ring of rings) {
          const age = (now - ring.at) / RING;
          const off = Math.abs(Math.hypot(x - ring.x, y - ring.y) - age * 560);
          if (off < PITCH) level = Math.max(level, (1 - age) * (1 - off / PITCH));
        }
        heat[i] = level;
        if (level >= 0.01) lit = true;
      }
    }
    if (!calm && now >= nextSpark && heat.length) {
      heat[Math.floor(Math.random() * heat.length)] = 0.45 + Math.random() * 0.45;
      nextSpark = now + 500 + Math.random() * 1300;
      lit = true;
    }
    draw();

    if (!seen || document.hidden) return;
    if (lit || rings.length) wake();
    else if (!calm) timer = window.setTimeout(wake, Math.max(nextSpark - now, 16)); // nothing lit: sleep until the next spark
  };

  const wake = () => {
    clearTimeout(timer);
    if (queued) return;
    queued = true;
    requestAnimationFrame(frame);
  };

  measure();
  new ResizeObserver(measure).observe(canvas);
  new MutationObserver(() => {
    rest();
    draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (calm) return; // reduced motion: the grid stays, nothing moves

  new IntersectionObserver((entries) => {
    seen = entries[0].isIntersecting;
    if (seen) wake();
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => !document.hidden && seen && wake());

  const place = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    pointerX = event.clientX - box.left;
    pointerY = event.clientY - box.top;
    return pointerX > -REACH && pointerX < width + REACH && pointerY > -REACH && pointerY < height + REACH;
  };
  addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch' || !seen || !place(event)) return;
      moved = performance.now();
      wake();
    },
    { passive: true },
  );
  addEventListener(
    'pointerdown',
    (event) => {
      if (!seen || !place(event)) return;
      rings.push({ x: pointerX, y: pointerY, at: performance.now() });
      wake();
    },
    { passive: true },
  );
}
