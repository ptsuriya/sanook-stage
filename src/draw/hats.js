import { drawHd } from './heads.js';
import { kitOf } from './kit.js';
import { disc, limb, twinkle } from './primitives.js';

export const newCanvas = (width, height) =>
  Object.assign(document.createElement('canvas'), { width, height });
/* where the hair of a drawn head ends: [sideways, height] in head heights from the chin */
const CROWN = [0, -0.93];
/* Santa hat for a head hs tall whose chin is at 0,0 */
export const santaHat = (x, hs, c = '#e8344f', e = '#7d0820') => {
  x.save();
  x.scale(hs, hs);
  x.lineJoin = 'round';
  x.beginPath();
  x.moveTo(-0.37, -0.84);
  x.bezierCurveTo(-0.33, -1.2, -0.04, -1.42, 0.18, -1.32);
  x.bezierCurveTo(0.36, -1.24, 0.45, -1.1, 0.48, -0.92);
  x.bezierCurveTo(0.37, -1.02, 0.28, -1.05, 0.22, -1.03);
  x.bezierCurveTo(0.32, -0.96, 0.36, -0.9, 0.36, -0.84);
  x.closePath();
  x.strokeStyle = e;
  x.lineWidth = 0.035;
  x.stroke();
  x.fillStyle = c;
  x.fill();
  x.fillStyle = '#fff';
  x.beginPath();
  x.roundRect(-0.43, -0.93, 0.86, 0.18, 0.09);
  x.fill();
  x.beginPath();
  x.arc(0.5, -0.9, 0.09, 0, 7);
  x.fill();
  x.restore();
};

/* a photo head with antlers and ears */
let antlerPic = null;

const antlers = () => {
  if (antlerPic) return antlerPic;
  const c = document.createElement('canvas'),
    x = c.getContext('2d'),
    z = 240;
  c.width = 400;
  c.height = 300;
  x.translate(200, 392);
  const L = (p, w) =>
    limb(
      x,
      p.map(([a, b]) => [a * z, b * z]),
      z * w,
      '#8a5a33',
    );
  for (const d of [-1, 1]) {
    L(
      [
        [d * 0.1, -0.78],
        [d * 0.22, -1.08],
        [d * 0.45, -1.24],
        [d * 0.52, -1.48],
      ],
      0.062,
    );
    L(
      [
        [d * 0.22, -1.08],
        [d * 0.15, -1.33],
      ],
      0.05,
    );
    L(
      [
        [d * 0.37, -1.19],
        [d * 0.33, -1.43],
      ],
      0.05,
    );
    L(
      [
        [d * 0.45, -1.24],
        [d * 0.66, -1.31],
      ],
      0.05,
    );
    x.save();
    x.translate(d * z * 0.27, -z * 0.68);
    x.rotate(d * 1.05);
    x.fillStyle = '#8a5a33';
    x.beginPath();
    x.ellipse(0, -z * 0.17, z * 0.085, z * 0.21, 0, 0, 7);
    x.fill();
    x.fillStyle = '#e9b9a4';
    x.beginPath();
    x.ellipse(0, -z * 0.2, z * 0.042, z * 0.13, 0, 0, 7);
    x.fill();
    x.restore();
  }
  return (antlerPic = c);
};

export const antlered = (x, r, hs, rot, c1) => {
  const k = hs / 240;
  x.save();
  x.rotate(rot);
  x.drawImage(antlers(), -200 * k, -392 * k, 400 * k, 300 * k);
  x.restore();
  drawHd(x, r, hs, rot, c1);
};

/* the antlers of the group photo: gold garland, coloured lights and baubles, with holly on the headband */
let finePic = null;

