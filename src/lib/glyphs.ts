/* ---------------------------------------------------------------------------
   Dot-matrix programs. Each one draws a single idea from the work: a race for
   one seat, a log that only grows, a check that stays shut. <Matrix> owns the
   canvas; a program just lights cells for a given time `t` in seconds, and is
   a pure function of it, so any frame can be drawn cold for reduced motion.
   ------------------------------------------------------------------------- */

export class Frame {
  readonly v: Float32Array;
  readonly hot: Uint8Array;

  constructor(readonly cols: number, readonly rows: number) {
    this.v = new Float32Array(cols * rows);
    this.hot = new Uint8Array(cols * rows);
  }

  clear() {
    this.v.fill(0);
    this.hot.fill(0);
  }

  /** light a cell; the brightest write wins, and red always shows */
  set(x: number, y: number, v = 1, hot = false) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    if (cx < 0 || cy < 0 || cx >= this.cols || cy >= this.rows) return;
    const i = cy * this.cols + cx;
    if (v > this.v[i]) this.v[i] = v;
    if (hot) this.hot[i] = 1;
  }
}

export type Glyph = (f: Frame, t: number) => void;

const TAU = Math.PI * 2;

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (n: number) => {
  const k = clamp(n);
  return k * k * (3 - 2 * k);
};

/** Fifty people click Join on one last seat; exactly one gets it. */
const race: Glyph = (f, t) => {
  const length = 5;
  const round = Math.floor(t / length);
  const p = (t % length) / length;
  const go = smooth(p / 0.42);
  const back = smooth((p - 0.5) / 0.4);
  const seatX = f.cols - 7;
  const seatY = f.rows >> 1;
  const winner = Math.floor(hash(round) * 50);

  for (let i = 0; i < 50; i++) {
    const x0 = hash(i + 3) * f.cols * 0.42;
    const y0 = hash(i * 7 + 1) * (f.rows - 1);
    if (i === winner) {
      f.set(lerp(x0, seatX, go), lerp(y0, seatY, go), 1, p > 0.42);
      continue;
    }
    // everyone else is turned away outside the seat
    const angle = (0.5 + hash(i * 13)) * Math.PI;
    const stop = 5 + hash(i * 5) * 5;
    const x1 = seatX + Math.cos(angle) * stop;
    const y1 = seatY + Math.sin(angle) * stop * 0.8;
    f.set(
      lerp(lerp(x0, x1, go), x0, back),
      lerp(lerp(y0, y1, go), y0, back),
      0.8 - 0.35 * smooth((p - 0.42) / 0.1)
    );
  }

  const taken = p > 0.42;
  for (let d = -2; d <= 2; d++) {
    for (const s of [-2, 2]) {
      if (Math.abs(d) === 2) continue;
      f.set(seatX + d, seatY + s, 1, taken);
      f.set(seatX + s, seatY + d, 1, taken);
    }
  }
};

/** Rows are written once, at the head, and never touched again. */
const append: Glyph = (f, t) => {
  const width = f.cols - 2;
  const lines = Math.floor(f.rows / 2);
  // opens with a page of history already written
  const cell = Math.floor(t * 20) + Math.floor(lines * 0.6) * width;
  const head = Math.floor(cell / width);
  const top = Math.max(0, head - lines + 1);

  for (let row = 0; row < lines; row++) {
    const line = top + row;
    if (line > head) break;
    const end = line === head ? cell % width : width - 1;
    for (let x = 0; x <= end; x++) {
      const gap = x > 1 && hash(line * 31 + (x >> 1)) > 0.72;
      if (!gap) f.set(x + 1, row * 2 + 1, x < 2 ? 1 : 0.62);
    }
    if (line === head) f.set(end + 1, row * 2 + 1, 1, true);
  }
};

