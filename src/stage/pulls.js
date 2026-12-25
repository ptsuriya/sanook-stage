/* moves are [how far out 0..1, travel ms, pause ms, jerk: one hostess wrenches it alone]. A plain box takes 2 to 5 tugs, soft or strong;
   a box with something special gets a short pull, so every box lasts about as long. The choice never depends on the prize. */
import { any, rnd } from '../lib/math.js';

const climb = (n, top = 0.78) =>
  Array.from({ length: n - 1 }, (_, k) => (top * (k + rnd(0.75, 1.1))) / (n - 1));

const PULL = {
  gentle: (n) => [...climb(n).map((p) => [p, rnd(500, 800), rnd(150, 400)]), [1, rnd(700, 1000), 0]],
  firm: (n) => [...climb(n).map((p) => [p, rnd(220, 340), rnd(350, 700)]), [1, rnd(320, 480), 0]],
  jerk: (n) => [...climb(n).map((p) => [p, rnd(130, 190), rnd(400, 800), true]), [1, rnd(260, 380), 0, true]],
  grow: (n) => [
    ...climb(n, 0.6).map((p, k) => [p, rnd(420, 560) - k * 90, rnd(300, 600), k > 1]),
    [1, rnd(240, 320), 0, true],
  ],
  stuck: (n) => [
    ...Array.from({ length: n - 1 }, (_, k) => [0.05 + k * 0.035, 170, rnd(450, 800), k % 2 === 0]),
    [1, rnd(280, 380), 0, true],
  ],
  tease: (n) => [
    ...Array.from({ length: n - 1 }, () => [
      [rnd(0.3, 0.62), rnd(320, 560), rnd(200, 420)],
      [rnd(0.04, 0.16), rnd(160, 260), rnd(200, 420)],
    ]).flat(),
    [1, rnd(320, 520), 0],
  ],
  hard: (n) => [...climb(n, 0.3).map((p) => [p, rnd(260, 380), rnd(350, 650)]), [1, 150, 0, 'all']],
};

/* full force at the end: she reels and only just stays up */
const evenOut = (m) => {
  const all = m.reduce((t, v) => t + v[1] + v[2], 0),
    f = Math.min(1.7, Math.max(3300, Math.min(5400, all)) / all);
  return m.map(([p, ms, hold, j]) => [p, j ? ms : ms * f, hold * f, j]);
};

export const pullFor = (ending, style) =>
  ending === 'clear'
    ? evenOut(PULL[style](2 + Math.floor(Math.random() * 4)))
    : ending.startsWith('fall')
      ? [
          [0.08, 240, rnd(350, 600)],
          [0.2, 200, rnd(400, 700)],
          [1, 130, 0, 'all'],
        ]
      : [
          [rnd(0.25, 0.45), rnd(200, 320), rnd(300, 500), Math.random() < 0.4],
          [1, rnd(320, 520), 0],
        ];
let lastStyle = '';
/** The pull never says anything about the prize: the style is random, and never the same twice in a row. */
export function nextPullStyle() {
  const styles = Object.keys(PULL).filter((n) => n !== lastStyle);
  if (styles.includes('hard')) styles.push('hard');
  lastStyle = any(styles);
  return lastStyle;
}
