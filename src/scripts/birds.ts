// The end of the page. A flock comes in from the right, turns together the way starlings do, and lands as my name.
// It flies up when the pointer gets close or when someone taps it, and comes back.
//
// Every bird is a few triangles drawn by the graphics card. Where each one goes is worked out here, from three things: it
// follows the flock, it keeps its distance to the birds next to it while turning with them, and when its time has come it
// flies to its own place in a letter. Without WebGL, or for visitors who prefer less motion, the name is simply there.

const end = document.querySelector<HTMLElement>('.end');
const canvas = end?.querySelector('canvas');
let drawn = false;
const name = end?.querySelector<HTMLElement>('.name');
const outline = name?.querySelector('path')?.getAttribute('d');
const gl = canvas?.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' });

if (end && canvas && name && outline && gl) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LETTERS = 2966; // the width of the drawing in index.astro

  // One bird, nose to the right: a body and two wings. `beat` goes up and down, `open` folds the wings for landing.
  const vertex = `#version 300 es
    in float corner;
    in vec4 bird;            // x, y, heading, size
    in vec3 wing;            // beat, open, strength
    uniform vec2 page;
    out float strength;
    void main() {
      // bent wings, like a swallow: out to the elbow and swept back from there
      vec2 elbow = mix(vec2(0.05, 0.34), vec2(0.34, 0.74 - 0.2 * abs(wing.x)), wing.y);
      vec2 tip = mix(vec2(-1.0, 0.42), vec2(-0.5 - 0.22 * wing.x, 1.62 - 0.7 * abs(wing.x)), wing.y);
      vec2 down = vec2(1.0, -1.0);
      vec2 a = vec2(0.52, 0.1), b = vec2(-0.2, 0.08);
      vec2 at[18] = vec2[18](
        vec2(0.95, 0.0), vec2(0.0, 0.2), vec2(0.0, -0.2),   vec2(0.0, 0.2), vec2(-1.1, 0.0), vec2(0.0, -0.2),
        a, elbow, b,                                        elbow, tip, b,
        a * down, elbow * down, b * down,                   elbow * down, tip * down, b * down);
      vec2 p = at[int(corner)] * bird.w;
      float c = cos(bird.z), s = sin(bird.z);
      p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) + bird.xy;
      gl_Position = vec4(p.x / page.x * 2.0 - 1.0, 1.0 - p.y / page.y * 2.0, 0.0, 1.0);
      strength = wing.z;
    }`;
  const fragment = `#version 300 es
    precision mediump float;
    in float strength;
    uniform vec3 ink;
    out vec4 colour;
    void main() { colour = vec4(ink * strength, strength); }`;
  const program = gl.createProgram()!;
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);

  if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
    drawn = true;
    gl.useProgram(program);
    const page = gl.getUniformLocation(program, 'page');
    const ink = gl.getUniformLocation(program, 'ink');
    const corner = gl.getAttribLocation(program, 'corner');
    const bird = gl.getAttribLocation(program, 'bird');
    const wing = gl.getAttribLocation(program, 'wing');
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(18).map((_, i) => i), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 1, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    for (const [place, size, offset] of [[bird, 4, 0], [wing, 3, 16]]) {
      gl.enableVertexAttribArray(place);
      gl.vertexAttribPointer(place, size, gl.FLOAT, false, 28, offset);
      gl.vertexAttribDivisor(place, 1);
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let W = 0, H = 0, top = 0; // the size of the page's end, and where the letters begin
    let count = 0, size = 0;
    let hx: Float32Array, hy: Float32Array, ha: Float32Array; // where each bird belongs, and which way it looks there
    let x: Float32Array, y: Float32Array, vx: Float32Array, vy: Float32Array;
    let phase: Float32Array, pace: Float32Array, open: Float32Array, deep: Float32Array, look: Float32Array;
    let due: Float32Array; // when it goes home
    let home: Uint8Array; // it sits in its letter
    let out: Float32Array;
    let clock = 0;
    let cells: Int32Array, next: Int32Array, columns = 0, rows = 0;
    const CELL = 34;
    const REST = 0.4; // how far the wings stay open on a letter, so that it still looks like a bird
    let words = { right: 0, bottom: 0 }; // the text above the letters. The flock goes round it
    let narrow = false; // on a phone there is no room beside the text, so the flock keeps to the sky under it
    let brisk = 1; // speeds are for a wide screen; a small one needs less

    // Places in the letters: a honeycomb, a little uneven, so that they read as letters and still look alive.
    const settle = () => {
      const box = end.getBoundingClientRect();
      const letters = name.getBoundingClientRect();
      W = box.width;
      H = box.height;
      top = letters.top - box.top;
      const left = letters.left - box.left;
      const text = [...end.querySelectorAll('h2, .acts > *')].map((part) => part.getBoundingClientRect());
      words = {
        right: Math.max(...text.map((part) => part.right)) - box.left + 26,
        bottom: Math.max(...text.map((part) => part.bottom)) - box.top + 26,
      };
      narrow = words.right > W * 0.72;
      brisk = Math.max(0.42, Math.min(1, W / 1200));
      const scale = letters.width / LETTERS;
      const step = Math.max(3.4, Math.min(8.2, letters.width / 172));
      size = step * 0.68;
      const pen = document.createElement('canvas').getContext('2d')!;
      const shape = new Path2D(outline);
      const px: number[] = [], py: number[] = [];
      let odd = 0;
      for (let ty = step * 0.45; ty < letters.height + step; ty += step * 0.84, odd ^= 1)
        for (let tx = odd * step * 0.5; tx < letters.width; tx += step) {
          const ax = tx + (Math.random() - 0.5) * step * 0.3;
          const ay = ty + (Math.random() - 0.5) * step * 0.3;
          if (pen.isPointInPath(shape, ax / scale, ay / scale)) px.push(ax + left), py.push(ay + top);
        }
      count = px.length;
      // mixed, so that neighbours in the air are not neighbours in a letter
      for (let i = count - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [px[i], px[j]] = [px[j], px[i]];
        [py[i], py[j]] = [py[j], py[i]];
      }
      hx = Float32Array.from(px);
      hy = Float32Array.from(py);
      const make = (fill: () => number) => new Float32Array(count).map(fill);
      ha = make(() => -0.5 + (Math.random() - 0.5) * 1.5);
      [x, y, vx, vy, due, open] = Array.from({ length: 6 }, () => new Float32Array(count));
      phase = make(() => Math.random() * 6.28);
      pace = make(() => 13 + Math.random() * 9);
      deep = make(() => 0.72 + Math.random() * 0.62);
      look = make(() => 3.14);
      home = new Uint8Array(count);
      out = new Float32Array(count * 7);
      columns = Math.ceil(W / CELL) + 8;
      rows = Math.ceil(H / CELL) + 8;
      cells = new Int32Array(columns * rows);
      next = new Int32Array(count);
      const sharp = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * sharp);
      canvas.height = Math.round(H * sharp);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(page, W, H);
      paint();
    };
    const paint = () => {
      const [r, g, b] = getComputedStyle(end).color.match(/[\d.]+/g)!.map(Number);
      gl.uniform3f(ink, r / 255, g / 255, b / 255);
    };

    const perch = () => {
      x.set(hx);
      y.set(hy);
      look.set(ha);
      open.fill(REST);
      home.fill(1);
    };
    // They come in from the right, behind one another, and go home from the first letter to the last.
    const arrive = () => {
      clock = 0;
      home.fill(0);
      open.fill(1);
      for (let i = 0; i < count; i++) {
        const back = Math.random();
        x[i] = W + 20 + back * Math.min(W, 900) * 0.75;
        y[i] = narrow ? words.bottom + Math.random() * (H - words.bottom) * 0.7 : H * 0.34 + (Math.random() - 0.5) * H * 0.5 * (0.4 + back);
        vx[i] = (-300 - Math.random() * 80) * brisk;
        vy[i] = (Math.random() - 0.5) * 60;
        due[i] = 2.1 + (hx[i] / W) * 1.1 + Math.random() * 0.8;
      }
    };
    const scare = (i: number, fromX: number, fromY: number, wait: number) => {
      const away = Math.atan2(y[i] - fromY, x[i] - fromX) + (Math.random() - 0.5) * 1.1;
      const speed = (190 + Math.random() * 210) * brisk;
      vx[i] = Math.cos(away) * speed;
      vy[i] = Math.sin(away) * speed - 120 * brisk;
      home[i] = 0;
      due[i] = clock + wait + Math.random() * 0.7;
    };

    const move = (dt: number) => {
      clock += dt;
      // what the flock follows: a slow figure that starts at the right and sweeps down over the letters
      const t = clock;
      const room = narrow ? 0 : words.right;
      const lx = (room + W) / 2 + Math.cos(t * 1.5 + 0.4) * (W - room) * 0.3;
      const ly = narrow ? words.bottom + (H - words.bottom) * (0.42 + Math.sin(t * 2.3) * 0.2) : H * 0.44 + Math.sin(t * 2.3) * H * 0.2;
      cells.fill(-1);
      for (let i = 0; i < count; i++) {
        if (home[i]) continue;
        const c = Math.max(0, Math.min(columns - 1, Math.floor(x[i] / CELL) + 4)) + columns * Math.max(0, Math.min(rows - 1, Math.floor(y[i] / CELL) + 4));
        next[i] = cells[c];
        cells[c] = i;
      }
      for (let i = 0; i < count; i++) {
        if (home[i]) {
          // now and then one stretches its wings
          if (open[i] > REST) open[i] = Math.max(REST, open[i] - dt * 2.4);
          else if (Math.random() < dt * 0.014) open[i] = 1;
          phase[i] += dt * pace[i] * 1.5;
          continue;
        }
        const px = x[i], py = y[i];
        let ax = 0, ay = 0;
        const landing = clock > due[i];
        if (landing) {
          const dx = hx[i] - px, dy = hy[i] - py;
          const far = Math.hypot(dx, dy);
          const late = Math.min(1, (clock - due[i]) * 1.4);
          if (far < 1.6 || clock - due[i] > 2.6) {
            x[i] = hx[i];
            y[i] = hy[i];
            home[i] = 1;
            continue;
          }
          const want = Math.min(640, 60 + far * 4.4);
          const pull = 5 + 9 * late;
          ax = ((dx / far) * want - vx[i]) * pull;
          ay = ((dy / far) * want - vy[i]) * pull;
          open[i] = Math.min(1, REST + far / 60);
        } else {
          open[i] = Math.min(1, open[i] + dt * 8);
          // follow
          const dx = lx - px, dy = ly - py;
          const far = Math.hypot(dx, dy) + 1;
          const pull = Math.min(1.9, far / (240 * brisk)) * 560 * (narrow ? 1 : brisk);
          ax += (dx / far) * pull;
          ay += (dy / far) * pull;
          // turn with the birds nearby, and don't touch them
          const gx = Math.floor(px / CELL) + 4, gy = Math.floor(py / CELL) + 4;
          // of the squares around it, the three on the side where it is closest to the edge
          const sideX = px / CELL - Math.floor(px / CELL) > 0.5 ? 1 : -1, sideY = py / CELL - Math.floor(py / CELL) > 0.5 ? 1 : -1;
          let seen = 0, sx = 0, sy = 0;
          for (let r = 0; r < 4; r++) {
            const cx = gx + (r & 1) * sideX, cy = gy + (r >> 1) * sideY;
            if (cx < 0 || cy < 0 || cx >= columns || cy >= rows) continue;
            for (let j = cells[cx + cy * columns], n = 0; j >= 0 && n < 4; j = next[j], n++) {
              if (j === i) continue;
              seen++;
              sx += vx[j];
              sy += vy[j];
              const ox = px - x[j], oy = py - y[j];
              const near = ox * ox + oy * oy;
              if (near < 640) {
                ax += (ox / (near + 12)) * 5200;
                ay += (oy / (near + 12)) * 5200;
              }
            }
          }
          if (seen) {
            ax += (sx / seen - vx[i]) * 2.6;
            ay += (sy / seen - vy[i]) * 2.6;
          }
          // the air is never still
          ax += Math.sin(py * 0.011 + t * 2.1 + deep[i] * 5) * 210 * brisk;
          ay += Math.cos(px * 0.009 - t * 1.7 + deep[i] * 4) * 210 * brisk;
        }
        // round the text, not across it: the closer, the stronger. And not out through the top
        if (narrow) {
          const deep = (words.bottom + 34 - py) / 34;
          if (deep > 0) ay += Math.min(3, deep) * 900;
        } else {
          const inX = (words.right + 130 - px) / 130, inY = (words.bottom + 110 - py) / 110;
          if (inX > 0 && inY > 0) {
            const push = Math.min(1.6, inX) * Math.min(1.6, inY);
            ay += push * 1500;
            if (!landing) ax += push * 700;
          }
        }
        if (py < 90) ay += (90 - py) * 16;
        if (!landing) {
          const wall = narrow ? 70 : 40;
          if (px < wall) ax += (wall - px) * 34;
          if (px > W - wall && t > 1.6) ax -= Math.min(90, px - W + wall) * (narrow ? 30 : 6);
        }
        vx[i] += ax * dt;
        vy[i] += ay * dt;
        const speed = Math.hypot(vx[i], vy[i]) + 0.01;
        const most = (landing ? 700 : 430) * Math.sqrt(brisk);
        const least = landing ? 0 : 170 * brisk;
        const keep = speed > most ? most / speed : speed < least ? least / speed : 1;
        vx[i] *= keep;
        vy[i] *= keep;
        x[i] += vx[i] * dt;
        y[i] += vy[i] * dt;
        phase[i] += dt * pace[i] * (landing ? 1.5 : 1);
      }
    };
    const draw = () => {
      for (let i = 0, o = 0; i < count; i++) {
        // it looks where it flies, and turns to its resting side over the last few pixels
        const aim = home[i] ? ha[i] : Math.atan2(vy[i], vx[i]);
        let turn = aim - look[i];
        turn -= Math.round(turn / 6.2832) * 6.2832;
        look[i] += turn * (home[i] ? 0.2 : 0.35);
        const air = home[i] ? 0 : 1;
        const beat = home[i] && open[i] <= REST ? 0 : Math.sin(phase[i]);
        out[o++] = x[i];
        out[o++] = y[i] - (home[i] ? (open[i] - REST) * 3 : 0);
        out[o++] = look[i];
        out[o++] = size * (1 + (deep[i] - 1) * air * Math.min(1, open[i])) * (air ? 0.92 : 1);
        out[o++] = beat;
        out[o++] = open[i];
        out[o++] = air ? 0.42 + 0.5 * Math.min(1, deep[i]) : 1;
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bufferData(gl.ARRAY_BUFFER, out, gl.DYNAMIC_DRAW);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, count);
    };

    let running = false;
    let last = 0;
    const frame = (now: number) => {
      if (!running) return;
      // a slow device draws less often, but the flight takes the same time: several small steps make up for it
      for (let left = Math.min(0.14, (now - last) / 1000 || 0.016); left > 0.001; left -= 0.034) move(Math.min(0.034, left));
      last = now;
      draw();
      requestAnimationFrame(frame);
    };
    const run = (on: boolean) => {
      if (on === running) return;
      running = on;
      last = performance.now();
      if (on) requestAnimationFrame(frame);
    };

    settle();
    perch();
    draw();

    if (!calm) {
      // They are on their way as soon as the letters come into view, and again on every later visit.
      let away = true;
      new IntersectionObserver(([entry]) => {
        const seen = entry.intersectionRatio;
        if (seen > 0.25 && away) {
          away = false;
          arrive();
          run(true);
        } else if (seen === 0) {
          away = true;
          run(false);
          home.fill(0);
          x.fill(-999); // nothing to see until they come
          draw();
        }
      }, { threshold: [0, 0.25, 0.5] }).observe(name);

      const near = (event: PointerEvent, reach: number, wait: number) => {
        if (!running) return;
        const box = canvas.getBoundingClientRect();
        const px = event.clientX - box.left, py = event.clientY - box.top;
        if (py < top - reach) return;
        for (let i = 0; i < count; i++) {
          if (!home[i]) continue;
          const dx = x[i] - px, dy = y[i] - py;
          if (dx * dx + dy * dy < reach * reach) scare(i, px, py, wait);
        }
      };
      addEventListener('pointermove', (event) => event.pointerType === 'mouse' && near(event, Math.max(34, W * 0.036), 0.35), { passive: true });
      end.addEventListener('click', (event) => {
        if (!(event.target as Element).closest('a, button') && event.clientY > name.getBoundingClientRect().top) near(event as PointerEvent, W, 1.1);
      });
    }
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      paint();
      if (!running) draw();
    });
    new ResizeObserver(() => {
      if (Math.abs(end.getBoundingClientRect().width - W) < 1 && Math.abs(end.getBoundingClientRect().height - H) < 2) return;
      settle();
      perch();
      draw();
    }).observe(end);
    canvas.addEventListener('webglcontextlost', () => {
      run(false);
      end.classList.add('still');
    });
  }
}
if (!drawn) end?.classList.add('still');
export {};
