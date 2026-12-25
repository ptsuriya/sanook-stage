/* Where a runner is at a moment of the race: 0 is the start and 1 the finish line. */
/* a hold slows someone right down for a while; they then make up the lost time, so their finishing time stays the same */
const held = (r, t) => {
  if (!r.hold) return t;
  const [h, d] = r.hold,
    c = Math.min(4, r.T - h - d - 0.4);
  return t < h ? t : t < h + d ? h : t < h + d + c ? h + ((t - h - d) * (d + c)) / c : t;
};

const rawPos = (r, t) => {
  t = held(r, t);
  const a = t / r.T,
    n = r.w.reduce((s, [k, o], i) => s + Math.sin(a * (5 + i * 4) * k + o), 0) / 3;
  let g = a * (1 - a) * 0.26 * n;
  for (const [h, c, w] of r.surge || [])
    g += h * Math.exp(-(((a - c) / w) ** 2)) * (1 - Math.exp(-a * 14)) * (1 - a ** 9);
  return a + g;
};

/* nobody ever stands still: every stretch is run at no less than SLOW times the average speed, and the faster stretches give up a little so
   that everyone still crosses the line exactly at their own time T */
const SLOW = 0.45;

const PATH = 160;

export const pathOf = (r) => {
  const key = [r.T, r.hold, r.surge].join();
  if (r.pathKey !== key) {
    r.pathKey = key;
    const m = SLOW / PATH,
      d = [];
    let was = rawPos(r, 0),
      sum = 0;
    for (let i = 1; i <= PATH; i++) {
      const p = rawPos(r, (r.T * i) / PATH),
        v = Math.max(0, p - was - m);
      d.push(v);
      sum += v;
      was = p;
    }
    const k = (1 - SLOW) / sum;
    let p = 0;
    r.path = [0, ...d.map((v) => (p += m + v * k))];
  }
  return r.path;
};

export const posAt = (r, t) => {
  if (t <= 0) return 0;
  if (t >= r.T) return 1 + (t - r.T) * 0.09;
  const p = r.live || pathOf(r),
    a = (t / r.T) * PATH,
    i = Math.min(PATH - 1, Math.floor(a));
  return p[i] + (p[i + 1] - p[i]) * (a - i);
};
