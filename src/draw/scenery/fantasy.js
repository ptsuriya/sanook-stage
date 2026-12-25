import { disc, poly } from '../primitives.js';
import { along, hills, palm, thaiHouse } from './parts.js';
import { chance } from '../../lib/math.js';

export const space = function (x, W, top, sc, now) {
  for (let i = 0; i < 70; i++) {
    const X =
      (((chance(i) * W * 1.2 - sc * (0.02 + 0.05 * chance(i + 9))) % (W * 1.1)) + W * 1.1) % (W * 1.1);
    x.fillStyle = `rgba(255,255,255,${(0.35 + 0.6 * Math.abs(Math.sin(now / 600 + i * 2))).toFixed(2)})`;
    x.beginPath();
    x.arc(X, chance(i + 77) * top * 0.85, 1 + chance(i + 3) * 1.6, 0, 7);
    x.fill();
  }
  along(W, sc, 0.1, top * 1.9, (X, n, v) => {
    const R = top * (0.13 + 0.12 * v),
      Y = top * (0.3 + 0.2 * chance(n + 5)),
      m = X + top * 0.6,
      c = ['#ff8a5c', '#7cd6c8', '#f2c14e', '#b58cf0'][((n % 4) + 4) % 4];
    x.fillStyle = c;
    x.beginPath();
    x.arc(m, Y, R, 0, 7);
    x.fill();
    x.fillStyle = '#00000026';
    x.beginPath();
    x.arc(m - R * 0.35, Y + R * 0.2, R * 0.22, 0, 7);
    x.arc(m + R * 0.3, Y - R * 0.3, R * 0.15, 0, 7);
    x.fill();
    if (n % 2) {
      x.strokeStyle = '#ffe9b0c0';
      x.lineWidth = R * 0.14;
      x.beginPath();
      x.ellipse(m, Y, R * 1.7, R * 0.4, -0.25, 0, 7);
      x.stroke();
    }
  });
};

export const haunted = function (x, W, top, sc, now) {
  disc(x, W * 0.55, top * 0.36, top * 0.25, '#fff0b0');
  disc(x, W * 0.55 - top * 0.08, top * 0.3, top * 0.05, '#ecd98f');
  along(W, sc, 0.12, top * 2, (X) => {
    const b = top * 0.95,
      c = '#241743';
    x.fillStyle = c;
    x.fillRect(X + top * 0.3, b - top * 0.42, top * 0.5, top * 0.42);
    for (const [d, h] of [
      [0.24, 0.62],
      [0.7, 0.74],
    ]) {
      x.fillRect(X + top * d, b - top * h, top * 0.17, top * h);
      poly(
        x,
        [
          [X + top * (d - 0.04), b - top * h],
          [X + top * (d + 0.085), b - top * (h + 0.2)],
          [X + top * (d + 0.21), b - top * h],
        ],
        c,
      );
      x.fillStyle = '#ffb84a';
      x.fillRect(X + top * (d + 0.055), b - top * (h - 0.1), top * 0.06, top * 0.09);
      x.fillStyle = c;
    }
  });
  along(W, sc, 0.36, top * 0.7, (X, n, v) => {
    const b = top * 0.92,
      h = top * (0.4 + 0.2 * v),
      m = X + top * 0.2;
    x.strokeStyle = '#120b26';
    x.lineCap = 'round';
    for (const [a, c, d, e, w] of [
      [0, 0, 0.03, -1, 0.09],
      [0.01, -0.45, -0.32, -0.78, 0.05],
      [0.02, -0.6, 0.3, -0.9, 0.05],
      [-0.18, -0.63, -0.2, -0.95, 0.03],
    ]) {
      x.lineWidth = h * w;
      x.beginPath();
      x.moveTo(m + a * h, b + c * h);
      x.lineTo(m + d * h, b + e * h);
      x.stroke();
    }
  });
  for (let i = 0; i < 6; i++) {
    const X =
        (((chance(i + 4) * W + now * 0.03 * (1 + (i % 3)) - sc * 0.1) % (W * 1.1)) + W * 1.1) % (W * 1.1),
      Y = top * (0.12 + 0.4 * chance(i + 30)),
      f = Math.sin(now / 90 + i) * top * 0.03,
      z = top * 0.055;
    x.fillStyle = '#120b26';
    x.beginPath();
    x.moveTo(X, Y);
    x.quadraticCurveTo(X - z * 0.6, Y - z + f, X - z * 1.4, Y + f);
    x.quadraticCurveTo(X - z * 0.6, Y - z * 0.1, X, Y + z * 0.5);
    x.quadraticCurveTo(X + z * 0.6, Y - z * 0.1, X + z * 1.4, Y + f);
    x.quadraticCurveTo(X + z * 0.6, Y - z + f, X, Y);
    x.fill();
  }
};

