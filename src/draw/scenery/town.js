import { cameraman } from '../people/cameraman.js';
import { disc, oval, poly, twinkle } from '../primitives.js';
import { along, cloud } from './parts.js';
import { chance } from '../../lib/math.js';

export const city = function (x, W, top, sc, now) {
  for (let i = 0; i < 30; i++) {
    x.fillStyle = `rgba(255,255,255,${(0.3 + 0.5 * Math.abs(Math.sin(now / 700 + i))).toFixed(2)})`;
    x.fillRect(chance(i) * W, chance(i + 50) * top * 0.4, 2, 2);
  }
  x.fillStyle = '#fff6d0';
  x.beginPath();
  x.arc(W * 0.78, top * 0.2, top * 0.09, 0, 7);
  x.fill();
  for (const [k, u, h, c] of [
    [0.12, 0.34, 0.62, '#2a2358'],
    [0.28, 0.42, 0.46, '#171338'],
  ])
    along(W, sc, k, top * u, (X, n, v) => {
      const w = top * u * 0.94,
        H = top * (h * 0.6 + h * 0.5 * v),
        Y = top * 0.9 - H;
      x.fillStyle = c;
      x.fillRect(X, Y, w, H);
      for (let i = 0; i < 4; i++)
        for (let j = 0; j * top * 0.07 < H - top * 0.08; j++)
          if (chance(n * 31 + i * 7 + j * 3 + k * 99) > 0.5) {
            x.fillStyle = chance(n + i + j) > 0.5 ? '#ffd97a' : '#ff8fb0';
            x.fillRect(X + w * (0.12 + i * 0.21), Y + top * (0.03 + j * 0.07), w * 0.11, top * 0.035);
          }
    });
  along(W, sc, 0.8, top * 1.3, (X) => {
    x.strokeStyle = '#8b8fa6';
    x.lineWidth = 4;
    x.beginPath();
    x.moveTo(X, top * 0.9);
    x.lineTo(X, top * 0.42);
    x.lineTo(X + top * 0.14, top * 0.38);
    x.stroke();
    x.fillStyle = '#fff3a855';
    x.beginPath();
    x.arc(X + top * 0.15, top * 0.4, top * 0.09, 0, 7);
    x.fill();
    x.fillStyle = '#fff7c0';
    x.beginPath();
    x.arc(X + top * 0.15, top * 0.4, top * 0.03, 0, 7);
    x.fill();
  });
};

export const park = function (x, W, top, sc) {
  along(W, sc, 0.05, top * 1.5, (X, n, v) => cloud(x, X, top * (0.2 + 0.12 * v), top * 0.11, '#fff'));
  along(W, sc, 0.13, top * 0.45, (X, n, v) => {
    const h = top * (0.35 + 0.3 * v);
    x.fillStyle = ['#b9d3e6', '#cfdbe6', '#a9c6dc'][((n % 3) + 3) % 3];
    x.fillRect(X, top * 0.9 - h, top * 0.42, h);
    x.fillStyle = '#ffffff90';
    for (let i = 0; i < 3; i++)
      for (let j = 0; j * top * 0.09 < h - top * 0.1; j++)
        x.fillRect(X + top * (0.06 + i * 0.12), top * 0.94 - h + j * top * 0.09, top * 0.06, top * 0.045);
  });
  along(W, sc, 0.34, top * 1.7, (X) => {
    const b = top * 0.9;
    x.fillStyle = '#8b7bd0';
    x.beginPath();
    x.moveTo(X, b - top * 0.34);
    x.quadraticCurveTo(X + top * 0.08, b, X + top * 0.5, b);
    x.quadraticCurveTo(X + top * 0.92, b, X + top, b - top * 0.34);
    x.lineTo(X + top * 1.08, b - top * 0.34);
    x.lineTo(X + top * 1.08, b);
    x.lineTo(X - top * 0.08, b);
    x.lineTo(X - top * 0.08, b - top * 0.34);
    x.fill();
    disc(x, X + top * 1.4, b - top * 0.36, top * 0.19, '#5fb85a');
    x.fillStyle = '#7a4f2a';
    x.fillRect(X + top * 1.38, b - top * 0.22, top * 0.05, top * 0.22);
  });
};

