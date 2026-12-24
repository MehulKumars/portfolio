// The squares behind the page, and the pictures they make.
//
// The whole window is a grid of small squares. In the middle, behind the content, they stay almost dark so that
// nothing gets in the way of reading. In the empty space on both sides they are a display: each part of the page
// has its own scene (scenes.ts), and the squares change over from one to the next as you scroll.
// They also light up under the pointer, and a click sends a ring through them.
//
// It is cheap: the grid is worked out as a picture with one pixel per square, then drawn once, enlarged, through
// a stencil of rounded squares.

import { scenes, ink, white, chance } from './scenes';

const night = [58, 64, 120]; // what white becomes on the light theme, where it would not show

const REACH = 120; // how far the pointer's light carries
const RING = 1500; // how long a click's ring lasts, in ms

export function field(canvas: HTMLCanvasElement, calm: boolean) {
  const ctx = canvas.getContext('2d');
  const small = document.createElement('canvas');
  const dots = small.getContext('2d');
  if (!ctx || !dots) return { pause() {} };

  const year = [...(canvas.dataset.year ?? '')].map(Number);
  const names = Object.keys(scenes);
  const stencil = document.createElement('canvas');
  let holes: CanvasPattern | null = null;

  let pitch = 24; // one square and the gap after it
  let cell = 24; // the same, in the screen's own pixels
  let scale = 1;
  let cols = 0;
  let rows = 0;
  let left = 0;
  let edge = 0; // columns on each side that are free of content
  let narrow = false; // no room at the sides: the scene runs behind everything, very faintly
  let picture = dots.createImageData(1, 1);
  let light = new Float32Array(0); // red, green, blue and brightness of every square, as shown
  let touch = new Float32Array(0); // light from the pointer and from clicks
  let shows = new Uint8Array(0); // the scene each square is showing
  let turnAt = new Float32Array(0); // when it changes over to the next one
  let base = new Float32Array(0);
  let dark = true;
  let plain = [242, 239, 232];
  let warm = [247, 177, 60];

  let scene = 0;
  let turning = false;
  let still = calm;
  let pointerX = -1e4;
  let pointerY = -1e4;
  let moved = -1e4;
  let rings: { x: number; y: number; at: number; far: number }[] = [];
  let queued = false;
  let last = 0;
  let clock = 3; // scene time in seconds; it stands still while paused
  let beat = 0;

  const colours = () => {
    const style = getComputedStyle(canvas);
    const read = (text: string) => (text.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
    plain = read(style.color);
    warm = read(style.caretColor);
    dark = document.documentElement.dataset.theme !== 'light';
  };

  const measure = () => {
    const width = document.documentElement.clientWidth;
    const height = innerHeight;
    scale = Math.min(devicePixelRatio || 1, width < 700 ? 1.5 : 2);
    // a phone's address bar comes and goes while scrolling; the grid only grows for it, so nothing jumps
    if (canvas.width === Math.round(width * scale) && canvas.height >= Math.round(height * scale)) return;
    pitch = width < 700 ? 20 : width < 1500 ? 22 : 26;
    cell = Math.round(pitch * scale);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round((height + (width < 700 ? 90 : 0)) * scale);
    canvas.style.height = `${canvas.height / scale}px`;
    cols = Math.ceil(canvas.width / cell) + 1;
    if (cols % 2) cols++;
    rows = Math.ceil(canvas.height / cell);
    left = Math.round((canvas.width - cols * cell) / 2);
    // the content's own width is in the stylesheet, as --wide
    const wide = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--wide')) || 1080;
    const lane = Math.min(width - 48, wide) / 2 + 20;
    edge = Math.max(0, Math.floor((width / 2 - lane) / (cell / scale)) + 1);
    narrow = edge < 4;
    small.width = cols;
    small.height = rows;
    picture = dots.createImageData(cols, rows);
    light = new Float32Array(cols * rows * 4);
    touch = new Float32Array(cols * rows);
    shows = new Uint8Array(cols * rows).fill(scene);
    turnAt = new Float32Array(cols * rows);
    turning = false;
    base = new Float32Array(cols * rows * 2);

    stencil.width = stencil.height = cell;
    const cut = stencil.getContext('2d')!;
    const size = Math.round(cell * 0.84);
    cut.beginPath();
    if (cut.roundRect) cut.roundRect(0, 0, size, size, size * 0.22);
    else cut.rect(0, 0, size, size);
    cut.fill();
    holes = ctx.createPattern(stencil, 'repeat');

    // the resting grid: brightest near the top right, where the page's warm light is
    const span = Math.max(width * 0.62, 420);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = (left + (col + 0.5) * cell) / scale;
        const y = ((row + 0.5) * cell) / scale;
        const near = Math.max(0, 1 - Math.hypot(x - width * 0.82, y) / span) ** 1.6;
        const free = col < edge || col >= cols - edge;
        base[(row * cols + col) * 2] = free ? 0.045 + 0.02 * near : 0.016 + 0.042 * near;
        base[(row * cols + col) * 2 + 1] = 0.07 * near;
      }
    }
  };

  const paint = (now: number, jump: boolean) => {
    const strip = { wide: narrow ? cols / 2 : edge, tall: rows, year };
    for (const name of new Set(turning ? names : [names[scene]])) scenes[name].step?.(clock, strip);
    const data = picture.data;
    const near = now - moved < 140;
    rings = rings.filter((ring) => now - ring.at < RING);
    const gap = Math.min(now - last, 60) / 1000;
    const fade = Math.pow(0.004, gap);
    const ease = jump ? 1 : 1 - Math.pow(0.0009, gap);
    let waiting = false;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col;
        const k = i * 4;
        const side = col < cols / 2 ? 0 : 1;
        const out = side ? cols - 1 - col : col; // columns from the window's edge
        const free = narrow || out < edge;

        let level = 0;
        if (free) {
          if (shows[i] !== scene) {
            if (jump || now >= turnAt[i]) shows[i] = scene;
            else waiting = true;
          }
          const u = narrow ? cols / 2 - 1 - out : edge - 1 - out;
          level = scenes[names[shows[i]]].at(u, row, side, clock, strip);
          if (narrow) level *= 0.2;
          else if (u === 0) level *= 0.7;
          // the squares pass under the bar at the top
          if (row < 2) level *= 0.5;
        }
        const hue = !dark && ink === white ? night : ink;
        light[k] += (hue[0] * level - light[k]) * ease;
        light[k + 1] += (hue[1] * level - light[k + 1]) * ease;
        light[k + 2] += (hue[2] * level - light[k + 2]) * ease;
        light[k + 3] += (level - light[k + 3]) * ease;

        let felt = touch[i] * fade;
        if (near || rings.length) {
          const x = (left + (col + 0.42) * cell) / scale;
          const y = ((row + 0.42) * cell) / scale;
          if (near) {
            const away = Math.hypot(x - pointerX, y - pointerY);
            if (away < REACH) felt = Math.max(felt, (1 - away / REACH) ** 2);
          }
          for (const ring of rings) {
            const age = (now - ring.at) / RING;
            const off = Math.abs(Math.hypot(x - ring.x, y - ring.y) - age * ring.far);
            if (off < pitch) felt = Math.max(felt, (1 - age) * (1 - off / pitch));
          }
        }
        touch[i] = felt;

        // stack the layers: resting square, warm light, the scene, then the pointer's light
        const lit = light[k + 3];
        const show = lit * (dark ? 0.86 : 0.95);
        const glow = felt * (free && !narrow ? 0.6 : 0.3); // lower behind text, which stays easy to read
        const a0 = base[i * 2];
        const a1 = Math.min(1, base[i * 2 + 1] + glow);
        const under = a0 * (1 - show) * (1 - a1);
        const over = show * (1 - a1);
        const alpha = under + over + a1;
        const c = lit > 0.004 ? 1 / lit : 0;
        data[k] = (plain[0] * under + light[k] * c * over + warm[0] * a1) / alpha;
        data[k + 1] = (plain[1] * under + light[k + 1] * c * over + warm[1] * a1) / alpha;
        data[k + 2] = (plain[2] * under + light[k + 2] * c * over + warm[2] * a1) / alpha;
        data[k + 3] = alpha * 255;
      }
    }
    if (!waiting) turning = false;

    dots.putImageData(picture, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'copy';
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(small, left, 0, cols * cell, rows * cell);
    if (!holes) return;
    ctx.globalCompositeOperation = 'destination-in';
    ctx.translate(left, 0);
    ctx.fillStyle = holes;
    ctx.fillRect(0, 0, cols * cell, rows * cell);
  };

  const frame = (now: number) => {
    queued = false;
    if (document.hidden) return;
    // left alone, the display skips every other frame (three in four on a phone, where it is only a faint
    // backdrop); it keeps up fully while it changes scene and with the pointer
    const busy = turning || rings.length > 0 || now - moved < 600;
    if (busy || ++beat % (narrow ? 4 : 2) === 0) {
      if (!still) clock += Math.min(now - last, 60) / 1000;
      paint(now, false);
      last = now;
    }
    if (!still || busy) wake();
  };
  const wake = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(frame);
  };
  const redraw = () => {
    colours();
    paint(performance.now(), still);
  };

  measure();
  redraw();
  addEventListener('resize', () => {
    measure();
    redraw();
  });
  new MutationObserver(redraw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // The scene follows what is in the middle of the window. A card under the pointer can ask for its own.
  const parts = [...document.querySelectorAll<HTMLElement>('[data-scene]')];
  let asked: HTMLElement | null = null;
  let before = scrollY;
  const choose = () => {
    // the line drops near the end of the page, so the last part gets its turn too
    const rest = document.documentElement.scrollHeight - innerHeight - scrollY;
    const line = innerHeight * (0.52 + 0.3 * Math.max(0, 1 - rest / 420));
    let pick: HTMLElement | null = asked;
    if (!pick) {
      let best = Infinity;
      for (const part of parts) {
        const box = part.getBoundingClientRect();
        if (!box.height) continue;
        const off = box.top > line ? box.top - line : box.bottom < line ? line - box.bottom : 0;
        // of two that cover the line (a card over the one it is sliding across), the later one wins
        if (off < best || (off === 0 && best === 0)) (best = off), (pick = part);
      }
    }
    const next = names.indexOf(pick?.dataset.scene ?? 'year');
    if (next < 0 || next === scene) return;
    scene = next;
    const down = scrollY >= before;
    const now = performance.now();
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const order = down ? rows - row : row;
        turnAt[row * cols + col] = now + order * 11 + chance(col, row, now % 97) * 260;
      }
    }
    turning = true;
    if (still) paint(now, true);
    else wake();
  };
  let checking = false;
  const check = () => {
    if (checking) return;
    checking = true;
    requestAnimationFrame(() => {
      checking = false;
      choose();
      before = scrollY;
    });
  };
  addEventListener('scroll', check, { passive: true });
  addEventListener('resize', check);
  choose();

  if (matchMedia('(hover: hover)').matches) {
    for (const part of parts) {
      if (!('ask' in part.dataset)) continue;
      part.addEventListener('pointerenter', () => ((asked = part), check()));
      part.addEventListener('pointerleave', () => ((asked = null), check()));
    }
  }

  if (calm) return { pause() {} }; // reduced motion: each scene is a still picture

  document.addEventListener('visibilitychange', () => {
    last = performance.now();
    if (!document.hidden) wake();
  });
  addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      moved = performance.now();
      wake();
    },
    { passive: true },
  );
  const ring = (x: number, y: number, far = 560) => {
    if (still) return;
    rings.push({ x, y, at: performance.now(), far });
    wake();
  };
  addEventListener('pointerdown', (event) => ring(event.clientX, event.clientY), { passive: true });

  // the page opens with one wide ring out of the portrait
  const face = document.querySelector('.intro .avatar')?.getBoundingClientRect();
  if (face && scrollY < 100) setTimeout(() => ring(face.left + 32, face.top + 32, 1500), 250);
  wake();

  return {
    pause(on: boolean) {
      still = on;
      last = performance.now();
      wake();
    },
  };
}
