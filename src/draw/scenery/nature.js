import { disc, oval, poly } from '../primitives.js';
import { along, cloud, hills, palm, thaiHouse } from './parts.js';

export const jungle = function (x, W, top, sc) {
  hills(x, W, top, sc, 0.08, top * 1.1, top * 0.6, '#a8d79a');
  along(W, sc, 0.2, top * 0.5, (X, n, v) => {
    const b = top * 0.9,
      h = top * (0.5 + 0.2 * v);
    x.fillStyle = '#6b4a2b';
    x.fillRect(X + top * 0.2, b - h * 0.6, top * 0.05, h * 0.6);
    disc(x, X + top * 0.22, b - h * 0.75, top * 0.2, '#4b9a52');
    disc(x, X + top * 0.08, b - h * 0.6, top * 0.14, '#3f8a49');
  });
  along(W, sc, 0.42, top * 0.34, (X, n, v) => {
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9])
      poly(
        x,
        [
          [X - top * 0.02, top * 0.92],
          [X + Math.sin(a) * top * 0.26, top * 0.92 - Math.cos(a) * top * (0.24 + 0.1 * v)],
          [X + top * 0.03, top * 0.92],
        ],
        n % 2 ? '#256b3a' : '#2f7d3c',
      );
  });
};

export const desert = function (x, W, top, sc) {
  disc(x, W * 0.66, top * 0.34, top * 0.15, '#fff0b8');
  along(W, sc, 0.1, top * 1.5, (X, n, v) => {
    const b = top * 0.95,
      h = top * (0.42 + 0.2 * v),
      w = top * (0.5 + 0.3 * v);
    poly(
      x,
      [
        [X, b],
        [X + w * 0.16, b - h],
        [X + w * 0.84, b - h],
        [X + w, b],
      ],
      '#c4643a',
    );
    poly(
      x,
      [
        [X + w * 0.05, b - h * 0.3],
        [X + w * 0.09, b - h * 0.5],
        [X + w * 0.91, b - h * 0.5],
        [X + w * 0.95, b - h * 0.3],
      ],
      '#a94f2c',
    );
  });
  hills(x, W, top, sc, 0.2, top * 1.2, top * 0.22, '#e6b06a');
  along(W, sc, 0.42, top * 0.75, (X, n, v) => {
    const h = top * (0.28 + 0.2 * v),
      b = top * 0.9,
      w = h * 0.17,
      m = X + v * top * 0.4;
    x.lineCap = x.lineJoin = 'round';
    x.strokeStyle = '#3f8a5a';
    x.lineWidth = w;
    x.beginPath();
    x.moveTo(m, b);
    x.lineTo(m, b - h);
    x.moveTo(m, b - h * 0.35);
    x.lineTo(m - h * 0.28, b - h * 0.35);
    x.lineTo(m - h * 0.28, b - h * 0.62);
    x.moveTo(m, b - h * 0.5);
    x.lineTo(m + h * 0.26, b - h * 0.5);
    x.lineTo(m + h * 0.26, b - h * 0.8);
    x.stroke();
  });
};

export const sea = function (x, W, top, sc) {
  disc(x, W * 0.7, top * 0.25, top * 0.12, '#fff3a0');
  along(W, sc, 0.05, top * 1.6, (X, n, v) => cloud(x, X, top * (0.2 + 0.15 * v), top * 0.12, '#ffffffd0'));
  x.fillStyle = '#48aede';
  x.fillRect(0, top * 0.66, W, top * 0.34);
  along(W, sc, 0.14, top * 1.9, (X) => {
    x.fillStyle = '#4b9a62';
    x.beginPath();
    x.ellipse(X + top * 0.5, top * 0.68, top * 0.4, top * 0.26, 0, Math.PI, 0);
    x.fill();
    palm(x, X + top * 0.5, top * 0.5, top * 0.26, '#2f7d3c');
  });
  along(W, sc, 0.3, top * 1.5, (X, n) => {
    const m = X + top * 0.4,
      b = top * 0.84;
    poly(
      x,
      [
        [m - top * 0.17, b - top * 0.06],
        [m + top * 0.2, b - top * 0.06],
        [m + top * 0.13, b],
        [m - top * 0.12, b],
      ],
      '#fff',
    );
    poly(
      x,
      [
        [m, b - top * 0.09],
        [m, b - top * 0.42],
        [m + top * 0.19, b - top * 0.09],
      ],
      ['#e8344f', '#ffd91a', '#ff8a1c'][((n % 3) + 3) % 3],
    );
    poly(
      x,
      [
        [m - top * 0.02, b - top * 0.09],
        [m - top * 0.02, b - top * 0.34],
        [m - top * 0.13, b - top * 0.09],
      ],
      '#fff',
    );
  });
};

