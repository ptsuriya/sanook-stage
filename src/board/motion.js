/* Boxes travelling over the board, with the Web Animations API. Each function resolves when everything has landed. */
import { hit, roll, tone, whoosh } from '../audio/engine.js';
import { rnd } from '../lib/math.js';
import { wait } from '../lib/time.js';

const tilesOf = (board) => [...board.querySelectorAll('.tile')];
export const tilePlaces = (board) => tilesOf(board).map((t) => t.getBoundingClientRect());
/** After the split view was switched: opened ones slide down one after another, then the rest spreads out and grows. */
export async function travel(board, before, plates, splitting) {
  const tiles = tilesOf(board).map((el, i) => ({ el, from: before[i], open: plates[i].open }));
  const open = tiles.filter((t) => t.open);
  const closed = tiles.filter((t) => !t.open);
  const [first, rest] = splitting ? [open, closed] : [closed, open];
  let end = 0;
  const fly = (list, delay, step, up) =>
    list.forEach(({ el, from, open: isOpen }, k) => {
      const to = el.getBoundingClientRect();
      const [dx, dy, q] = [from.x - to.x, from.y - to.y, from.width / to.width];
      const start = delay + k * step;
      const turn = (k % 2 ? 1 : -1) * 4;
      end = Math.max(end, start + 620);
      Object.assign(el.style, { zIndex: 2, transformOrigin: '0 0' });
      el.animate(
        [
          { transform: `translate(${dx}px,${dy}px) scale(${q})` },
          {
            transform: `translate(${dx * 0.45}px,${dy * 0.45 - up}px) scale(${((1 + q) / 2) * 1.06}) rotate(${turn}deg)`,
            offset: 0.45,
          },
          { transform: 'none' },
        ],
        { duration: 620, delay: start, easing: 'cubic-bezier(.35,0,.25,1)', fill: 'backwards' },
      );
      setTimeout(() => hit(0.32, splitting === isOpen ? 700 : 1300, 0.06), start + (splitting ? 430 : 60));
    });
  const step = Math.min(38, 420 / Math.max(1, first.length));
  fly(first, 0, step, splitting ? -10 : 26);
  fly(
    rest,
    Math.min(420, first.length * step * 0.7 + 120),
    Math.min(22, 260 / Math.max(1, rest.length)),
    splitting ? 22 : 0,
  );
  whoosh();
  await wait(end + 30);
  tiles.forEach(({ el }) => Object.assign(el.style, { zIndex: '', transformOrigin: '' }));
  if (splitting) [784, 988, 1319].forEach((f, k) => tone(f, k * 0.07, 0.22, 0.07, 'sine'));
}
const toPile = (el, centre) => {
  const b = el.getBoundingClientRect();
  const [dx, dy] = [
    centre.x - b.x - b.width / 2 + rnd(-60, 60),
    centre.y - b.y - b.height / 2 + rnd(-34, 34),
  ];
  return { transform: `translate(${dx}px,${dy}px) rotate(${rnd(-28, 28)}deg)` };
};
const centreOf = (board) => {
  const b = board.getBoundingClientRect();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
};
/** Closed boxes gather in a pile, swap() changes who is where, and they go back to their places. */
export async function shuffleOnBoard(board, plates, swap) {
  const closed = tilesOf(board).filter((_, i) => !plates[i].open);
  const centre = centreOf(board);
  const away = closed.map((el, i) => {
    el.style.zIndex = 3;
    const timing = { duration: 480, delay: i * 9, easing: 'cubic-bezier(.5,0,.7,.4)', fill: 'forwards' };
    return el.animate([{ transform: 'none' }, toPile(el, centre)], timing);
  });
  roll(0.25);
  await wait(520 + closed.length * 9);
  for (let k = 0; k < 3; k++) {
    hit(0.5, 500 + k * 250, 0.12);
    await wait(110);
  }
  swap();
  away.forEach((animation) => animation.cancel());
  closed.forEach((el, i) => {
    const timing = { duration: 520, delay: i * 16, easing: 'cubic-bezier(.2,.9,.3,1.15)', fill: 'backwards' };
    el.animate([toPile(el, centre), { transform: 'none' }], timing);
  });
  await wait(540 + closed.length * 16);
  closed.forEach((el) => (el.style.zIndex = ''));
  roll(0);
}
