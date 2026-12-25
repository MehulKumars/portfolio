// The end of the page. A flock comes in from the right, turns together the way starlings do, and lands as my name. A pointer
// going over it makes the birds there flutter up and settle again; a click sends the whole flock up. In between, about one
// in six is turning to the side, shuffling over a little and turning back, and now and then one stretches its wings.
//
// The flight is worked out here sixty times a second, whatever the screen's own speed, and the graphics card fills in the
// moments between. What the sitting birds do happens on the graphics card alone. Nothing runs while the name is out of sight.
// Without WebGL, or for visitors who prefer less motion, the name is simply there.

const end = document.querySelector<HTMLElement>('.end');
const canvas = end?.querySelector('canvas');
const name = end?.querySelector<HTMLElement>('.name');
const outline = name?.querySelector('path')?.getAttribute('d');
const gl = canvas?.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });

const REST = 0.4; // how far the wings stay open on a letter, so that it still looks like a bird

const vertex = `#version 300 es
  in float corner;
  in vec4 path;    // where the bird was at the last step, and where it is at this one
  in vec3 way;     // the direction it looks, and how far its wings are open
  in vec3 kind;    // its own: when its wings beat, how fast, and how near it seems
  uniform vec2 page;
  uniform vec4 time;   // how far between the two steps, the clock of the flight, the size of a bird, the seconds it has been here
  out float strength;
  void main() {
    float air = smoothstep(${REST.toFixed(2)}, 1.0, way.z);
    float beat = sin(time.y * kind.y + kind.x) * air;
    float open = way.z;
    vec2 at = mix(path.xy, path.zw, time.x);
    vec2 look = way.xy;

    // Sitting there. Every bird has its own rhythm: once in eight to thirteen seconds it turns to one side, a quarter turn at
    // most, shuffles over, stays like that for a moment and turns back. The side and how far are different each time.
    float sits = 1.0 - smoothstep(${REST.toFixed(2)}, ${(REST + 0.12).toFixed(2)}, way.z);
    float every = 8.0 + 5.0 * fract(kind.x * 7.31);
    float rounds = time.w / every + fract(kind.x * 3.77);
    float since = fract(rounds) * every;
    float lasts = 1.5 + 0.9 * fract(kind.y * 5.1);
    float turned = smoothstep(0.0, 0.42, since) * (1.0 - smoothstep(lasts - 0.55, lasts, since)) * sits;
    float dice = fract(sin(floor(rounds) * 12.9898 + kind.x * 78.233) * 43758.5453);
    float side = dice < 0.5 ? -1.0 : 1.0;
    float angle = side * 1.5708 * (0.4 + 0.6 * fract(dice * 7.0)) * turned;
    vec2 across = vec2(-look.y, look.x);
    at += across * side * turned * time.z * (0.32 + 0.1 * sin(since * 5.0));
    look = vec2(look.x * cos(angle) - look.y * sin(angle), look.x * sin(angle) + look.y * cos(angle));
    open += 0.2 * smoothstep(0.0, 0.16, since) * (1.0 - smoothstep(0.2, 0.55, since)) * sits;

    // a body, and bent wings like a swallow's: out to the elbow and swept back from there
    vec2 elbow = mix(vec2(0.05, 0.34), vec2(0.34, 0.74 - 0.2 * abs(beat)), open);
    vec2 tip = mix(vec2(-1.0, 0.42), vec2(-0.5 - 0.22 * beat, 1.62 - 0.7 * abs(beat)), open);
    vec2 down = vec2(1.0, -1.0);
    vec2 a = vec2(0.52, 0.1), b = vec2(-0.2, 0.08);
    vec2 points[18] = vec2[18](
      vec2(0.95, 0.0), vec2(0.0, 0.2), vec2(0.0, -0.2),   vec2(0.0, 0.2), vec2(-1.1, 0.0), vec2(0.0, -0.2),
      a, elbow, b,                                        elbow, tip, b,
      a * down, elbow * down, b * down,                   elbow * down, tip * down, b * down);
    vec2 p = points[int(corner)] * time.z * mix(1.0, kind.z * 0.92, air);
    p = vec2(p.x * look.x - p.y * look.y, p.x * look.y + p.y * look.x) + at;
    gl_Position = vec4(p.x / page.x * 2.0 - 1.0, 1.0 - p.y / page.y * 2.0, 0.0, 1.0);
    strength = mix(1.0, 0.42 + 0.5 * min(1.0, kind.z), air);
  }`;