export const garden = function (x, W, top, sc, now) {
  disc(x, W * 0.7, top * 0.27, top * 0.13, '#fff3a0');
  along(W, sc, 0.05, top * 1.5, (X, n, v) => cloud(x, X, top * (0.18 + 0.12 * v), top * 0.11, '#fff'));
  hills(x, W, top, sc, 0.12, top * 1.2, top * 0.4, '#b5dd86');
  along(W, sc, 0.28, top * 0.62, (X, n, v) => {
    const b = top * 0.92,
      m = X + top * 0.25;
    if (v < 0.35) {
      const h = top * (0.3 + 0.3 * v);
      x.fillStyle = '#fff6e4';
      x.beginPath();
      x.roundRect(m - h * 0.16, b - h * 0.75, h * 0.32, h * 0.8, h * 0.1);
      x.fill();
      x.fillStyle = '#e8344f';
      x.beginPath();
      x.ellipse(m, b - h * 0.65, h * 0.6, h * 0.5, 0, Math.PI, 0);
      x.fill();
      for (const [a, y, R] of [
        [-0.3, -0.8, 0.08],
        [0.05, -0.98, 0.1],
        [0.33, -0.78, 0.07],
      ])
        disc(x, m + a * h, b + y * h, R * h, '#fff');
      return;
    }
    const h = top * (0.45 + 0.25 * v),
      w = Math.sin(now / 900 + n) * top * 0.02,
      R = top * 0.075,
      c = ['#ff5f8f', '#ffd21f', '#b06fe0', '#ff8a1c', '#fff'][((n % 5) + 5) % 5];
    x.strokeStyle = '#3f8a49';
    x.lineCap = 'round';
    x.lineWidth = top * 0.028;
    x.beginPath();
    x.moveTo(m, b);
    x.quadraticCurveTo(m - top * 0.03, b - h * 0.5, m + w, b - h);
    x.stroke();
    x.fillStyle = '#4fa055';
    x.beginPath();
    x.ellipse(m + top * 0.07, b - h * 0.42, top * 0.09, top * 0.032, -0.5, 0, 7);
    x.fill();
    for (let i = 0; i < 7; i++) {
      const a = i * 0.8976 + w * 0.02;
      disc(x, m + w + Math.cos(a) * R, b - h + Math.sin(a) * R, R * 0.62, c);
    }
    disc(x, m + w, b - h, R * 0.68, c === '#ffd21f' ? '#8a4f2a' : '#ffc21f');
  });
  along(W, sc, 0.45, top * 0.11, (X, n, v) =>
    poly(
      x,
      [
        [X, top * 0.92],
        [X + top * (0.03 + 0.05 * v), top * (0.8 - 0.12 * v)],
        [X + top * 0.06, top * 0.92],
      ],
      n % 2 ? '#5fae4a' : '#4b9a3f',
    ),
  );
};

export const field = function (x, W, top, sc) {
  x.fillStyle = '#fff3b0';
  x.beginPath();
  x.arc(W * 0.72, top * 0.3, top * 0.12, 0, 7);
  x.fill();
  hills(x, W, top, sc, 0.08, top * 1.3, top * 0.62, '#8cc98a');
  hills(x, W, top, sc, 0.18, top * 0.9, top * 0.42, '#5fae5a');
  along(W, sc, 0.35, top * 1.1, (X, n, v) => {
    if (v < 0.45) {
      const h = top * 0.3;
      poly(
        x,
        [
          [X, top * 0.86],
          [X, top * 0.86 - h * 0.55],
          [X + h * 1.1, top * 0.86 - h * 0.55],
          [X + h * 1.1, top * 0.86],
        ],
        '#a8713a',
      );
      poly(
        x,
        [
          [X - h * 0.2, top * 0.86 - h * 0.5],
          [X + h * 0.55, top * 0.86 - h * 1.25],
          [X + h * 1.3, top * 0.86 - h * 0.5],
        ],
        '#e0b45c',
      );
    } else palm(x, X + top * 0.3, top * 0.9, top * (0.45 + v * 0.25), '#2f7d3c');
  });
};