export const arabia = function (x, W, top, sc) {
  x.fillStyle = '#fff3c8';
  x.beginPath();
  x.arc(W * 0.3, top * 0.27, top * 0.13, 0.6, 4.9);
  x.quadraticCurveTo(W * 0.3 - top * 0.07, top * 0.3, W * 0.3 + top * 0.107, top * 0.343);
  x.fill();
  hills(x, W, top, sc, 0.1, top * 1.3, top * 0.35, '#b8627a');
  along(W, sc, 0.22, top * 1.15, (X, n, v) => {
    const b = top * 0.9,
      h = top * (0.36 + 0.14 * v),
      c = '#6a3568',
      dome = (a, y, R) => {
        poly(
          x,
          [
            [a - R, y],
            [a - R * 1.12, y - R * 0.6],
            [a - R * 0.5, y - R * 1.25],
            [a, y - R * 1.9],
            [a + R * 0.5, y - R * 1.25],
            [a + R * 1.12, y - R * 0.6],
            [a + R, y],
          ],
          '#ffc04a',
        );
      };
    x.fillStyle = c;
    x.fillRect(X + top * 0.2, b - h * 0.7, top * 0.5, h * 0.7);
    x.fillRect(X + top * 0.08, b - h, top * 0.09, h);
    x.fillRect(X + top * 0.74, b - h, top * 0.09, h);
    dome(X + top * 0.45, b - h * 0.7, top * 0.17);
    dome(X + top * 0.125, b - h, top * 0.055);
    dome(X + top * 0.785, b - h, top * 0.055);
    for (const d of [0.3, 0.45, 0.6]) {
      x.fillStyle = '#ffd97a';
      x.beginPath();
      x.arc(X + top * d, b - h * 0.32, top * 0.035, Math.PI, 0);
      x.rect(X + top * (d - 0.035), b - h * 0.32, top * 0.07, h * 0.32);
      x.fill();
    }
  });
};

export const lanterns = function (x, W, top, sc, now) {
  for (let i = 0; i < 40; i++) {
    x.fillStyle = `rgba(255,255,255,${(0.2 + 0.5 * Math.abs(Math.sin(now / 800 + i))).toFixed(2)})`;
    x.fillRect(chance(i) * W, chance(i + 50) * top * 0.5, 2, 2);
  }
  disc(x, W * 0.62, top * 0.27, top * 0.2, '#fff6d021');
  disc(x, W * 0.62, top * 0.27, top * 0.15, '#fff3c4');
  disc(x, W * 0.62 - top * 0.05, top * 0.24, top * 0.03, '#eadca0');
  along(W, sc, 0.14, top * 2.3, (X) => {
    const b = top * 0.93;
    thaiHouse(x, X + top * 1.15, b, top * 0.42, '#5a3a5e');
    const m = X + top * 0.5,
      h = top * 0.62;
    x.fillStyle = '#c98a2a';
    x.beginPath();
    x.moveTo(m - h * 0.3, b);
    x.lineTo(m - h * 0.22, b - h * 0.2);
    x.bezierCurveTo(m - h * 0.24, b - h * 0.46, m - h * 0.06, b - h * 0.46, m - h * 0.045, b - h * 0.58);
    x.lineTo(m, b - h);
    x.lineTo(m + h * 0.045, b - h * 0.58);
    x.bezierCurveTo(m + h * 0.06, b - h * 0.46, m + h * 0.24, b - h * 0.46, m + h * 0.22, b - h * 0.2);
    x.lineTo(m + h * 0.3, b);
    x.fill();
  });
  for (let i = 0; i < 16; i++) {
    const v = ((now / 26000) * (1 + chance(i) * 0.8) + chance(i + 9)) % 1,
      X = (((chance(i + 3) * W * 1.2 - sc * 0.1 * (1 + chance(i))) % (W * 1.1)) + W * 1.1) % (W * 1.1),
      Y = top * (0.92 - v * 1.05),
      z = top * (0.035 + 0.035 * chance(i + 20));
    disc(x, X, Y, z * 2.1, '#ffb04a26');
    x.fillStyle = '#ffb45a';
    x.beginPath();
    x.moveTo(X - z * 0.62, Y + z);
    x.quadraticCurveTo(X - z * 1.1, Y - z * 0.9, X, Y - z);
    x.quadraticCurveTo(X + z * 1.1, Y - z * 0.9, X + z * 0.62, Y + z);
    x.fill();
    x.fillStyle = '#fff0b0';
    x.beginPath();
    x.ellipse(X, Y + z * 0.55, z * 0.4, z * 0.35, 0, 0, 7);
    x.fill();
  }
};