const fineAntlers = () => {
  if (finePic) return finePic;
  const c = newCanvas(400, 330),
    x = c.getContext('2d'),
    z = 240,
    X = (a) => 200 + a * z,
    Y = (b) => 422 + b * z;
  x.drawImage(antlers(), 0, 30);
  x.lineCap = 'round';
  for (const d of [-1, 1]) {
    x.strokeStyle = '#2b061060';
    x.lineWidth = 9;
    const wind = () => {
      x.beginPath();
      for (let i = 0; i <= 40; i++) {
        const t = i / 40,
          a = d * (t < 0.5 ? 0.1 + 0.24 * t : 0.22 + 0.6 * (t - 0.5)),
          b = t < 0.5 ? -0.8 - 0.56 * t : -1.08 - 0.78 * (t - 0.5);
        const q = Math.sin(t * 26) * 0.032;
        i ? x.lineTo(X(a + q), Y(b + q * 0.6)) : x.moveTo(X(a + q), Y(b + q * 0.6));
      }
      x.stroke();
    };
    wind();
    x.strokeStyle = '#ffd91a';
    x.lineWidth = 5;
    wind();
    for (const [a, b, k, R] of [
      [0.52, -1.5, '#ffd91a', 9],
      [0.15, -1.35, '#ff5a6e', 9],
      [0.33, -1.45, '#7dffb0', 9],
      [0.67, -1.31, '#8fd3ff', 9],
    ]) {
      disc(x, X(d * a), Y(b), R * 2, k + '50');
      disc(x, X(d * a), Y(b), R + 2, '#2b0610');
      disc(x, X(d * a), Y(b), R, k);
      disc(x, X(d * a) - 3, Y(b) - 3, 3, '#fff');
    }
    for (const [a, b, k] of [
      [0.4, -1.06, '#e8344f'],
      [0.24, -0.98, '#3f7fd6'],
    ]) {
      x.strokeStyle = '#ffd91a';
      x.lineWidth = 2.5;
      x.beginPath();
      x.moveTo(X(d * a), Y(b - 0.1));
      x.lineTo(X(d * a), Y(b));
      x.stroke();
      disc(x, X(d * a), Y(b) + 10, 14, '#2b0610');
      disc(x, X(d * a), Y(b) + 10, 12, k);
      disc(x, X(d * a) - 4, Y(b) + 6, 3.5, '#ffffffc0');
    }
  }
  return (finePic = c);
};

const hollyBand = (x, z) => {
  for (const d of [-1, 1]) {
    x.save();
    x.scale(d, 1);
    x.rotate(-0.25);
    x.fillStyle = '#0c5433';
    x.beginPath();
    x.ellipse(z * 0.13, 0, z * 0.135, z * 0.062, 0, 0, 7);
    x.fill();
    x.fillStyle = '#2f9a4f';
    x.beginPath();
    x.ellipse(z * 0.13, 0, z * 0.115, z * 0.045, 0, 0, 7);
    x.fill();
    x.restore();
  }
  for (const [a, b] of [
    [-0.04, 0.02],
    [0.045, 0.02],
    [0, -0.045],
  ]) {
    disc(x, a * z, b * z, z * 0.05, '#7d0820');
    disc(x, a * z, b * z, z * 0.04, '#e8344f');
    disc(x, a * z - z * 0.012, b * z - z * 0.012, z * 0.012, '#fff');
  }
};

export const hatted = (x, r, hs, rot, c1) => {
  x.save();
  x.rotate(rot);
  /* in the group photo what they wear is small and sits on top, clear of the faces behind: hats for the leaders, antlers for everybody else */
  if (r.festive) {
    const k = hs / 240,
      [cx, cy] = CROWN;
    if (!r.hat) {
      x.save();
      x.translate(cx * hs * 0.7, (cy + 0.6) * hs);
      x.scale(0.66 * k, 0.66 * k);
      x.drawImage(fineAntlers(), -200, -422);
      x.restore();
    }
    x.rotate(-rot);
    drawHd(x, r, hs, rot, c1);
    x.rotate(rot);
    if (r.hat) {
      x.translate(cx * hs, (cy + 0.6) * hs);
      x.rotate(0.04);
      santaHat(x, hs * 0.62, ...r.hat);
    } else {
      x.translate(cx * hs, (cy + 0.05) * hs);
      hollyBand(x, hs * 0.8);
    }
  } else {
    x.rotate(-rot);
    drawHd(x, r, hs, rot, c1);
    x.rotate(rot);
    santaHat(x, hs);
  }
  x.restore();
};

