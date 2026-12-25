/* Small helpers shared by the drawings and the scenes. */
export const mix = (a, b, t) => a + (b - a) * t;

export const sm = (t, a = 0, b = 1) => {
  const v = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return v * v * (3 - 2 * v);
};

export const any = (a) => a[Math.floor(Math.random() * a.length)];

export const rnd = (a, b) => a + Math.random() * (b - a);

/* scenery behind the track; n is a stable index, so each tree or building keeps its look while it scrolls */
export const chance = (n) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

export const swing = (t) => 0.5 - 0.5 * Math.cos(t * Math.PI);

export const EASE = {
  io: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  lin: (t) => t,
  back: (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2,
  fall: (t) => t * t,
};
export const clamp01 = (v) => Math.max(0, Math.min(1, v));
