/* flames streaming back from a burning athlete */
import { disc, poly } from './primitives.js';
import { chance, sm } from '../lib/math.js';

export const flame = (x, s, now, low) => {
  const t = now / 1000;
  for (const [col, k] of [
    ['#e8344f', 1],
    ['#ff7a1c', 0.78],
    ['#ffd91a', 0.52],
    ['#fff6c0', 0.28],
  ]) {
    x.fillStyle = col;
    for (let i = 0; i < 7; i++) {
      const w = 0.5 + 0.5 * Math.sin(t * (17 + i * 3) + i * 2.1),
        bx = -s * (0.02 + i * 0.075) * (0.6 + 0.4 * k),
        by = low ? -s * (0.03 + 0.04 * (i % 3)) : -s * (0.12 + 0.1 * (i % 5)),
        R = s * (0.12 - 0.008 * i) * k * (1 + 0.35 * w),
        L = R * (1.7 + 1.5 * w) * [1, 0.55, 1.45, 0.7, 1.2, 0.5, 1.6][i];
      x.beginPath();
      x.moveTo(bx + R, by);
      x.quadraticCurveTo(bx + R * 0.2, by + R, bx - R * 0.4, by + R * 0.55);
      x.quadraticCurveTo(bx - L * 0.7, by + R * 0.2, bx - L * 1.25, by - R * (0.5 + w * 0.6));
      x.quadraticCurveTo(bx - R * 0.4, by - R * 0.9, bx + R * 0.3, by - R * 0.75);
      x.quadraticCurveTo(bx + R, by - R * 0.5, bx + R, by);
      x.fill();
    }
  }
};

export const banana = (x, X, Y, z, a) => {
  x.save();
  x.translate(X, Y);
  x.rotate(a);
  x.strokeStyle = '#2b061066';
  x.lineJoin = x.lineCap = 'round';
  for (const [c, w] of [
    ['#6b4a00', 0.34],
    ['#ffd91a', 0.24],
  ]) {
    x.strokeStyle = c;
    x.lineWidth = z * w;
    x.beginPath();
    for (const [p, q] of [
      [-0.8, 0.05],
      [-0.2, 0.22],
      [0.75, 0.08],
    ]) {
      x.moveTo(0, -z * 0.55);
      x.quadraticCurveTo(p * z * 0.7, -z * 0.6, p * z, q * z);
    }
    x.stroke();
  }
  x.fillStyle = '#6b4a00';
  x.beginPath();
  x.arc(0, -z * 0.68, z * 0.11, 0, 7);
  x.fill();
  x.restore();
};

/* smoke rolling out from (ox,oy): g grows 0..1 until nothing can be seen, c clears it again; returns how thick it is */
export const smokeScreen = (x, W, H, ox, oy, g, c, now, cols) => {
  if (g <= 0 || c >= 1) return 0;
  const far = Math.hypot(W, H) * 0.75,
    thick = sm(g, 0.72, 1) * (1 - sm(c, 0, 0.45));
  if (thick > 0) {
    x.globalAlpha = thick;
    x.fillStyle = cols[0];
    x.fillRect(0, 0, W, H);
  }
  for (let i = 0; i < 84; i++) {
    const X = (((i % 12) + 0.5 + (chance(i) - 0.5) * 0.9) / 12) * W * 1.08 - W * 0.04,
      Y = ((Math.floor(i / 12) + 0.5 + (chance(i + 40) - 0.5) * 0.9) / 7) * H,
      d = Math.hypot(X - ox, Y - oy) / far,
      k = sm(g, d * 0.7, d * 0.7 + 0.3);
    if (k <= 0) continue;
    const q = chance(i + 90) * 0.45,
      a = 1 - sm(c, q, q + 0.5);
    if (a <= 0) continue;
    x.globalAlpha = a * 0.93;
    x.fillStyle = cols[i % 4];
    x.beginPath();
    x.arc(
      ox + (X - ox) * k + Math.sin(now / 600 + i) * W * 0.012 - c * W * 0.1,
      oy + (Y - oy) * k + Math.cos(now / 700 + i) * H * 0.015 - c * H * 0.16,
      Math.max(W, H) * (0.07 + 0.045 * chance(i + 7)) * (0.35 + 0.65 * k) * (1 + c * 0.35),
      0,
      7,
    );
    x.fill();
  }
  x.globalAlpha = 1;
  return thick;
};

export const volcano = (x, e, now, W, H, top) => {
  const up = sm(e, 0, 0.18) * (1 - sm(e, 0.9, 1)),
    m = W * 0.6,
    b = top * 0.92,
    h = top * 0.86 * up,
    w = top * 1.15,
    s = e < 0.24 ? Math.sin(now / 16) * top * 0.012 : 0;
  if (h < 2) return;
  poly(
    x,
    [
      [m - w + s, b],
      [m - top * 0.15 + s, b - h],
      [m + top * 0.15 + s, b - h],
      [m + w + s, b],
    ],
    '#4b2a35',
  );
  poly(
    x,
    [
      [m - w * 0.55 + s, b],
      [m - top * 0.15 + s, b - h],
      [m - top * 0.03 + s, b - h],
      [m - w * 0.1 + s, b],
    ],
    '#5e3340',
  );
  const f = sm(e, 0.18, 0.4);
  poly(
    x,
    [
      [m - top * 0.15 + s, b - h],
      [m + top * 0.15 + s, b - h],
      [m + top * 0.24 + s, b - h * (1 - 0.55 * f)],
      [m + top * 0.12 + s, b - h * (1 - 0.35 * f)],
      [m + top * 0.05 + s, b - h * (1 - 0.85 * f)],
      [m - top * 0.06 + s, b - h * (1 - 0.4 * f)],
      [m - top * 0.17 + s, b - h * (1 - 0.7 * f)],
    ],
    '#ff5a1c',
  );
  poly(
    x,
    [
      [m - top * 0.09 + s, b - h],
      [m + top * 0.09 + s, b - h],
      [m + top * 0.04 + s, b - h * (1 - 0.6 * f)],
      [m - top * 0.03 + s, b - h * (1 - 0.3 * f)],
    ],
    '#ffd91a',
  );
  if (e > 0.2 && e < 0.8)
    for (let i = 0; i < 9; i++) {
      const k = (now / 420 + i / 9) % 1;
      disc(
        x,
        m + (chance(i) - 0.5) * top * 0.3 * k * 2,
        b - h - k * top * 0.3,
        top * (0.13 - 0.085 * k),
        ['#fff6c0', '#ffd91a', '#ff8a1c'][i % 3],
      );
    }
};