/* a baby's bonnet round the photo head, tied under the chin */
export const bonnet = (x, r, hs, rot, c1) => {
  const c2 = kitOf(r)[1],
    fr = c1 === '#ffffff' ? '#ffb8d6' : '#ffffff';
  x.save();
  x.rotate(rot);
  x.scale(hs, hs);
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * (0.86 + i * 0.107);
    disc(x, Math.cos(a) * 0.5, -0.47 + Math.sin(a) * 0.56, 0.1, fr);
  }
  x.fillStyle = c1;
  x.beginPath();
  x.ellipse(0, -0.47, 0.51, 0.56, 0, Math.PI * 0.86, Math.PI * 2.14);
  x.fill();
  x.restore();
  drawHd(x, r, hs * 0.97, rot, c1);
  x.save();
  x.rotate(rot);
  x.scale(hs, hs);
  x.strokeStyle = c1;
  x.lineWidth = 0.1;
  x.lineCap = 'round';
  x.beginPath();
  x.ellipse(0, -0.47, 0.43, 0.5, 0, Math.PI * 1.13, Math.PI * 1.87);
  x.stroke();
  x.strokeStyle = fr;
  x.lineWidth = 0.035;
  x.beginPath();
  x.ellipse(0, -0.47, 0.385, 0.455, 0, Math.PI * 1.13, Math.PI * 1.87);
  x.stroke();
  for (const d of [-1, 1]) {
    x.fillStyle = c2;
    x.beginPath();
    x.ellipse(d * 0.1, 0.03, 0.1, 0.06, d * 0.35, 0, 7);
    x.fill();
  }
  disc(x, 0, 0.03, 0.04, c1 === '#ffffff' ? '#ff6fae' : c1);
  x.restore();
};

/* big feathered hair round the photo head, in head heights from the neck; v makes it bounce */
const LOCKS = [
  ['#4a2414', '#9a5a30', '#f0b878'],
  ['#1a1216', '#4b343d', '#b59aa6'],
  ['#8a5a1f', '#dca744', '#fff0b0'],
  ['#6e1f16', '#c4502f', '#ffb088'],
];

const WIG = { w: 2.1, up: 1.42, h: 1.85, px: 230 };

const wigs = [];

