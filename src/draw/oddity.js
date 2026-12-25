/* what the odd happening looks like, drawn over the field */
import { smokeScreen } from './effects.js';
import { gait } from './kit.js';
import { curve, disc, limb, oval, poly } from './primitives.js';
import { cloud } from './scenery/parts.js';
import { chance, sm } from '../lib/math.js';

export const oddity = (x, od, e, now, { W, H, top, size, twx, hen }) => {
  const w = od.who,
    { x: a, y, s } = w,
    env = Math.max(0, Math.min(1, e / 0.22, (1 - e) / 0.16)),
    ev = env * env * (3 - 2 * env),
    seen = a != null && a > -s && a < W + s;
  if (od.k === 'ufo' && seen) {
    const X = a + s * 0.03,
      Y = Math.max(s * 0.2, y - s * 2.15) - (1 - Math.min(1, e / 0.14, (1 - e) / 0.12)) * H * 0.6,
      b = Math.min(1, Math.max(0, (e - 0.1) / 0.08), Math.max(0, (0.93 - e) / 0.06));
    x.fillStyle = `rgba(160,255,190,${(0.34 * b).toFixed(2)})`;
    x.beginPath();
    x.moveTo(X - s * 0.16, Y + s * 0.06);
    x.lineTo(X + s * 0.16, Y + s * 0.06);
    x.lineTo(X + s * 0.46, y);
    x.lineTo(X - s * 0.46, y);
    x.fill();
    oval(x, s, X / s, Y / s - 0.09, 0.2, 0.19, '#bff3ffb0');
    oval(x, s, X / s, Y / s - 0.1, 0.07, 0.09, '#6fd36a');
    for (const v of [-0.028, 0.028]) oval(x, s, X / s + v, Y / s - 0.115, 0.02, 0.028, '#10231a');
    oval(x, s, X / s, Y / s + 0.02, 0.42, 0.12, '#5d6690');
    oval(x, s, X / s, Y / s - 0.01, 0.42, 0.1, '#aab4d8');
    for (let i = 0; i < 6; i++)
      oval(
        x,
        s,
        X / s - 0.33 + i * 0.132,
        Y / s + 0.03 - Math.abs(i - 2.5) * 0.012,
        0.026,
        0.026,
        (i + Math.floor(now / 120)) % 2 ? '#ffd91a' : '#e8344f',
      );
  }
  if (od.k === 'bolt' && seen) {
    const X = a,
      Y = Math.max(s * 0.22, y - s * 1.62),
      c = Math.min(1, e / 0.18, (1 - e) / 0.2);
    x.globalAlpha = Math.max(0, c);
    cloud(x, X - s * 0.3, Y, s * 0.52, '#4b4f63');
    x.globalAlpha = 1;
    if (e > 0.4 && e < 0.56 && Math.floor(now / 60) % 3) {
      poly(
        x,
        [
          [X - s * 0.02, Y + s * 0.2],
          [X + s * 0.13, Y + s * 0.2],
          [X + s * 0.05, Y + s * 0.42],
          [X + s * 0.15, Y + s * 0.42],
          [X - s * 0.05, y - s * 0.5],
          [X + s * 0.01, Y + s * 0.52],
          [X - s * 0.1, Y + s * 0.52],
        ],
        '#ffe93b',
        s * 0.03,
      );
    }
    if (e > 0.4 && e < 0.46) {
      x.fillStyle = '#ffffffb0';
      x.fillRect(0, 0, W, H);
    }
    if (e > 0.6)
      for (let i = 0; i < 5; i++) {
        const k = (now / 900 + i / 5) % 1;
        disc(
          x,
          X + Math.sin(i * 2 + k * 4) * s * 0.1 - k * s * 0.2,
          y - s * (0.95 + k * 0.4),
          s * (0.04 + 0.05 * k),
          `rgba(70,70,80,${(0.55 * (1 - k)).toFixed(2)})`,
        );
      }
  }
  if (od.k === 'dog' && seen) {
    const z = s * 0.62,
      X = a - s * (0.62 + (1 - Math.min(1, e / 0.15, (1 - e) / 0.2)) * 1.6),
      q = now / 70,
      S = (p, o) => [p * z, o * z],
      D = '#b9773c',
      F = '#8a5427';
    x.save();
    x.translate(X, y - Math.abs(Math.cos(q)) * z * 0.09);
    x.rotate(Math.sin(q) * 0.08);
    x.fillStyle = '#2b061045';
    x.beginPath();
    x.ellipse(0, z * 0.05, z * 0.3, z * 0.04, 0, 0, 7);
    x.fill();
    gait(x, z, q, 1.2, -0.2, -0.24, 0.6, 0.24, 0.06, F, F);
    gait(x, z, q, 1.2, 0.16, -0.24, 3.4, 0.24, 0.06, F, F);
    curve(x, z, [-0.28, -0.34, -0.4, -0.42, -0.42, -0.56 + Math.sin(q * 2) * 0.05], 0.055, D);
    oval(x, z, -0.03, -0.31, 0.28, 0.115, D);
    gait(x, z, q, 1.2, -0.22, -0.24, 0, 0.24, 0.065, D, '#fff');
    gait(x, z, q, 1.2, 0.18, -0.24, 2.8, 0.24, 0.065, D, '#fff');
    limb(x, [S(0.18, -0.36), S(0.28, -0.48)], z * 0.14, D);
    oval(x, z, 0.32, -0.52, 0.13, 0.12, D);
    const m = 0.05 + 0.05 * Math.abs(Math.sin(now / 110));
    poly(x, [S(0.36, -0.55), S(0.54, -0.52), S(0.53, -0.46), S(0.36, -0.46)], D);
    poly(x, [S(0.36, -0.46), S(0.5, -0.45 + m * 0.5), S(0.47, -0.41 + m), S(0.35, -0.41)], F);
    curve(x, z, [0.4, -0.44, 0.45, -0.4, 0.43, -0.33], 0.045, '#ff7a8c');
    oval(x, z, 0.545, -0.515, 0.026, 0.024, '#1d1b20');
    oval(x, z, 0.36, -0.57, 0.03, 0.034, '#fff');
    oval(x, z, 0.37, -0.565, 0.016, 0.018, '#1d1b20');
    poly(x, [S(0.2, -0.6), S(0.28, -0.64), S(0.24, -0.42), S(0.16, -0.44)], F);
    x.restore();
    if (Math.floor(now / 260) % 2) {
      x.font = `700 ${s * 0.17}px Mitr,sans-serif`;
      x.textAlign = 'center';
      x.lineWidth = s * 0.04;
      x.strokeStyle = '#2b0610';
      x.fillStyle = '#fff';
      x.strokeText('โฮ่ง!', X + z * 0.35, y - z * 0.86);
      x.fillText('โฮ่ง!', X + z * 0.35, y - z * 0.86);
    }
  }
  if (od.k === 'sleep' && seen)
    for (let i = 0; i < 3; i++) {
      const k = (now / 1500 + i / 3) % 1,
        z = s * (0.13 + 0.15 * k);
      x.globalAlpha = ev * (1 - k * 0.7);
      x.font = `700 ${z}px Mitr,sans-serif`;
      x.textAlign = 'center';
      x.lineWidth = z * 0.22;
      x.strokeStyle = '#16325c';
      x.fillStyle = '#fff';
      const X = a + s * (0.28 + k * 0.28) + Math.sin(k * 7) * s * 0.04,
        Y = y - s * (0.85 + k * 0.5);
      x.strokeText('Z', X, Y);
      x.fillText('Z', X, Y);
      x.globalAlpha = 1;
    }
  if (od.k === 'wrong' && seen && ev > 0.5) {
    x.font = `700 ${s * 0.3}px Mitr,sans-serif`;
    x.textAlign = 'center';
    x.lineWidth = s * 0.06;
    x.strokeStyle = '#7d0820';
    x.fillStyle = '#ffd91a';
    const X = a + Math.sin(now / 90) * s * 0.02,
      Y = y - s * 1.12;
    x.strokeText('?!', X, Y);
    x.fillText('?!', X, Y);
  }
  if (od.k === 'hens')
    for (let i = 9; i >= 0; i--) {
      const [X, Y] = hen(i),
        z = size * 0.3 * (0.72 + (0.28 * (Y - top)) / (H - top)),
        q = now / 60 + i * 2;
      if (Y < top + 4 || Y > H + z) continue;
      x.save();
      x.translate(X, Y - Math.abs(Math.sin(q)) * z * 0.12);
      x.scale(i % 2 ? 1 : -1, 1);
      for (const v of [0, 3.14])
        limb(
          x,
          [
            [0, -z * 0.25],
            [Math.sin(q + v) * z * 0.16, 0],
          ],
          z * 0.06,
          '#ff8a1c',
        );
      const c = ['#fff', '#d9853b', '#fff', '#6b3b1e'][i % 4];
      poly(
        x,
        [
          [-z * 0.25, -z * 0.4],
          [-z * 0.55, -z * 0.72],
          [-z * 0.42, -z * 0.32],
        ],
        c,
      );
      oval(x, z, 0, -0.4, 0.36, 0.25, c);
      limb(
        x,
        [
          [z * 0.2, -z * 0.45],
          [z * 0.3, -z * 0.75],
        ],
        z * 0.18,
        c,
      );
      for (const v of [-0.07, 0, 0.07]) disc(x, z * (0.29 + v), -z * 0.9, z * 0.055, '#e8344f');
      poly(
        x,
        [
          [z * 0.36, -z * 0.8],
          [z * 0.54, -z * 0.74],
          [z * 0.36, -z * 0.68],
        ],
        '#ffb01c',
      );
      disc(x, z * 0.32, -z * 0.78, z * 0.03, '#1d1b20');
      oval(x, z, -0.04, -0.42 - Math.abs(Math.sin(q * 1.5)) * 0.08, 0.2, 0.12, '#00000022', -0.3);
      x.restore();
    }
  if (od.k === 'meteor' || od.k === 'volcano') {
    const M = od.k === 'meteor',
      ox = W * (M ? 0.5 : 0.6),
      oy = M ? top + (H - top) * 0.62 : top * 0.25;
    if (M && e < 0.22) {
      const k = e / 0.22,
        X = ox - W * 0.75 * (1 - k),
        Y = oy - H * 1.05 * (1 - k),
        R = size * (0.16 + 0.14 * k);
      for (let i = 9; i >= 0; i--) {
        const q = i / 9;
        disc(
          x,
          X - q * size * 1.5,
          Y - q * size * 1.9,
          R * (1.15 - q * 0.8),
          ['#fff6c0', '#ffd91a', '#ff8a1c', '#e8344f', '#7d2430'][Math.min(4, Math.floor(q * 5))] +
            (q > 0.5 ? 'b0' : ''),
        );
      }
      disc(x, X, Y, R, '#6b4a3a');
      disc(x, X - R * 0.3, Y - R * 0.25, R * 0.25, '#4b3228');
      disc(x, X + R * 0.35, Y + R * 0.3, R * 0.18, '#4b3228');
      oval(x, 1, ox, oy + size * 0.05, size * 0.5 * k, size * 0.09 * k, '#2b061066');
    }
    if (!M && e > 0.2 && e < 0.75)
      for (let i = 0; i < 16; i++) {
        const t = (e - 0.2) * od.dur - chance(i + 60) * 0.9;
        if (t < 0) continue;
        const X = ox + (chance(i) - 0.5) * W * 1.3 * t,
          Y = top * 0.12 - H * (0.55 + 0.4 * chance(i + 9)) * t + H * 0.85 * t * t;
        if (Y < H + 20) {
          disc(x, X, Y, size * (0.03 + 0.05 * chance(i + 20)), '#ff8a1c');
          disc(x, X, Y, size * (0.018 + 0.03 * chance(i + 20)), '#4b3228');
        }
      }
    if (M && e > 0.22 && e < 0.27) {
      x.fillStyle = `rgba(255,246,192,${(1 - (e - 0.22) / 0.05).toFixed(2)})`;
      x.fillRect(0, 0, W, H);
    }
    od.smoke = smokeScreen(
      x,
      W,
      H,
      ox,
      oy,
      sm(e, M ? 0.22 : 0.32, M ? 0.4 : 0.48),
      sm(e, 0.64, 0.98),
      now,
      M ? ['#6e6460', '#8b817b', '#a89e97', '#574e4b'] : ['#4a3f42', '#64575a', '#7f7072', '#382f33'],
    );
  }
  if (od.k === 'twister') {
    const b = H * 0.97,
      h = H * 0.86;
    for (let i = 0; i < 16; i++) {
      const k = i / 15,
        X = twx + Math.sin(now / 170 + k * 5) * size * 0.12 * (1 - k * 0.4) + k * size * 0.18,
        R = size * (0.1 + 0.5 * k * k + 0.12 * k);
      x.fillStyle = i % 2 ? '#cfd6e0a8' : '#8f9ab0a8';
      x.beginPath();
      x.ellipse(X, b - k * h, R, size * (0.05 + 0.05 * k), Math.sin(now / 200 + i) * 0.12, 0, 7);
      x.fill();
    }
    for (let i = 0; i < 14; i++) {
      const k = (now / 900 + i / 14) % 1,
        t = now / 120 + i * 1.7,
        R = size * (0.15 + 0.5 * k);
      x.fillStyle = ['#7cc653', '#ffd91a', '#e8344f', '#fff'][i % 4];
      x.save();
      x.translate(twx + Math.cos(t) * R + k * size * 0.18, b - k * h + Math.sin(t) * size * 0.05);
      x.rotate(t);
      x.fillRect(-5, -3, 10, 6);
      x.restore();
    }
  }
};
