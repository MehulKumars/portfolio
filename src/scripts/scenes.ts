// What the squares on both sides of the page draw. One scene per project, picked by the `scene` written
// on it in src/data/site.ts.
//
// The content sits in the middle of the page, so a scene never draws there. It gets two strips, one per side:
//   u      columns away from the content, 0 is the column next to it
//   row    rows from the top of the window
//   side   0 for the left strip, 1 for the right
//   wide, tall   the size of a strip, in squares
//   t      seconds
// `at` answers how brightly a square is lit, 0 to 1, and leaves its colour in `ink`.

export type Colour = [number, number, number];
export type Strip = { wide: number; tall: number; year: number[] };
export type Scene = {
  step?: (t: number, strip: Strip) => void;
  at: (u: number, row: number, side: number, t: number, strip: Strip) => number;
};

export let ink: Colour = [247, 177, 60];
const use = (colour: Colour, level: number) => ((ink = colour), level);

const gold: Colour = [247, 177, 60];
export const white: Colour = [226, 230, 255];
const blue: Colour = [122, 140, 255];
const mint: Colour = [74, 222, 170];
const coral: Colour = [250, 104, 108];
const rose: Colour = [250, 148, 178];
const violet: Colour = [170, 128, 250];
const teal: Colour = [22, 176, 160];
const orange: Colour = [246, 108, 62];

// the same three numbers always give the same answer between 0 and 1
export const chance = (a: number, b = 0, c = 0) => {
  const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return n - Math.floor(n);
};
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const bump = (away: number, width: number) => Math.max(0, 1 - Math.abs(away) / width);

// My GitHub year, folded into columns of seven days, drifting upwards a week at a time.
const shades = [0, 0.17, 0.32, 0.5, 0.74];
const year: Scene = {
  at(u, row, side, t, { tall, year: days }) {
    const weeks = Math.floor(days.length / 7);
    if (!weeks) return 0;
    const block = Math.floor(u / 7);
    const week = (row + Math.floor(t / 1.6) + block * tall + side * 26) % weeks;
    const level = shades[days[week * 7 + (u % 7)] ?? 0];
    const breath = 0.82 + 0.18 * Math.sin(t * 0.9 + chance(u, row, side) * 6.3);
    return use(gold, level * breath);
  },
};