const wig = (k, front) =>
  (wigs[k * 2 + (front ? 1 : 0)] ??= (() => {
    const c = newCanvas(WIG.w * WIG.px, WIG.h * WIG.px),
      x = c.getContext('2d'),
      v = 0;
    x.scale(WIG.px, WIG.px);
    x.translate(WIG.w / 2, WIG.up);
    const [dk, md, hi] = LOCKS[k],
      sh = (d, p, c) => {
        x.fillStyle = c;
        x.beginPath();
        x.moveTo(d * p[0], p[1]);
        for (let i = 2; i < p.length; i += 6)
          x.bezierCurveTo(d * p[i], p[i + 1], d * p[i + 2], p[i + 3], d * p[i + 4], p[i + 5]);
        x.closePath();
        x.fill();
      },
      ln = (d, p, c, w) => {
        x.strokeStyle = c;
        x.lineWidth = w;
        x.lineCap = 'round';
        x.beginPath();
        x.moveTo(d * p[0], p[1]);
        x.bezierCurveTo(d * p[2], p[3], d * p[4], p[5], d * p[6], p[7]);
        x.stroke();
      };
    if (!front) {
      for (const d of [-1, 1]) {
        const w = v * d * 0.05;
        sh(
          d,
          [
            0,
            -1.17,
            0.5,
            -1.2,
            0.72,
            -0.88,
            0.63,
            -0.56,
            0.58,
            -0.34,
            0.74,
            -0.2 + w,
            0.95,
            -0.2 + w,
            0.84,
            0.02 + w,
            0.62,
            0.08,
            0.46,
            0.02,
            0.56,
            0.1,
            0.72,
            0.1 + w,
            0.82,
            0.05 + w,
            0.68,
            0.2 + w,
            0.3,
            0.16,
            0,
            0.1,
          ],
          dk,
        );
        sh(
          d,
          [
            0.1,
            -1.1,
            0.5,
            -1.1,
            0.64,
            -0.84,
            0.55,
            -0.52,
            0.52,
            -0.3,
            0.64,
            -0.16 + w,
            0.82,
            -0.14 + w,
            0.7,
            -0.02 + w,
            0.5,
            -0.02,
            0.4,
            -0.16,
            0.46,
            0.02,
            0.54,
            0.08 + w,
            0.66,
            0.08 + w,
            0.5,
            0.16,
            0.34,
            0.1,
            0.26,
            -0.02,
          ],
          md,
        );
      }
    } else {
      for (const d of [-1, 1]) {
        const w = v * d * 0.05;
        sh(
          d,
          [
            -0.03,
            -1.1,
            0.3,
            -1.17,
            0.6,
            -0.96,
            0.56,
            -0.64,
            0.54,
            -0.46,
            0.66,
            -0.36 + w,
            0.84,
            -0.38 + w,
            0.7,
            -0.2 + w,
            0.46,
            -0.26,
            0.42,
            -0.52,
            0.4,
            -0.74,
            0.24,
            -0.9,
            -0.03,
            -0.93,
          ],
          md,
        );
        sh(
          d,
          [
            0.44,
            -0.5,
            0.42,
            -0.22,
            0.54,
            -0.08 + w,
            0.78,
            -0.02 + w,
            0.6,
            0.12 + w,
            0.38,
            0.04,
            0.37,
            -0.22,
            0.36,
            -0.34,
            0.38,
            -0.44,
            0.44,
            -0.5,
          ],
          md,
        );
        ln(d, [0.06, -1.04, 0.34, -1.08, 0.52, -0.9, 0.5, -0.64], hi, 0.035);
        ln(d, [0.5, -0.6, 0.5, -0.42, 0.6, -0.33 + w, 0.76, -0.35 + w], hi, 0.03);
        ln(d, [0.43, -0.36, 0.44, -0.14, 0.54, -0.05 + w, 0.7, -0.01 + w], hi, 0.028);
        ln(d, [0.16, -1.0, 0.36, -0.98, 0.46, -0.84, 0.46, -0.68], '#ffffffc0', 0.022);
        ln(d, [0.58, -0.86, 0.64, -0.74, 0.63, -0.6, 0.6, -0.52], '#ffffffa0', 0.028);
      }
      x.fillStyle = '#ffd91a';
      x.strokeStyle = '#a87400';
      x.lineWidth = 0.014;
      x.beginPath();
      x.moveTo(-0.24, -1.08);
      x.lineTo(-0.2, -1.22);
      x.lineTo(-0.11, -1.14);
      x.lineTo(0, -1.32);
      x.lineTo(0.11, -1.14);
      x.lineTo(0.2, -1.22);
      x.lineTo(0.24, -1.08);
      x.quadraticCurveTo(0, -1.16, -0.24, -1.08);
      x.fill();
      x.stroke();
      disc(x, 0, -1.19, 0.032, '#ff6fae');
      for (const d of [-1, 1]) {
        disc(x, d * 0.2, -1.22, 0.02, '#fff');
        x.strokeStyle = '#ffffff';
        disc(x, d * 0.41, -0.27, 0.026, '#fff');
      }
    }
    return c;
  })());

export const glam = (x, r, hs, rot, c1, v = 0) => {
  const lay = (f) => {
    x.save();
    x.rotate(rot);
    x.scale(hs * 0.74, hs * 0.9);
    x.transform(1, 0, v * 0.05, 1 + v * 0.025, 0, 0);
    x.drawImage(wig(r.no % 4, f), -WIG.w / 2, -WIG.up, WIG.w, WIG.h);
    if (f)
      for (const d of [-1, 1])
        twinkle(x, d * 0.41, -0.2, 0.05 + 0.03 * Math.sin(performance.now() / 130 + d), '#fff6c0');
    x.restore();
  };
  lay(false);
  drawHd(x, r, hs, rot, c1);
  lay(true);
};