export const shop = function (x, W, top, sc) {
  x.fillStyle = '#fff';
  along(W, sc, 0.2, top * 1.2, (X) => x.fillRect(X, top * 0.07, top * 0.7, top * 0.035));
  along(W, sc, 0.4, top * 1.25, (X, n) => {
    const b = top * 0.9,
      w = top * 1.12;
    x.fillStyle = '#b8c4cc';
    x.fillRect(X, b - top * 0.66, w, top * 0.66);
    x.fillStyle = ['#e8344f', '#2f6fc4', '#1d8a5a'][((n % 3) + 3) % 3];
    x.fillRect(X, b - top * 0.75, w, top * 0.12);
    x.fillStyle = '#fff';
    x.font = `700 ${top * 0.075}px Mitr,sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(['ลดราคา', 'ของสด', 'ขนม'][((n % 3) + 3) % 3], X + w / 2, b - top * 0.688);
    for (let j = 0; j < 3; j++) {
      const y = b - top * (0.44 - j * 0.19);
      x.fillStyle = '#eef2f4';
      x.fillRect(X + top * 0.03, y - top * 0.16, w - top * 0.06, top * 0.16);
      for (let i = 0; i < 10; i++) {
        const v = chance(n * 37 + j * 11 + i),
          h = top * (0.08 + 0.06 * v);
        x.fillStyle = ['#ffd91a', '#ff8a1c', '#7cc653', '#e8344f', '#4a8be0', '#9c3f8a'][Math.floor(v * 6)];
        x.fillRect(X + top * (0.05 + i * 0.104), y - h, top * 0.08, h);
      }
      x.fillStyle = '#8b98a2';
      x.fillRect(X, y, w, top * 0.02);
    }
  });
};

export const office = function (x, W, top, sc) {
  x.fillStyle = '#c9d6de';
  x.fillRect(0, top * 0.08, W, top * 0.03);
  along(W, sc, 0.14, top * 1.15, (X, n) => {
    const w = top * 0.86;
    x.fillStyle = '#8fcdec';
    x.fillRect(X, top * 0.17, w, top * 0.4);
    x.save();
    x.beginPath();
    x.rect(X, top * 0.17, w, top * 0.4);
    x.clip();
    for (let i = 0; i < 5; i++) {
      x.fillStyle = i % 2 ? '#a9bccb' : '#93aabc';
      x.fillRect(X + (i * w) / 5, top * (0.36 - 0.14 * chance(n * 5 + i)), w / 5 + 1, top * 0.5);
    }
    x.restore();
    x.strokeStyle = '#fff';
    x.lineWidth = top * 0.022;
    x.strokeRect(X, top * 0.17, w, top * 0.4);
    x.beginPath();
    x.moveTo(X + w / 2, top * 0.17);
    x.lineTo(X + w / 2, top * 0.57);
    x.stroke();
  });
  along(W, sc, 0.4, top * 1.35, (X, n) => {
    const b = top * 0.93,
      c = ['#4a8be0', '#0fb5ae', '#ff8a3c'][((n % 3) + 3) % 3];
    x.fillStyle = '#dfe6ea';
    x.fillRect(X, b - top * 0.34, top * 0.86, top * 0.34);
    x.fillStyle = c;
    x.fillRect(X, b - top * 0.37, top * 0.86, top * 0.05);
    x.fillStyle = '#2b3440';
    x.beginPath();
    x.roundRect(X + top * 0.14, b - top * 0.6, top * 0.3, top * 0.2, top * 0.02);
    x.fill();
    x.fillStyle = '#8fe8e2';
    x.fillRect(X + top * 0.16, b - top * 0.58, top * 0.26, top * 0.16);
    x.fillStyle = '#2b3440';
    x.fillRect(X + top * 0.27, b - top * 0.41, top * 0.04, top * 0.05);
    x.fillStyle = '#fff';
    for (let i = 0; i < 3 + (((n % 3) + 3) % 3); i++)
      x.fillRect(X + top * 0.56, b - top * (0.4 + i * 0.035), top * 0.2, top * 0.026);
    x.fillStyle = '#c4643a';
    x.fillRect(X + top * 1.02, b - top * 0.16, top * 0.15, top * 0.16);
    for (const a of [-0.8, -0.35, 0.1, 0.55, 0.95])
      poly(
        x,
        [
          [X + top * 1.08, b - top * 0.15],
          [X + top * 1.095 + Math.sin(a) * top * 0.2, b - top * (0.15 + 0.3 * Math.cos(a))],
          [X + top * 1.13, b - top * 0.15],
        ],
        a > 0 ? '#3f9a55' : '#2f7d43',
      );
  });
};

export const nursery = function (x, W, top, sc, now) {
  along(W, sc, 0.08, top * 0.42, (X, n) => {
    for (const [a, b] of [
      [0.1, 0.2],
      [0.3, 0.48],
    ])
      twinkle(x, X + top * a, top * b, top * 0.035, n % 2 ? '#ffd76a' : '#ffb8d6');
  });
  along(W, sc, 0.16, top * 2.6, (X) => {
    const m = X + top * 0.8,
      b = top * 0.72;
    for (const [q, c] of [
      [0.5, '#ff8fa0'],
      [0.42, '#ffc56a'],
      [0.34, '#fff08a'],
      [0.26, '#9be08a'],
      [0.18, '#8accf5'],
    ]) {
      x.strokeStyle = c;
      x.lineWidth = top * 0.085;
      x.lineCap = 'butt';
      x.beginPath();
      x.arc(m, b, top * q, Math.PI, 0);
      x.stroke();
    }
    cloud(x, m - top * 0.62, b, top * 0.16, '#fff');
    cloud(x, m + top * 0.34, b, top * 0.16, '#fff');
    const w = X + top * 1.75;
    x.strokeStyle = '#c98f63';
    x.lineWidth = top * 0.03;
    x.beginPath();
    x.moveTo(w, -5);
    x.lineTo(w, top * 0.2);
    x.stroke();
    for (let i = 0; i < 4; i++) {
      const a = now / 1400 + i * 1.57,
        q = Math.cos(a) * top * 0.24;
      x.strokeStyle = '#b8a0a8';
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(w, top * 0.2);
      x.lineTo(w + q, top * 0.24);
      x.lineTo(w + q, top * 0.38);
      x.stroke();
      if (i % 2) twinkle(x, w + q, top * 0.42, top * 0.07, '#ffc93a');
      else disc(x, w + q, top * 0.42, top * 0.05, '#8accf5');
    }
  });
  along(W, sc, 0.4, top * 1.9, (X, n) => {
    const b = top * 0.93,
      L = ['ก', 'ข', 'ค', 'ง', 'จ'];
    [
      [0, 0, '#ff6f7f'],
      [0.21, 0, '#4aa5e6'],
      [0.105, 0.2, '#ffc93a'],
    ].forEach(([a, h, c], i) => {
      x.fillStyle = c;
      x.beginPath();
      x.roundRect(X + top * a, b - top * (h + 0.2), top * 0.19, top * 0.19, top * 0.025);
      x.fill();
      x.fillStyle = '#fff';
      x.font = `700 ${top * 0.13}px Mitr,sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(L[(((n * 3 + i) % 5) + 5) % 5], X + top * (a + 0.095), b - top * (h + 0.1));
    });
    const m = X + top * 0.85,
      c = '#b9804c',
      l = '#e6bd8c';
    for (const d of [-1, 1]) {
      disc(x, m + d * top * 0.12, b - top * 0.5, top * 0.065, c);
      disc(x, m + d * top * 0.12, b - top * 0.5, top * 0.035, l);
      oval(x, 1, m + d * top * 0.15, b - top * 0.05, top * 0.09, top * 0.065, c);
    }
    oval(x, 1, m, b - top * 0.17, top * 0.17, top * 0.18, c);
    oval(x, 1, m, b - top * 0.15, top * 0.1, top * 0.12, l);
    disc(x, m, b - top * 0.41, top * 0.145, c);
    oval(x, 1, m, b - top * 0.37, top * 0.065, top * 0.05, l);
    disc(x, m, b - top * 0.39, top * 0.02, '#3a2414');
    for (const d of [-1, 1]) disc(x, m + d * top * 0.055, b - top * 0.44, top * 0.016, '#3a2414');
    const k = X + top * 1.4,
      R = top * 0.15;
    disc(x, k, b - R, R, '#fff');
    for (let i = 0; i < 3; i++) {
      x.fillStyle = ['#ff6f7f', '#4aa5e6', '#ffc93a'][i];
      x.beginPath();
      x.moveTo(k, b - R);
      x.arc(k, b - R, R, i * 2.09 - sc * 0.01, i * 2.09 + 1.05 - sc * 0.01);
      x.fill();
    }
  });
};