/** Noise from the model on the left; a rule in the middle; order on the right. */
const gate: Glyph = (f, t) => {
  const wall = Math.round(f.cols * 0.44);
  const lanes = [0.25, 0.5, 0.75].map((k) => Math.round(k * (f.rows - 1)));

  const tick = Math.floor(t * 7);
  for (let i = 0; i < f.cols * f.rows * 0.11; i++) {
    const seed = i * 3 + ((tick + i) >> 3) * 97;
    f.set(hash(seed) * (wall - 3), hash(seed + 1) * (f.rows - 1), 0.3 + hash(seed + 2) * 0.6);
  }

  for (let y = 0; y < f.rows; y++) if (!lanes.includes(y)) f.set(wall, y, 1);

  lanes.forEach((y, lane) => {
    for (let x = wall; x < f.cols; x++) {
      const phase = Math.floor(x - t * 8 + lane * 2);
      if (((phase % 5) + 5) % 5 < 2) f.set(x, y, 1, lane === 1);
    }
  });
};

/** The door is shut by default, and opens only for what is permitted. */
const failclosed: Glyph = (f, t) => {
  const length = 1.7;
  const n = Math.floor(t / length);
  const p = (t % length) / length;
  const allowed = n % 4 === 3;
  const wall = Math.round(f.cols * 0.62);
  const mid = f.rows >> 1;
  const open = allowed && p > 0.34 && p < 0.86;

  for (let y = 0; y < f.rows; y++) {
    if (open && Math.abs(y - mid) <= 2) continue;
    f.set(wall, y, 1, true);
    f.set(wall + 1, y, 0.5, true);
  }

  if (allowed) {
    const x = lerp(-3, f.cols + 3, p);
    for (let dx = 0; dx < 3; dx++)
      for (let dy = -1; dy <= 1; dy++) f.set(x + dx, mid + dy, 1);
    return;
  }

  const hit = 0.55;
  if (p < hit) {
    const x = lerp(-3, wall - 3, p / hit);
    for (let dx = 0; dx < 3; dx++)
      for (let dy = -1; dy <= 1; dy++) f.set(x + dx, mid + dy, 0.9);
  } else {
    // stopped: scatters back the way it came
    const k = (p - hit) / (1 - hit);
    for (let i = 0; i < 14; i++) {
      const a = (0.5 + hash(i + n * 17)) * Math.PI;
      const r = k * (4 + hash(i * 3) * 9);
      f.set(wall - 2 + Math.cos(a) * r, mid + Math.sin(a) * r, 0.9 * (1 - k));
    }
  }
};

/** A camera pulse trace, swept left to right like a bedside monitor. */
const pulse: Glyph = (f, t) => {
  const base = f.rows * 0.68;
  const beat = 26;
  const bump = (k: number, at: number, w: number) => Math.exp(-(((k - at) / w) ** 2));
  const wave = (x: number) => {
    const k = (((x % beat) + beat) % beat) / beat;
    return base - f.rows * (0.56 * bump(k, 0.32, 0.075) + 0.2 * bump(k, 0.58, 0.1));
  };

  const at = Math.floor(t * 22);
  const head = at % f.cols;
  for (let x = 0; x < f.cols; x++) {
    const behind = (head - x + f.cols) % f.cols;
    if (behind > f.cols - 6) continue; // the blank just ahead of the sweep
    const s = at - behind;
    const y = wave(s);
    const prev = wave(s - 1);
    const v = behind === 0 ? 1 : 0.9 - 0.55 * (behind / f.cols);
    const lo = Math.round(Math.min(y, prev));
    const hi = Math.round(Math.max(y, prev));
    for (let yy = lo; yy <= hi; yy++) f.set(x, yy, v, behind < 3);
  }
};