export const mekong = function (x, W, top, sc, now) {
  disc(x, W * 0.28, top * 0.5, top * 0.2, '#ffd08a');
  hills(x, W, top, sc, 0.06, top * 1.7, top * 0.5, '#5a3a6e');
  hills(x, W, top, sc, 0.14, top * 1.1, top * 0.3, '#3d2856');
  for (let i = 0; i < 9; i++) {
    const v = (now / 5200 + chance(i)) % 1,
      X = (((chance(i + 4) * W * 1.2 - sc * 0.16) % (W * 1.1)) + W * 1.1) % (W * 1.1),
      Y = top * (0.95 - v * 1.1),
      z = top * 0.032;
    x.globalAlpha = Math.min(1, (1 - v) * 3);
    disc(x, X, Y, z * 2.4, '#ff5a5a30');
    disc(x, X, Y, z, '#ff6a5a');
    disc(x, X - z * 0.25, Y - z * 0.25, z * 0.4, '#ffd8b0');
    x.globalAlpha = 1;
  }
  along(W, sc, 0.4, top * 0.8, (X, n, v) =>
    palm(x, X + v * top * 0.4, top * 0.94, top * (0.34 + 0.2 * v), '#241a3a'),
  );
};

export const volcanoes = function (x, W, top, sc, now) {
  along(W, sc, 0.09, top * 1.9, (X, n, v) => {
    const b = top * 0.95,
      h = top * (0.58 + 0.12 * v),
      m = X + top * 0.8;
    for (let i = 0; i < 4; i++) {
      const k = (now / 2600 + i / 4 + v) % 1;
      disc(
        x,
        m + k * top * 0.3,
        b - h - k * top * 0.36,
        top * (0.05 + 0.08 * k),
        `rgba(90,60,70,${(0.6 * (1 - k)).toFixed(2)})`,
      );
    }
    poly(
      x,
      [
        [m - top * 0.75, b],
        [m - top * 0.12, b - h],
        [m + top * 0.12, b - h],
        [m + top * 0.75, b],
      ],
      '#5e3340',
    );
    poly(
      x,
      [
        [m - top * 0.12, b - h],
        [m + top * 0.12, b - h],
        [m + top * 0.16, b - h * 0.8],
        [m + top * 0.08, b - h * 0.55],
        [m + top * 0.02, b - h * 0.78],
        [m - top * 0.07, b - h * 0.45],
        [m - top * 0.13, b - h * 0.8],
      ],
      '#ff7a1c',
    );
  });
  hills(x, W, top, sc, 0.2, top, top * 0.26, '#7a5a3a');
  along(W, sc, 0.38, top * 0.6, (X, n, v) => {
    if (v < 0.7) palm(x, X + v * top * 0.3, top * 0.9, top * (0.36 + 0.25 * v), '#4b7d2f');
    else
      for (const a of [-0.8, -0.3, 0.3, 0.8])
        poly(
          x,
          [
            [X, top * 0.92],
            [X + Math.sin(a) * top * 0.25, top * 0.92 - Math.cos(a) * top * 0.28],
            [X + top * 0.06, top * 0.92],
          ],
          '#5f8a35',
        );
  });
};