export const slides = function (x, W, top, sc) {
  along(W, sc, 0.05, top * 1.5, (X, n, v) => cloud(x, X, top * (0.18 + 0.12 * v), top * 0.11, '#fff'));
  along(W, sc, 0.25, top * 1.6, (X, n) => {
    const b = top * 0.9,
      c = ['#ff5f8f', '#ff8a1c', '#9c6fe0'][((n % 3) + 3) % 3];
    x.fillStyle = '#8aa4b8';
    for (const d of [0.12, 0.3]) x.fillRect(X + top * d, b - top * 0.6, top * 0.03, top * 0.6);
    poly(
      x,
      [
        [X + top * 0.04, b - top * 0.6],
        [X + top * 0.22, b - top * 0.76],
        [X + top * 0.4, b - top * 0.6],
      ],
      '#ffd91a',
    );
    x.lineCap = 'round';
    for (const [k, w] of [
      [c, 0.11],
      ['#ffffff80', 0.035],
    ]) {
      x.strokeStyle = k;
      x.lineWidth = top * w;
      x.beginPath();
      x.moveTo(X + top * 0.26, b - top * 0.52);
      x.bezierCurveTo(
        X + top * 0.75,
        b - top * 0.55,
        X + top * 0.5,
        b - top * 0.12,
        X + top * 1.15,
        b - top * 0.06,
      );
      x.stroke();
    }
    const m = X + top * 1.36;
    x.fillStyle = '#fff';
    x.fillRect(m, b - top * 0.4, top * 0.02, top * 0.4);
    for (let i = 0; i < 4; i++)
      poly(
        x,
        [
          [m - top * (0.2 - i * 0.1), b - top * 0.34],
          [m + top * 0.01, b - top * 0.5],
          [m - top * (0.1 - i * 0.1), b - top * 0.34],
        ],
        i % 2 ? '#fff' : '#e8344f',
      );
  });
};

