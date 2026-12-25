/* The arms of the hostesses are drawn live as SVG, so that the elbows can bend. */
import { mix } from '../lib/math.js';

/* two-bone arm: the elbow always drops to the lower solution */
export const arm2 = (sx, sy, hx, hy, u, c, out, A = 62 * u, B = 58 * u) => {
  let dx = hx - sx,
    dy = hy - sy,
    d = Math.hypot(dx, dy) || 1;
  const m = Math.min(d, (A + B) * 0.995);
  hx = sx + (dx / d) * m;
  hy = sy + (dy / d) * m;
  d = Math.max(m, 8 * u);
  const q = (A * A - B * B + d * d) / (2 * d),
    h = Math.sqrt(Math.max(0, A * A - q * q)),
    ux = (hx - sx) / m,
    uy = (hy - sy) / m;
  let ex = sx + ux * q - uy * h,
    ey = sy + uy * q + ux * h;
  const ey2 = sy + uy * q - ux * h;
  if (out ? uy * h * out > 0 : ey2 > ey) {
    ex = sx + ux * q + uy * h;
    ey = ey2;
  }
  const f = (n) => n.toFixed(1),
    wx = mix(ex, hx, 0.8),
    wy = mix(ey, hy, 0.8);
  return [
    `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M${f(wx)} ${f(wy)}L${f(hx)} ${f(hy)}" stroke="#f6c79b" stroke-width="${f(14 * u)}"/><path d="M${f(sx)} ${f(sy)}L${f(ex)} ${f(ey)}L${f(wx)} ${f(wy)}" stroke="${c}" stroke-width="${f(23 * u)}"/></g>`,
    `<circle cx="${f(hx)}" cy="${f(hy)}" r="${f(11 * u)}" fill="#f6c79b"/><path d="M${f(hx - 5 * u)} ${f(hy - 3 * u)}h${f(10 * u)}M${f(hx - 5 * u)} ${f(hy + 2 * u)}h${f(10 * u)}" stroke="#d99a66" stroke-width="${f(2 * u)}" stroke-linecap="round"/>`,
  ];
};