const fragment = `#version 300 es
  precision mediump float;
  in float strength;
  uniform vec3 ink;
  out vec4 colour;
  void main() { colour = vec4(ink * strength, strength); }`;

const start = (end: HTMLElement, canvas: HTMLCanvasElement, name: HTMLElement, outline: string, gl: WebGL2RenderingContext, program: WebGLProgram) => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LETTERS = 2966, TALL = 729; // the size of the drawing in index.astro
  const STEP = 1 / 60;

  gl.useProgram(program);
  const uniform = (what: string) => gl.getUniformLocation(program, what);
  const [page, time, ink] = ['page', 'time', 'ink'].map(uniform);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(18).map((_, i) => i), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(gl.getAttribLocation(program, 'corner'));
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'corner'), 1, gl.FLOAT, false, 0, 0);
  const perBird = (buffer: WebGLBuffer, stride: number, parts: [string, number, number][]) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    for (const [what, size, offset] of parts) {
      const place = gl.getAttribLocation(program, what);
      gl.enableVertexAttribArray(place);
      gl.vertexAttribPointer(place, size, gl.FLOAT, false, stride, offset);
      gl.vertexAttribDivisor(place, 1);
    }
  };
  const own = gl.createBuffer()!, moving = gl.createBuffer()!;
  perBird(own, 12, [['kind', 3, 0]]);
  perBird(moving, 28, [['path', 4, 0], ['way', 3, 16]]);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  // ---- where everyone belongs

  let W = 0, H = 0, top = 0; // the size of the page's end, and where the letters begin
  let count = 0, size = 0;
  let narrow = false; // on a phone there is no room beside the text, so the flock keeps to the sky under it
  let brisk = 1; // speeds are for a wide screen; a small one needs less
  let words = { right: 0, bottom: 0 }; // the text above the letters. The flock goes round it
  let hx: Float32Array, hy: Float32Array, hc: Float32Array, hs: Float32Array; // its place, and which way it looks there
  let x: Float32Array, y: Float32Array, vx: Float32Array, vy: Float32Array, px: Float32Array, py: Float32Array;
  let c: Float32Array, s: Float32Array, open: Float32Array, deep: Float32Array, due: Float32Array;
  let nx: Float32Array, ny: Float32Array; // what its neighbours made it do
  let state: Uint8Array; // 0 in the air, 1 folding its wings, 2 at rest, 3 stretching its wings
  let alone: Uint8Array; // it only fluttered up, so it doesn't follow the flock
  let out: Float32Array;
  const CELL = 34;
  let columns = 0, rows = 0, cells: Int32Array, next: Int32Array;

  // The letters are painted once, small, and read back: a place is good if there is ink under it. The places form a
  // honeycomb, a little uneven, so that they read as letters and still look alive.
  const settle = () => {
    const box = end.getBoundingClientRect();
    const letters = name.getBoundingClientRect();
    const text = [...end.querySelectorAll('h2, .acts > *')].map((part) => part.getBoundingClientRect());
    W = box.width;
    H = box.height;
    top = letters.top - box.top;
    words = {
      right: Math.max(...text.map((part) => part.right)) - box.left + 26,
      bottom: Math.max(...text.map((part) => part.bottom)) - box.top + 26,
    };
    narrow = words.right > W * 0.72;
    brisk = Math.max(0.42, Math.min(1, W / 1200));
    const left = letters.left - box.left;
    const step = Math.max(3.4, Math.min(9.6, letters.width / 168));
    size = step * 0.68;

    const pw = 1200, ph = Math.ceil((pw * TALL) / LETTERS);
    const paper = document.createElement('canvas');
    paper.width = pw;
    paper.height = ph;
    const pen = paper.getContext('2d', { willReadFrequently: true })!;
    pen.scale(pw / LETTERS, pw / LETTERS);
    pen.fill(new Path2D(outline));
    const dots = pen.getImageData(0, 0, pw, ph).data;
    const scale = pw / letters.width;
    const places: number[] = [];
    let odd = 0;
    for (let ty = step * 0.45; ty < letters.height + step; ty += step * 0.84, odd ^= 1)
      for (let tx = odd * step * 0.5; tx < letters.width; tx += step) {
        const ax = tx + (Math.random() - 0.5) * step * 0.3;
        const ay = ty + (Math.random() - 0.5) * step * 0.3;
        const column = (ax * scale) | 0, row = (ay * scale) | 0;
        if (column >= 0 && row >= 0 && column < pw && row < ph && dots[(row * pw + column) * 4 + 3] > 127) places.push(ax + left, ay + top);
      }
    count = places.length / 2;
    // mixed, so that neighbours in the air are not neighbours in a letter
    for (let i = count - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      for (const k of [0, 1]) [places[i * 2 + k], places[j * 2 + k]] = [places[j * 2 + k], places[i * 2 + k]];
    }
    const list = () => new Float32Array(count);
    [hx, hy, hc, hs, x, y, vx, vy, px, py, c, s] = Array.from({ length: 12 }, list);
    [open, deep, due, nx, ny] = Array.from({ length: 5 }, list);
    state = new Uint8Array(count);
    alone = new Uint8Array(count);
    next = new Int32Array(count);
    out = new Float32Array(count * 7);
    const kinds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      hx[i] = places[i * 2];
      hy[i] = places[i * 2 + 1];
      const side = -0.5 + (Math.random() - 0.5) * 1.5;
      hc[i] = Math.cos(side);
      hs[i] = Math.sin(side);
      deep[i] = 0.72 + Math.random() * 0.62;
      kinds.set([Math.random() * 6.28, 13 + Math.random() * 9, deep[i]], i * 3);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, own);
    gl.bufferData(gl.ARRAY_BUFFER, kinds, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, moving);
    gl.bufferData(gl.ARRAY_BUFFER, out.byteLength, gl.DYNAMIC_DRAW);
    columns = Math.ceil(W / CELL) + 8;
    rows = Math.ceil(H / CELL) + 8;
    cells = new Int32Array(columns * rows);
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

  // ---- the flight

  let clock = 0;
  let flying = 0; // how many are not at rest yet
  let rate = 1; // the first flight is played a fifth faster than it was drawn up

  const perch = () => {
    x.set(hx), y.set(hy), px.set(hx), py.set(hy), c.set(hc), s.set(hs);
    open.fill(REST);
    state.fill(2);
    flying = 0;
    send();
  };
  // They come in from the right, behind one another, and go home from the first letter to the last.
  const arrive = () => {
    clock = 0;
    rate = 1.2;
    state.fill(0);
    alone.fill(0);
    open.fill(1);
    flying = count;
    for (let i = 0; i < count; i++) {
      const back = Math.random();
      x[i] = px[i] = W + 20 + back * Math.min(W, 900) * 0.75;
      y[i] = py[i] = narrow ? words.bottom + Math.random() * (H - words.bottom) * 0.7 : H * 0.34 + (Math.random() - 0.5) * H * 0.5 * (0.4 + back);
      vx[i] = (-300 - Math.random() * 80) * brisk;
      vy[i] = (Math.random() - 0.5) * 60;
      c[i] = -1;
      s[i] = 0;
      due[i] = 2.1 + (hx[i] / W) * 1.1 + Math.random() * 0.8;
    }
  };
  // A click sends everyone up. Those next to it go first.
  const rise = (fromX: number, fromY: number) => {
    for (let i = 0; i < count; i++) {
      if (state[i] === 0) continue;
      if (state[i] === 2) flying++;
      alone[i] = 0;
      const dx = x[i] - fromX, dy = y[i] - fromY;
      const far = Math.sqrt(dx * dx + dy * dy) + 1;
      const speed = (170 + Math.random() * 170) * brisk;
      vx[i] = (dx / far) * speed + (Math.random() - 0.5) * 80;
      vy[i] = (dy / far) * speed * 0.6 - (120 + Math.random() * 120) * brisk;
      state[i] = 0;
      due[i] = clock + 0.7 + (far / W) * 0.5 + Math.random() * 0.6;
    }
  };

  // A pointer passing by: those in its way flutter up, a body length or a few, and come straight back down.
  const reach = () => Math.max(20, Math.min(52, W * 0.031));
  const flutter = (i: number, dx: number, dy: number, force: number) => {
    if (state[i] === 0) return;
    if (state[i] === 2) flying++;
    const far = Math.sqrt(dx * dx + dy * dy) + 1;
    const speed = (100 + Math.random() * 150) * force;
    vx[i] = (dx / far) * speed + (Math.random() - 0.5) * 70 * force;
    vy[i] = (dy / far) * speed * 0.8 - (50 + Math.random() * 80) * force;
    state[i] = 0;
    alone[i] = 1;
    due[i] = clock + 0.14 + Math.random() * 0.32;
  };
  const pass = (fromX: number, fromY: number, toX: number, toY: number) => {
    // everyone close to the line the pointer drew since the last look, so that a fast one misses nobody
    const lx = toX - fromX, ly = toY - fromY;
    const long = lx * lx + ly * ly || 1;
    const near = reach();
    for (let i = 0; i < count; i++) {
      if (state[i] === 0) continue;
      const along = Math.max(0, Math.min(1, ((x[i] - fromX) * lx + (y[i] - fromY) * ly) / long));
      const dx = x[i] - fromX - lx * along, dy = y[i] - fromY - ly * along;
      const far = dx * dx + dy * dy;
      if (far < near * near) flutter(i, dx, dy, (1.15 - 0.55 * Math.sqrt(far) / near) * Math.max(0.6, brisk));
    }
  };
  // Left alone, one of them stretches its wings, sometimes the ones beside it as well, and rarely one hops.
  const stretch = (i: number, wait: number) => {
    if (state[i] !== 2) return;
    flying++;
    state[i] = 3;
    due[i] = clock + wait;
  };
  const stir = () => {
    if (!count || flying > 12) return;
    const i = (Math.random() * count) | 0;
    const mood = Math.random();
    if (mood < 0.12) return flutter(i, Math.random() - 0.5, -1, 0.55);
    stretch(i, 0);
    if (mood > 0.72)
      for (let j = 0, more = 4; j < count && more; j++) {
        const far = Math.abs(hx[j] - hx[i]) + Math.abs(hy[j] - hy[i]);
        if (j !== i && far < size * 4) stretch(j, 0.05 + far * 0.012), more--;
      }
  };

  let turn = 0;
  const step = () => {
    clock += STEP;
    turn ^= 1;
    const t = clock, dt = STEP;
    // what the flock follows: a slow figure that starts at the right and sweeps down over the letters
    const room = narrow ? 0 : words.right;
    const lx = (room + W) / 2 + Math.cos(t * 1.5 + 0.4) * (W - room) * 0.3;
    const ly = narrow ? words.bottom + (H - words.bottom) * (0.42 + Math.sin(t * 2.3) * 0.2) : H * 0.44 + Math.sin(t * 2.3) * H * 0.2;
    const most = 430 * Math.sqrt(brisk), least = 170 * brisk, fast = 700 * Math.sqrt(brisk);
    const pullOf = 240 * brisk, pullBy = 560 * (narrow ? 1 : brisk);
    cells.fill(-1);
    for (let i = 0; i < count; i++) {
      if (state[i] || alone[i] || t > due[i]) continue;
      const column = Math.max(0, Math.min(columns - 1, Math.floor(x[i] / CELL) + 4));
      const row = Math.max(0, Math.min(rows - 1, Math.floor(y[i] / CELL) + 4));
      const cell = column + columns * row;
      next[i] = cells[cell];
      cells[cell] = i;
    }
    for (let i = 0; i < count; i++) {
      const sat = state[i];
      if (sat === 2) continue;
      if (sat === 3) {
        const part = (t - due[i]) / 0.62;
        if (part < 0) continue;
        const up = part < 1 ? Math.sin(part * Math.PI) : 0;
        py[i] = y[i];
        y[i] = hy[i] - up * 1.6;
        open[i] = REST + up * 0.42;
        if (part >= 1) {
          py[i] = hy[i];
          state[i] = 2;
          flying--;
        }
        continue;
      }
      const ox = (px[i] = x[i]), oy = (py[i] = y[i]);
      if (sat === 1) {
        // glide the last pixels, fold the wings, turn to its resting side, and then not move again
        x[i] += (hx[i] - ox) * 0.2;
        y[i] += (hy[i] - oy) * 0.2;
        open[i] += (REST - open[i]) * 0.16;
        c[i] += (hc[i] - c[i]) * 0.16;
        s[i] += (hs[i] - s[i]) * 0.16;
        const long = 1 / (Math.sqrt(c[i] * c[i] + s[i] * s[i]) || 1);
        c[i] *= long;
        s[i] *= long;
        if (Math.abs(open[i] - REST) < 0.004 && Math.abs(hx[i] - x[i]) + Math.abs(hy[i] - y[i]) < 0.04 && Math.abs(hc[i] - c[i]) + Math.abs(hs[i] - s[i]) < 0.02) {
          x[i] = px[i] = hx[i];
          y[i] = py[i] = hy[i];
          c[i] = hc[i];
          s[i] = hs[i];
          open[i] = REST;
          state[i] = 2;
          flying--;
        }
        continue;
      }
      let ax = 0, ay = 0;
      const landing = t > due[i];
      if (landing) {
        const dx = hx[i] - ox, dy = hy[i] - oy;
        const far = Math.sqrt(dx * dx + dy * dy) + 0.001;
        if (far < 7 || t - due[i] > 3) {
          state[i] = 1;
          continue;
        }
        const want = Math.min(640, 50 + far * 4.6);
        const pull = 5 + 9 * Math.min(1, (t - due[i]) * 1.4);
        ax = ((dx / far) * want - vx[i]) * pull;
        ay = ((dy / far) * want - vy[i]) * pull;
        open[i] = Math.min(1, 0.62 + far / 90);
      } else if (alone[i]) {
        open[i] = Math.min(1, open[i] + dt * 12);
        ax = Math.sin(oy * 0.05 + t * 9 + deep[i] * 9) * 260 - vx[i] * 2.4;
        ay = Math.cos(ox * 0.05 - t * 8 + deep[i] * 7) * 200 - vy[i] * 2.4;
      } else {
        open[i] = Math.min(1, open[i] + dt * 8);
        const dx = lx - ox, dy = ly - oy;
        const far = Math.sqrt(dx * dx + dy * dy) + 1;
        const pull = (Math.min(1.9, far / pullOf) * pullBy) / far;
        ax = dx * pull;
        ay = dy * pull;
        // It turns with the birds nearby and keeps its distance. Half of the flock looks round at each step, the other half
        // at the next, which nobody can see and halves the work.
        if ((i & 1) === turn) {
          const fx = ox / CELL, fy = oy / CELL;
          const gx = Math.floor(fx) + 4, gy = Math.floor(fy) + 4;
          const sideX = fx - Math.floor(fx) > 0.5 ? 1 : -1, sideY = fy - Math.floor(fy) > 0.5 ? 1 : -1;
          let seen = 0, sx = 0, sy = 0, qx = 0, qy = 0;
          for (let r = 0; r < 4; r++) {
            const cx = gx + (r & 1) * sideX, cy = gy + (r >> 1) * sideY;
            if (cx < 0 || cy < 0 || cx >= columns || cy >= rows) continue;
            for (let j = cells[cx + cy * columns], n = 0; j >= 0 && n < 4; j = next[j], n++) {
              if (j === i) continue;
              seen++;
              sx += vx[j];
              sy += vy[j];
              const ex = ox - x[j], ey = oy - y[j];
              const near = ex * ex + ey * ey;
              if (near < 640) {
                const push = 5200 / (near + 12);
                qx += ex * push;
                qy += ey * push;
              }
            }
          }
          if (seen) {
            qx += (sx / seen - vx[i]) * 2.6;
            qy += (sy / seen - vy[i]) * 2.6;
          }
          nx[i] = qx;
          ny[i] = qy;
        }
        ax += nx[i] + Math.sin(oy * 0.011 + t * 2.1 + deep[i] * 5) * 210 * brisk;
        ay += ny[i] + Math.cos(ox * 0.009 - t * 1.7 + deep[i] * 4) * 210 * brisk;
        const wall = narrow ? 70 : 40;
        if (ox < wall) ax += (wall - ox) * 34;
        if (ox > W - wall && t > 1.6) ax -= Math.min(90, ox - W + wall) * (narrow ? 30 : 6);
      }
      // round the text, not across it: the closer, the stronger. And not out through the top
      if (alone[i]) {
        // it never gets far enough to reach the text
      } else if (narrow) {
        const into = (words.bottom + 34 - oy) / 34;
        if (into > 0) ay += Math.min(3, into) * 900;
      } else {
        const inX = (words.right + 130 - ox) / 130, inY = (words.bottom + 110 - oy) / 110;
        if (inX > 0 && inY > 0) {
          const push = Math.min(1.6, inX) * Math.min(1.6, inY);
          ay += push * 1500;
          if (!landing) ax += push * 700;
        }
      }
      if (oy < 90) ay += (90 - oy) * 16;

      let ux = vx[i] + ax * dt, uy = vy[i] + ay * dt;
      const speed = Math.sqrt(ux * ux + uy * uy) + 0.01;
      const cap = landing ? fast : most;
      const keep = speed > cap ? cap / speed : !landing && !alone[i] && speed < least ? least / speed : 1;
      ux *= keep;
      uy *= keep;
      vx[i] = ux;
      vy[i] = uy;
      x[i] = ox + ux * dt;
      y[i] = oy + uy * dt;
      // it looks where it flies, and takes a moment to turn
      const quick = 0.3 / (speed * keep);
      const dc = c[i] * 0.7 + ux * quick, ds = s[i] * 0.7 + uy * quick;
      const long = 1 / (Math.sqrt(dc * dc + ds * ds) || 1);
      c[i] = dc * long;
      s[i] = ds * long;
    }
  };

  // ---- the drawing

  const send = () => {
    for (let i = 0, o = 0; i < count; i++) {
      out[o++] = px[i];
      out[o++] = py[i];
      out[o++] = x[i];
      out[o++] = y[i];
      out[o++] = c[i];
      out[o++] = s[i];
      out[o++] = open[i];
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, moving);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, out);
  };
  const pointer = { x: 0, y: 0, atX: 0, atY: 0, over: false, moved: false };
  const draw = (between: number) => {
    gl.uniform4f(time, between, clock + (between - 1) * STEP, size, calm ? 0 : (performance.now() - born) / 1000);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, count);
  };

  const born = performance.now();
  let running = false;
  let last = 0;
  let owed = 0; // time that has passed and has not been flown yet
  const frame = (now: number) => {
    if (!running) return;
    const passed = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    if (pointer.moved) {
      pass(pointer.x, pointer.y, pointer.atX, pointer.atY);
      pointer.x = pointer.atX;
      pointer.y = pointer.atY;
      pointer.moved = false;
    }
    if (flying) {
      owed += passed * rate;
      let stepped = false;
      for (; owed >= STEP; owed -= STEP) {
        step();
        stepped = true;
      }
      if (stepped) send();
    }
    draw(flying ? owed / STEP : 1);
    if (!flying) {
      rate = 1;
      owed = 0;
    }
    requestAnimationFrame(frame);
  };
  const wake = () => {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  };

  settle();
  perch();
  draw(1);

  if (!calm) {
    // They are on their way as soon as the letters come into view, each time. Only a quick scroll off and back shows the name
    // as it was.
    let gone = -Infinity;
    let seen = false;
    let nap = 0;
    const idle = () => {
      stir();
      wake();
      nap = window.setTimeout(idle, 220 + Math.random() * 520);
    };
    new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio > 0.25 && !seen) {
        seen = true;
        if (performance.now() - gone > 1500 || gone === -Infinity) arrive();
        wake();
        clearTimeout(nap);
        nap = window.setTimeout(idle, 5000);
      } else if (!entry.isIntersecting && seen) {
        seen = false;
        gone = performance.now();
        running = false;
        clearTimeout(nap);
        pointer.over = pointer.moved = false;
        perch();
        draw(1);
      } else if (!seen && gone === -Infinity) {
        gl.clear(gl.COLOR_BUFFER_BIT); // nothing to see until they come
      }
    }, { threshold: [0, 0.05, 0.25] }).observe(name);

    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      addEventListener('pointermove', (event) => {
        if (!seen || event.pointerType !== 'mouse') return;
        const box = canvas.getBoundingClientRect();
        const atX = event.clientX - box.left, atY = event.clientY - box.top;
        const over = atY > top - reach() && atY < H && atX > 0 && atX < W;
        if (over) {
          if (!pointer.over) (pointer.x = atX), (pointer.y = atY); // it starts where it comes in, not where it last left
          pointer.atX = atX;
          pointer.atY = atY;
          pointer.moved = true;
          wake();
        }
        pointer.over = over;
      }, { passive: true });
    }
    end.addEventListener('click', (event) => {
      if ((event.target as Element).closest('a, button')) return;
      const box = canvas.getBoundingClientRect();
      if (event.clientY - box.top < top) return;
      rise(event.clientX - box.left, event.clientY - box.top);
      wake();
    });
  }
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    paint();
    draw(1);
  });
  let resized = 0;
  new ResizeObserver(() => {
    clearTimeout(resized);
    resized = window.setTimeout(() => {
      const box = end.getBoundingClientRect();
      if (Math.abs(box.width - W) < 1 && Math.abs(box.height - H) < 2) return;
      settle();
      perch();
      draw(1);
    }, 160);
  }).observe(end);
  canvas.addEventListener('webglcontextlost', () => {
    running = false;
    end.classList.add('still');
  });
};

// The graphics card gets its instructions ready in the background, so that scrolling doesn't wait for it.
if (end && canvas && name && outline && gl) {
  const program = gl.createProgram()!;
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  const later = gl.getExtension('KHR_parallel_shader_compile');
  const ready = () => {
    if (later && !gl.getProgramParameter(program, later.COMPLETION_STATUS_KHR)) return void setTimeout(ready, 20);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) start(end, canvas, name, outline, gl, program);
    else end.classList.add('still');
  };
  ready();
} else end?.classList.add('still');

export {};