/** Golder: a file is cut into pieces, scrambled, and exists once committed. */
const chunks: Glyph = (f, t) => {
  const length = 8;
  const p = (t % length) / length;
  const w = 5;
  const h = 4;
  const colsOf = 2;
  const rowsOf = Math.max(3, Math.floor((f.rows - 6) / (h + 1)));
  const total = colsOf * rowsOf;
  const top = Math.floor((f.rows - rowsOf * (h + 1) + 1) / 2);
  const key = Math.round(f.cols * 0.5);
  const committed = p > 0.8;
  const tick = Math.floor(t * 9);

  for (let y = 1; y < f.rows - 1; y += 2) f.set(key, y, 0.7);

  for (let i = 0; i < total; i++) {
    const c = i % colsOf;
    const r = Math.floor(i / colsOf);
    const x0 = 3 + c * (w + 1);
    const y0 = top + r * (h + 1);
    const x1 = f.cols - 3 - (colsOf - c) * (w + 1);
    const k = smooth((p - 0.08 - (i / total) * 0.44) / 0.24);
    const x = lerp(x0, x1, k);

    for (let dx = 0; dx < w; dx++) {
      for (let dy = 0; dy < h; dy++) {
        const past = x + dx > key;
        const noise = hash(i * 91 + dx * 7 + dy * 13 + (k < 1 ? tick : 0));
        const v = !past ? 0.95 : committed ? 0.95 : noise > 0.45 ? 0.6 : 0.12;
        f.set(x + dx, y0 + dy, v);
      }
    }
  }

  // the commit record
  const y = top + rowsOf * (h + 1);
  if (p > 0.76) {
    const n = Math.floor(clamp((p - 0.76) / 0.05) * (colsOf * (w + 1) - 1));
    for (let d = 0; d < n; d++) f.set(f.cols - 3 - colsOf * (w + 1) + d, Math.min(y, f.rows - 1), 1, true);
  }
};

/** Amazon ML: millions of candidates, blocked, retrieved, then paired. */
const funnel: Glyph = (f, t) => {
  const c1 = Math.round(f.cols / 3);
  const c2 = Math.round((f.cols * 2) / 3);
  const lanes = 5;

  for (let i = 0; i < f.cols * f.rows * 0.3; i++) {
    const x = ((hash(i) + t * (0.05 + hash(i * 3) * 0.03)) % 1) * f.cols;
    const s = hash(i * 17);
    if ((x > c1 && s > 0.3) || (x > c2 && s > 0.075)) continue;
    const raw = hash(i * 29) * (f.rows - 1);
    const lane = ((i % lanes) + 0.5) / lanes;
    const y = lerp(raw, Math.round(lane * (f.rows - 1)), smooth((x - c1) / (c2 - c1)));
    const matched = x > c2 + 1;
    f.set(x, y, matched ? 1 : x > c1 ? 0.75 : 0.42, matched);
    if (matched) f.set(x + 2, y, 1);
  }

  for (let y = 0; y < f.rows; y += 2) {
    f.set(c1, y, 0.85);
    f.set(c2, y, 0.85);
  }
};

/** 290 dots, one per hundred teams. Rank 344 is in the fourth. */
const rank: Glyph = (f, t) => {
  const sweep = ((t * 0.35) % 1.6) * (f.cols + f.rows);
  for (let y = 0; y < f.rows; y++) {
    for (let x = 0; x < f.cols; x++) {
      const i = y * f.cols + x;
      const wave = Math.max(0, 1 - Math.abs(x + y - sweep) / 4);
      f.set(x, y, i === 3 ? 1 : 0.2 + wave * 0.45, i === 3);
    }
  }
};

/** The current minute, one dot per second. */
const seconds: Glyph = (f) => {
  const now = new Date().getSeconds();
  for (let i = 0; i < f.cols * f.rows; i++) {
    if (i <= now) f.set(i % f.cols, Math.floor(i / f.cols), i === now ? 1 : 0.6, i === now);
  }
};

/** Contact: a ring that keeps calling out. */
const signal: Glyph = (f, t) => {
  const cx = (f.cols - 1) / 2;
  const cy = (f.rows - 1) / 2;
  const reach = Math.hypot(cx, cy);
  for (let y = 0; y < f.rows; y++) {
    for (let x = 0; x < f.cols; x++) {
      const r = Math.hypot(x - cx, y - cy);
      const k = Math.sin((r / 5 - t * 0.55) * TAU);
      if (k > 0.55) f.set(x, y, (k - 0.55) * 2 * (1 - r / reach));
      if (r < 1.6) f.set(x, y, 1, true);
    }
  }
};

export const glyphs = {
  race,
  append,
  gate,
  failclosed,
  pulse,
  chunks,
  funnel,
  rank,
  seconds,
  signal,
};

export type GlyphName = keyof typeof glyphs;
