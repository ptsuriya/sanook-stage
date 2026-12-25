/* Race clothes, and the parts most athletes share. */
import { drawHd } from './heads.js';
import { joint, limb } from './primitives.js';

export const KIT = [
  ['#e8344f', '#7d0820'],
  ['#0fb5ae', '#056260'],
  ['#ffd91a', '#c4122f'],
  ['#2f6fc4', '#16325c'],
  ['#ff6fae', '#a8185f'],
  ['#ff8a1c', '#5a2d16'],
  ['#9c3f8a', '#4b1741'],
  ['#ffffff', '#2f6fc4'],
  ['#7cc653', '#1d6b2c'],
];

export const kitOf = (r) => KIT[(r.no - 1) % KIT.length];

export const tag = (x, r, X, Y, s, rot) => {
  x.save();
  x.translate(X, Y);
  x.rotate(rot);
  x.fillStyle = '#fff';
  x.beginPath();
  x.roundRect(-s * 0.065, -s * 0.05, s * 0.13, s * 0.1, s * 0.015);
  x.fill();
  x.fillStyle = '#2b0610';
  x.font = `700 ${s * 0.085}px Mitr,sans-serif`;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(r.no, 0, s * 0.003);
  x.restore();
};

/* seated or crouched rider: far side is drawn by the caller, this is torso, number, near arm and head */
export const torso = (x, r, s, hip, sh, hand, hd = 0.46, rot = 0) => {
  const [c1, c2] = KIT[(r.no - 1) % KIT.length];
  limb(x, [hip, sh], s * 0.15, c1);
  limb(x, [hip, [hip[0] + s * 0.01, hip[1] - s * 0.02]], s * 0.155, c2);
  tag(
    x,
    r,
    (hip[0] + sh[0]) / 2 - s * 0.03,
    (hip[1] + sh[1]) / 2 - s * 0.01,
    s * 0.92,
    Math.atan2(sh[0] - hip[0], hip[1] - sh[1]),
  );
  if (hand) {
    const e = joint(sh, hand, s * 0.14, s * 0.14, 1);
    limb(x, [sh, e], s * 0.058, c1);
    limb(x, [e, hand], s * 0.045, '#f0bd92');
    x.fillStyle = '#f0bd92';
    x.beginPath();
    x.arc(hand[0], hand[1], s * 0.032, 0, 7);
    x.fill();
  }
  x.save();
  x.translate(sh[0] + s * 0.02, sh[1] - s * 0.03);
  drawHd(x, r, s * hd, rot, c1);
  x.restore();
};

/* four-legged gait: one leg from the body down */
export const gait = (x, s, q, sp, X, Y, o, len, w, c, hoof) => {
  const a = Math.sin(q + o) * 0.75 * sp,
    kx = X + Math.sin(a) * len * 0.52,
    ky = Y + Math.cos(a) * len * 0.5,
    b = a - Math.max(0, Math.cos(q + o)) * sp,
    fx = kx + Math.sin(b) * len * 0.5,
    fy = ky + Math.cos(b) * len * 0.5;
  limb(
    x,
    [
      [X * s, Y * s],
      [kx * s, ky * s],
      [fx * s, fy * s],
    ],
    s * w,
    c,
  );
  limb(
    x,
    [
      [fx * s, fy * s],
      [(fx + 0.02) * s, fy * s],
    ],
    s * w * 0.8,
    hoof,
  );
};

export const wake = (x, r, s, c, w) => {
  if (r.up) return;
  x.fillStyle = c;
  x.beginPath();
  x.moveTo(-s * w, s * 0.1);
  for (let i = 0; i <= 12; i++) x.lineTo(-s * w + (i * s * w) / 6, Math.sin(i * 1.3 + r.ph) * s * 0.01);
  x.lineTo(s * w, s * 0.1);
  x.fill();
  x.strokeStyle = '#ffffffc0';
  x.lineWidth = s * 0.013;
  x.beginPath();
  for (let i = 0; i <= 12; i++) {
    const X = -s * w + (i * s * w) / 6,
      Y = Math.sin(i * 1.3 + r.ph) * s * 0.01;
    i ? x.lineTo(X, Y) : x.moveTo(X, Y);
  }
  x.stroke();
};