export const runway = function (x, W, top, sc, now) {
  along(W, sc, 0.12, top * 0.5, (X, n) => {
    const g = x.createLinearGradient(0, top * 0.1, 0, top * 0.95);
    g.addColorStop(0, n % 2 ? '#ff6fae' : '#8a5cf0');
    g.addColorStop(1, '#2b1a3800');
    x.fillStyle = g;
    x.globalAlpha = 0.55 + 0.3 * Math.sin(now / 300 + n);
    x.fillRect(X + top * 0.06, top * 0.1, top * 0.05, top * 0.85);
    x.globalAlpha = 1;
  });
  along(W, sc, 0.2, top * 3.2, (X) => {
    const m = X + top * 1.6;
    x.fillStyle = '#120817';
    x.beginPath();
    x.roundRect(m - top * 0.92, top * 0.16, top * 1.84, top * 0.42, top * 0.06);
    x.fill();
    x.strokeStyle = '#ffd36a';
    x.lineWidth = top * 0.018;
    x.stroke();
    x.fillStyle = '#ffd36a';
    x.font = `700 ${top * 0.25}px Mitr,sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('FASHION', m, top * 0.38);
  });
  for (let i = 0; i < 7; i++) {
    const X = (W * (i + 0.5)) / 7,
      a = Math.sin(now / 900 + i * 1.3) * 0.35;
    x.save();
    x.translate(X, -top * 0.02);
    x.rotate(a);
    const g = x.createLinearGradient(0, 0, 0, top * 1.05);
    g.addColorStop(0, '#fff6e0a0');
    g.addColorStop(1, '#fff6e000');
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(-top * 0.03, 0);
    x.lineTo(top * 0.03, 0);
    x.lineTo(top * 0.2, top * 1.05);
    x.lineTo(-top * 0.2, top * 1.05);
    x.fill();
    x.fillStyle = '#0c0a10';
    x.fillRect(-top * 0.05, -top * 0.02, top * 0.1, top * 0.08);
    x.restore();
  }
  along(W, sc, 0.55, top * 0.3, (X, n) =>
    cameraman(x, X + top * 0.15, top * 0.93, top * 0.36, n, now, n % 2 ? 1 : -1),
  );
};