export const river = function (x, W, top, sc) {
  x.fillStyle = '#fff0b8';
  x.beginPath();
  x.arc(W * 0.3, top * 0.42, top * 0.16, 0, 7);
  x.fill();
  hills(x, W, top, sc, 0.08, top * 1.4, top * 0.5, '#e08a5a');
  along(W, sc, 0.22, top * 2.6, (X) => {
    const h = top * 0.62,
      b = top * 0.88,
      m = X + h * 0.7;
    poly(
      x,
      [
        [m - h * 0.5, b],
        [m - h * 0.5, b - h * 0.35],
        [m + h * 0.5, b - h * 0.35],
        [m + h * 0.5, b],
      ],
      '#fff4e0',
    );
    for (const [w, y] of [
      [0.68, 0.33],
      [0.48, 0.52],
    ])
      poly(
        x,
        [
          [m - h * w, b - h * y],
          [m, b - h * (y + 0.36)],
          [m + h * w, b - h * y],
        ],
        '#c4122f',
        h * 0.03,
      );
    poly(
      x,
      [
        [m - h * 0.03, b - h * 0.84],
        [m, b - h * 1.15],
        [m + h * 0.03, b - h * 0.84],
      ],
      '#ffd91a',
    );
    for (const d of [-0.3, 0, 0.3]) {
      x.fillStyle = '#7d0820';
      x.fillRect(m + h * d - h * 0.05, b - h * 0.24, h * 0.1, h * 0.24);
    }
  });
  along(W, sc, 0.4, top * 0.8, (X, n, v) =>
    palm(x, X + v * top * 0.4, top * 0.9, top * (0.4 + v * 0.25), '#1f6b52'),
  );
};

export const snow = function (x, W, top, sc) {
  along(W, sc, 0.08, top * 0.95, (X, n, v) => {
    const h = top * (0.5 + 0.3 * v),
      m = X + top * 0.5,
      b = top * 0.95;
    poly(
      x,
      [
        [m - top * 0.8, b],
        [m, b - h],
        [m + top * 0.8, b],
      ],
      '#7fa3c4',
    );
    poly(
      x,
      [
        [m - top * 0.8 * 0.38, b - h * 0.62],
        [m, b - h],
        [m + top * 0.8 * 0.38, b - h * 0.62],
        [m + top * 0.12, b - h * 0.7],
        [m, b - h * 0.56],
        [m - top * 0.14, b - h * 0.7],
      ],
      '#fff',
    );
  });
  hills(x, W, top, sc, 0.2, top, top * 0.28, '#d5e6f3');
  along(W, sc, 0.42, top * 0.42, (X, n, v) => {
    const h = top * (0.28 + 0.2 * v),
      b = top * 0.9,
      m = X + v * top * 0.2;
    for (let i = 0; i < 3; i++) {
      const w = h * (0.36 - i * 0.08),
        y = b - h * (0.08 + i * 0.27);
      poly(
        x,
        [
          [m - w, y],
          [m, y - h * 0.42],
          [m + w, y],
        ],
        '#2d6b57',
      );
      poly(
        x,
        [
          [m - w * 0.45, y - h * 0.23],
          [m, y - h * 0.42],
          [m + w * 0.45, y - h * 0.23],
          [m, y - h * 0.17],
        ],
        '#fff',
      );
    }
  });
};

export const plantain = function (x, W, top, sc) {
  disc(x, W * 0.74, top * 0.26, top * 0.13, '#fff3a0');
  hills(x, W, top, sc, 0.08, top * 1.3, top * 0.5, '#a5d68a');
  along(W, sc, 0.2, top * 2.4, (X) => thaiHouse(x, X + top * 0.7, top * 0.92, top * 0.5, '#a8713a'));
  along(W, sc, 0.38, top * 0.7, (X, n, v) => {
    const m = X + v * top * 0.2,
      b = top * 0.94,
      h = top * (0.4 + 0.14 * v);
    x.strokeStyle = '#a9c46a';
    x.lineCap = 'round';
    x.lineWidth = h * 0.16;
    x.beginPath();
    x.moveTo(m, b);
    x.lineTo(m, b - h * 0.72);
    x.stroke();
    for (const [a, l] of [
      [-2.75, 0.62],
      [-2.2, 0.74],
      [-1.62, 0.72],
      [-1.02, 0.74],
      [-0.42, 0.62],
    ]) {
      const ex = m + Math.cos(a) * h * l,
        ey = b - h * 0.72 + Math.sin(a) * h * l * 0.8 + h * 0.1,
        q = Math.cos(a + 1.57) * h * 0.14,
        w = Math.sin(a + 1.57) * h * 0.14;
      x.fillStyle = a < -1.6 ? '#4fa03e' : '#63b04a';
      x.beginPath();
      x.moveTo(m, b - h * 0.7);
      x.quadraticCurveTo((m + ex) / 2 + q, (b - h * 0.72 + ey) / 2 + w - h * 0.12, ex, ey);
      x.quadraticCurveTo((m + ex) / 2 - q, (b - h * 0.72 + ey) / 2 - w - h * 0.04, m, b - h * 0.7);
      x.fill();
    }
    if (n % 2)
      for (let i = 0; i < 4; i++)
        oval(
          x,
          1,
          m + h * 0.1 + (i % 2) * h * 0.06,
          b - h * (0.56 - Math.floor(i / 2) * 0.1),
          h * 0.05,
          h * 0.075,
          '#ffd21f',
          0.3,
        );
  });
};
