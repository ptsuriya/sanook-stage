/* photographers: n fixes the look, on makes the flash fire now and then */
import { disc, limb, twinkle } from '../primitives.js';
import { chance } from '../../lib/math.js';

export const cameraman = (x, X, Y, h, n, now, dir) => {
  const c = ['#241a2e', '#2f2340', '#1d2433'][((n % 3) + 3) % 3];
  x.fillStyle = c;
  x.beginPath();
  x.roundRect(X - h * 0.24, Y - h * 0.52, h * 0.48, h * 0.6, h * 0.14);
  x.fill();
  disc(x, X, Y - h * 0.68, h * 0.17, ['#c98f63', '#e0b08a', '#a8744c'][((n % 3) + 3) % 3]);
  x.fillStyle = ['#15101a', '#4a2a1a', '#0f1420'][(((n * 7) % 3) + 3) % 3];
  x.beginPath();
  x.arc(X, Y - h * 0.72, h * 0.175, Math.PI, 0);
  x.fill();
  const cxm = X + dir * h * 0.13,
    cy = Y - h * 0.64;
  limb(
    x,
    [
      [X + dir * h * 0.2, Y - h * 0.38],
      [cxm + dir * h * 0.1, cy + h * 0.08],
    ],
    h * 0.1,
    c,
  );
  x.fillStyle = '#0c0a10';
  x.beginPath();
  x.roundRect(cxm - h * 0.13, cy - h * 0.09, h * 0.26, h * 0.19, h * 0.03);
  x.fill();
  disc(x, cxm + dir * h * 0.14, cy, h * 0.08, '#3a3f4a');
  disc(x, cxm + dir * h * 0.16, cy, h * 0.045, '#8fd8f5');
  const t = now / 110 + n * 3.7,
    f = chance(Math.floor(t) * 13 + n * 31);
  if (f > 0.9) {
    const a = 1 - (t % 1);
    disc(x, cxm, cy - h * 0.13, h * (0.5 + 0.3 * a), `rgba(255,255,255,${(0.28 * a).toFixed(2)})`);
    twinkle(x, cxm, cy - h * 0.13, h * (0.55 + 0.35 * a), `rgba(255,255,255,${(0.95 * a).toFixed(2)})`);
  }
};
