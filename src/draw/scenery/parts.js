/* Scenery scrolls past forever: along() calls fn(X, n, v) for each visible item, n being its fixed number. */
import { poly } from '../primitives.js';
import { chance } from '../../lib/math.js';

export const along = (W, scroll, k, u, fn) => {
  const o = scroll * k;
  for (let n = Math.floor(o / u) - 1; n * u - o < W + u; n++) fn(n * u - o, n, chance(n));
};

export const hills = (x, W, top, scroll, k, u, h, c) => {
  x.fillStyle = c;
  along(W, scroll, k, u, (X, n, v) => {
    x.beginPath();
    x.ellipse(X + u / 2, top, u * 0.85, h * (0.7 + 0.5 * v), 0, Math.PI, 0);
    x.fill();
  });
};

export const palm = (x, X, Y, h, c) => {
  x.strokeStyle = '#7a4f2a';
  x.lineCap = 'round';
  x.lineWidth = h * 0.06;
  x.beginPath();
  x.moveTo(X, Y);
  x.quadraticCurveTo(X + h * 0.08, Y - h * 0.5, X + h * 0.02, Y - h);
  x.stroke();
  x.strokeStyle = c;
  x.lineWidth = h * 0.075;
  for (const a of [-2.9, -2.3, -1.57, -0.85, -0.2]) {
    x.beginPath();
    x.moveTo(X + h * 0.02, Y - h);
    x.quadraticCurveTo(
      X + Math.cos(a) * h * 0.28,
      Y - h + Math.sin(a) * h * 0.3,
      X + Math.cos(a) * h * 0.46,
      Y - h + Math.sin(a) * h * 0.12 + h * 0.1,
    );
    x.stroke();
  }
};

export const cloud = (x, X, Y, h, c) => {
  x.fillStyle = c;
  x.beginPath();
  for (const [a, b, R] of [
    [0, 0, 0.5],
    [0.55, -0.22, 0.6],
    [1.15, 0, 0.5],
  ]) {
    x.moveTo(X + a * h + R * h, Y + b * h);
    x.arc(X + a * h, Y + b * h, R * h, 0, 6.2832);
  }
  x.rect(X, Y, h * 1.15, h * 0.5);
  x.fill();
};

/* a Thai house on posts, its gable ends curling up */
export const thaiHouse = (x, X, b, h, c) => {
  x.fillStyle = '#6b4320';
  for (const d of [0.12, 0.5, 0.88]) x.fillRect(X + h * d * 1.2 - h * 0.03, b - h * 0.34, h * 0.06, h * 0.34);
  x.fillStyle = c;
  x.fillRect(X + h * 0.06, b - h * 0.68, h * 1.08, h * 0.36);
  x.fillStyle = '#4b2f18';
  x.fillRect(X + h * 0.5, b - h * 0.6, h * 0.2, h * 0.28);
  poly(
    x,
    [
      [X - h * 0.1, b - h * 0.66],
      [X + h * 0.16, b - h * 0.8],
      [X + h * 0.6, b - h * 1.3],
      [X + h * 1.04, b - h * 0.8],
      [X + h * 1.3, b - h * 0.66],
    ],
    '#b0432c',
  );
  poly(
    x,
    [
      [X + h * 0.28, b - h * 0.74],
      [X + h * 0.6, b - h * 1.12],
      [X + h * 0.92, b - h * 0.74],
    ],
    '#e0b45c',
  );
  for (const d of [-1, 1]) {
    x.strokeStyle = '#7a2a1a';
    x.lineWidth = h * 0.05;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(X + h * (0.6 + d * 0.62), b - h * 0.68);
    x.quadraticCurveTo(X + h * (0.6 + d * 0.78), b - h * 0.68, X + h * (0.6 + d * 0.8), b - h * 0.82);
    x.stroke();
  }
};