// Platform Zero: two rows of bars put themselves in order, one comparison at a time.
const bars: { list: number[]; i: number; j: number; done: number; wide: number }[] = [];
let sortClock = 0;
const shuffle = (wide: number, seed: number) => {
  const list = Array.from({ length: wide }, (_, i) => (i + 1) / wide);
  for (let i = wide - 1; i > 0; i--) {
    const j = Math.floor(chance(i, seed, 3) * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return { list, i: 0, j: 0, done: 0, wide };
};
const sort: Scene = {
  step(t, { wide }) {
    for (const side of [0, 1]) if (bars[side]?.wide !== wide) bars[side] = shuffle(wide, side + 1);
    const every = Math.min(0.24, 7 / (wide * wide));
    if (t - sortClock < every) return;
    sortClock = t;
    for (const side of [0, 1]) {
      const b = bars[side];
      if (b.done) {
        if (t - b.done > 2.6) bars[side] = shuffle(wide, t + side);
        continue;
      }
      if (b.list[b.j] < b.list[b.j + 1]) [b.list[b.j], b.list[b.j + 1]] = [b.list[b.j + 1], b.list[b.j]];
      if (++b.j >= wide - 1 - b.i) (b.j = 0), b.i++;
      if (b.i >= wide - 1) b.done = t;
    }
  },
  at(u, row, side, t, { tall }) {
    const b = bars[side];
    if (!b) return 0;
    const top = tall - 1 - Math.round(b.list[u] * tall * 0.72);
    if (row < top) return 0;
    const fade = 1 - ((row - top) / tall) * 0.9;
    if (!b.done && (u === b.j || u === b.j + 1)) return use(white, 0.85 * fade);
    if (b.done) return use(gold, (0.42 + 0.5 * bump(t - b.done - u * 0.05 - 0.2, 0.35)) * fade);
    return use(gold, 0.42 * fade);
  },
};

// Screenshelf: a wall of little screenshots, and a search that finds one of them.
const covers = [violet, orange, teal, blue, gold, rose];
const shelf: Scene = {
  at(u, row, side, t) {
    const x = Math.floor(u / 4);
    const y = Math.floor(row / 6);
    if (u % 4 === 3 || row % 6 === 5) return 0;
    const colour = covers[Math.floor(chance(x, y, side + 5) * covers.length)];
    const round = Math.floor(t / 2.8);
    const into = t - round * 2.8;
    const found = chance(x + 1, y + 1, round * 2 + side) > 0.86;
    const search = ease(into / 0.5) * (1 - ease((into - 2.2) / 0.5));
    const rest = row % 6 === 0 ? 0.32 : 0.2;
    return use(colour, found ? rest + (0.9 - rest) * search : rest * (1 - 0.6 * search));
  },
};

// Awesome Resume Templates: plain pages turn over into every colour there is, in waves.
const sheets: Colour[] = [teal, [236, 72, 132], [214, 40, 58], [240, 200, 60], [132, 92, 236], [52, 84, 230], rose, orange, mint];
const flips: Scene = {
  at(u, row, side, t) {
    const x = Math.floor(u / 3);
    const y = Math.floor(row / 2);
    const when = t / 3.4 - (x * 0.09 + y * 0.034 + chance(x, y, side) * 0.05);
    const turn = Math.floor(when);
    const into = when - turn;
    const colour = sheets[Math.floor(chance(x + turn * 3, y, side + 2) * sheets.length)];
    if (into < 0.07) return use(white, 0.9 * (1 - into / 0.07));
    return use(colour, 0.52 * ease((into - 0.05) / 0.08) * (0.75 + 0.25 * chance(x, y, turn)));
  },
};

// Wearable Freedom: calls run along their lines, out to the device you chose.
const routes: Scene = {
  at(u, row, side, t, { wide, tall }) {
    const lanes = Math.max(2, Math.min(3, Math.floor(wide / 3)));
    let best = 0;
    let colour = coral;
    for (let lane = 0; lane < lanes; lane++) {
      const trunk = lane * 2;
      const turn = Math.round(tall * (0.2 + 0.26 * lane + 0.12 * side));
      const end = wide - 2;
      const length = tall - turn + (end - trunk);
      let along = -1;
      if (u === trunk && row >= turn) along = tall - row;
      else if (row === turn && u >= trunk && u <= end) along = tall - turn + (u - trunk);
      const node = u >= end && u <= end + 1 && Math.abs(row - turn) <= 1;
      if (along < 0 && !node) continue;
      const pace = 13;
      const call = (t * pace + lane * 17 + side * 9) % (length + 16);
      const behind = call - along;
      const arrived = Math.max(0, 1 - Math.max(0, call - length) / 16) * (call >= length ? 1 : 0);
      const level = node ? 0.42 + 0.55 * arrived : 0.24 + (behind >= 0 && behind < 8 ? 0.72 * (1 - behind / 8) : 0);
      if (level > best) (best = level), (colour = [coral, mint, violet][lane]);
    }
    return use(colour, best);
  },
};

// skillaudit: a scan runs down lines of code and the bad ones light up red.
const scan: Scene = {
  at(u, row, side, t, { wide, tall }) {
    const pass = 5.2;
    const round = Math.floor(t / pass);
    const line = ((t % pass) / pass) * (tall + 14) - 4;
    const indent = Math.floor(chance(row, side) * 3);
    const long = indent + 2 + Math.floor(chance(row, side, 1) * wide);
    const text = row % 5 !== 4 && u >= indent && u < long && chance(u, row, side) > 0.14;
    const past = line - row;
    if (Math.abs(past) < 0.8) return use(white, 0.7);
    if (!text) return past > 0 && past < 4 ? use(blue, 0.16 * (1 - past / 4)) : 0;
    const bad = chance(row, side, 9 + round) > 0.84;
    if (bad && past > 0) return use(coral, 0.92 - 0.4 * Math.min(1, past / tall));
    return use(blue, 0.2 + (past > 0 ? 0.3 * Math.max(0, 1 - past / 7) : 0));
  },
};

// Overheard: a conversation keeps arriving, replies set in under what they answer.
const threads: Scene = {
  at(u, row, side, t, { wide }) {
    const line = row + Math.floor(t * 1.5);
    const part = line % 4;
    const post = Math.floor(line / 4);
    if (part === 3) return 0;
    const depth = [0, 1, 2, 1, 0][post % 5];
    const start = depth;
    const long = start + 2 + Math.floor(chance(post, part, side) * (wide - 2 - depth));
    if (u < start || u >= long) return 0;
    const quote = chance(post, side, 4) > 0.8;
    if (part === 0) return use(quote ? gold : mint, u === start ? 0.8 : 0.36);
    return use(quote ? gold : white, quote ? 0.62 : 0.2);
  },
};

// Boardlift: chalk is written on the board, then wiped off.
const chalks = [white, white, gold, coral, white];
const chalk: Scene = {
  at(u, row, side, t, { wide, tall }) {
    const pass = 7;
    const into = (t + side * 1.2) % pass;
    const line = Math.floor(row / 5);
    const seed = line + side * 31 + Math.floor((t + side * 1.2) / pass) * 7;
    const y = 2 + Math.round(1.3 * Math.sin(u * 1.45 + chance(seed) * 6) * chance(seed, 2));
    const wiped = (into - 5.2) * tall * 0.75;
    if (row < wiped) return row > wiped - 2 ? use(white, 0.34) : 0;
    const written = (into - line * 0.32) * wide * 1.3;
    const long = wide * (0.55 + 0.45 * chance(seed, 5));
    if (row % 5 !== y || u > written || u > long) return 0;
    return use(chalks[Math.floor(chance(seed, 8) * chalks.length)], u > written - 1.4 ? 1 : 0.55);
  },
};

// TopBar: the machine's meters.
const meters: Scene = {
  at(u, row, side, t, { wide, tall }) {
    const meter = Math.floor(row / 3);
    if (row % 3 === 2 || row > tall) return 0;
    const load = 0.5 + 0.3 * Math.sin(t * (0.5 + chance(meter, side)) + meter) + 0.2 * Math.sin(t * 2.3 + meter * 2.1);
    const colour = [blue, violet, mint, gold][meter % 4];
    return use(colour, u < load * wide ? 0.55 : 0.09);
  },
};

// Hyprland dotfiles: petals from the wallpaper.
let drift = new Float32Array(0);
const petals: Scene = {
  step(t, { wide, tall }) {
    if (drift.length !== wide * tall * 2) drift = new Float32Array(wide * tall * 2);
    drift.fill(0);
    const many = Math.max(8, Math.round(wide * 1.3));
    for (const side of [0, 1]) {
      for (let i = 0; i < many; i++) {
        const pace = 2.4 + 3 * chance(i, side, 1);
        const y = ((t * pace + chance(i, side, 2) * (tall + 6)) % (tall + 6)) - 3;
        const x = chance(i, side, 3) * wide + 1.8 * Math.sin(t * 0.7 + i * 1.9);
        const size = 0.9 + chance(i, side, 4);
        for (let row = Math.max(0, Math.floor(y - 3)); row <= Math.min(tall - 1, y + 3); row++) {
          for (let u = Math.max(0, Math.floor(x - 2)); u <= Math.min(wide - 1, x + 2); u++) {
            const near = 1 - Math.hypot(u - x, (row - y) * 0.8) / size;
            const at = (side * tall + row) * wide + u;
            if (near > drift[at]) drift[at] = near;
          }
        }
      }
    }
  },
  at(u, row, side, _t, { wide, tall }) {
    return use(rose, Math.min(0.85, (drift[(side * tall + row) * wide + u] || 0) * 1.5));
  },
};

// The games: plates go round on Sushi Loop's belt, down one side of the page and up the other.
const dishes = [coral, mint, rose, orange, white, violet];
const belt: Scene = {
  at(u, row, side, t, { wide }) {
    const left = Math.max(1, Math.floor((wide - 3) / 2));
    const x = u - left;
    if (x === -1 || x === 3) return use(gold, 0.16);
    if (x < 0 || x > 3) return 0;
    const beat = Math.floor(t / 0.9);
    const moved = beat + ease(((t / 0.9) % 1) * 2.4);
    const place = side ? row + moved * 2 : row - moved * 2;
    const plate = Math.floor(place / 5);
    const part = place - plate * 5;
    if (part >= 3.2) return 0;
    const middle = x === 1 && part > 0.9 && part < 2.1;
    return use(middle ? white : dishes[Math.floor(chance(plate, side) * dishes.length)], middle ? 0.9 : 0.6);
  },
};

// Contact: a call going out from the middle.
const hello: Scene = {
  at(u, row, side, t, { tall }) {
    const away = Math.hypot(u + 3, (row - tall * 0.52) * 0.9);
    const wave = (((away - t * 5.5) % 9) + 9) % 9;
    return use(wave > 4.5 ? gold : blue, Math.pow(Math.max(0, 1 - Math.abs(wave - 6.5) / 2.2), 1.4) * Math.max(0.16, 0.95 - away / 34));
  },
};

export const scenes: Record<string, Scene> = { year, sort, shelf, flips, routes, scan, threads, chalk, meters, petals, belt, hello };
