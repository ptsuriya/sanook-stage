import { antlered } from '../hats.js';
import { KIT, gait, kitOf, tag, torso, wake } from '../kit.js';
import { curve, limb, oval, poly } from '../primitives.js';

export const buffalo = (x, r, s, sp) => {
  const q = r.ph * 0.85,
    S = (a, b) => [a * s, b * s],
    D = '#4a4650',
    F = '#35323a',
    g = Math.sin(q) * sp;
  x.translate(0, -Math.abs(Math.cos(q)) * s * 0.05 * sp);
  x.rotate(g * 0.05);
  const leg = (X, o, c) => {
    const a = Math.sin(q + o) * 0.75 * sp,
      k = [X + Math.sin(a) * 0.11, -0.2 + Math.cos(a) * 0.1],
      b = a - Math.max(0, Math.cos(q + o)) * sp;
    const f = [k[0] + Math.sin(b) * 0.1, k[1] + Math.cos(b) * 0.1];
    limb(x, [S(X, -0.2), S(...k), S(...f)], s * 0.065, c);
    limb(x, [S(...f), S(f[0] + 0.02, f[1])], s * 0.05, '#1d1b20');
  };
  leg(-0.2, 0.6, F);
  leg(0.17, 3.4, F);
  limb(x, [S(-0.3, -0.32), S(-0.38, -0.27 + g * 0.03), S(-0.41, -0.16 + g * 0.05)], s * 0.022, F);
  x.fillStyle = D;
  x.beginPath();
  x.ellipse(-s * 0.03, -s * 0.28, s * 0.29, s * 0.135, 0, 0, 7);
  x.fill();
  limb(x, [S(0.18, -0.31), S(0.33, -0.33)], s * 0.15, D);
  leg(-0.23, 0, D);
  leg(0.2, 2.8, D);
  x.save();
  x.translate(s * 0.36, -s * 0.35);
  x.rotate(0.25 + g * 0.12);
  x.lineCap = 'round';
  for (const [y, c] of [
    [-0.05, '#bdb3a0'],
    [-0.07, '#efe6d2'],
  ]) {
    x.strokeStyle = c;
    x.lineWidth = s * 0.035;
    x.beginPath();
    x.moveTo(0, s * y);
    x.quadraticCurveTo(-s * 0.06, s * (y - 0.12), -s * 0.2, s * (y - 0.1));
    x.stroke();
  }
  x.fillStyle = D;
  x.beginPath();
  x.ellipse(s * 0.05, 0, s * 0.12, s * 0.07, 0.35, 0, 7);
  x.fill();
  x.fillStyle = '#7d7680';
  x.beginPath();
  x.ellipse(s * 0.13, s * 0.035, s * 0.045, s * 0.05, 0.35, 0, 7);
  x.fill();
  x.fillStyle = '#1d1b20';
  x.beginPath();
  x.arc(s * 0.15, s * 0.025, s * 0.011, 0, 7);
  x.fill();
  x.fillStyle = '#fff';
  x.beginPath();
  x.arc(s * 0.05, -s * 0.025, s * 0.019, 0, 7);
  x.fill();
  x.fillStyle = '#1d1b20';
  x.beginPath();
  x.arc(s * 0.055, -s * 0.025, s * 0.01, 0, 7);
  x.fill();
  limb(
    x,
    [
      [-s * 0.03, -s * 0.01],
      [-s * 0.1, s * 0.02],
    ],
    s * 0.035,
    F,
  );
  x.restore();
  const c2 = KIT[(r.no - 1) % KIT.length][1];
  limb(x, [S(-0.13, -0.39), S(0.03, -0.39)], s * 0.05, c2);
  const hand = S(0.14, -0.46);
  x.strokeStyle = '#e6c58c';
  x.lineWidth = s * 0.012;
  x.beginPath();
  x.moveTo(...hand);
  x.quadraticCurveTo(s * 0.28, -s * 0.34, s * 0.42, -s * 0.3);
  x.stroke();
  limb(x, [S(-0.05, -0.42), S(0.07, -0.33), S(0.02, -0.2)], s * 0.06, '#f0bd92');
  limb(x, [S(0.02, -0.2), S(0.07, -0.19)], s * 0.045, '#fff');
  torso(x, r, s, S(-0.06, -0.43), S(0.01 + g * 0.02, -0.62), hand, 0.44, g * 0.07);
};

export const elephant = (x, r, s, sp) => {
  const [c1] = kitOf(r),
    q = r.ph * 0.6,
    S = (a, b) => [a * s, b * s],
    D = '#8e93a3',
    F = '#737888',
    g = Math.sin(q) * (sp || 0.2);
  x.translate(0, -Math.abs(Math.cos(q)) * s * 0.025 * sp);
  x.rotate(g * 0.025);
  gait(x, s, q, sp * 0.7, -0.18, -0.22, 0.6, 0.21, 0.1, F, '#d9d4c8');
  gait(x, s, q, sp * 0.7, 0.15, -0.22, 3.6, 0.21, 0.1, F, '#d9d4c8');
  curve(x, s, [-0.31, -0.4, -0.38, -0.3, -0.36 + g * 0.03, -0.2], 0.02, F);
  oval(x, s, -0.03, -0.36, 0.31, 0.19, D);
  gait(x, s, q, sp * 0.7, -0.21, -0.22, 0, 0.21, 0.1, D, '#efeade');
  gait(x, s, q, sp * 0.7, 0.17, -0.22, 3, 0.21, 0.1, D, '#efeade');
  poly(x, [S(-0.2, -0.52), S(0.1, -0.53), S(0.13, -0.3), S(-0.23, -0.3)], c1, s * 0.012);
  poly(x, [S(-0.23, -0.33), S(0.125, -0.33), S(0.13, -0.29), S(-0.235, -0.29)], '#ffd91a');
  oval(x, s, 0.3, -0.45, 0.13, 0.135, D);
  limb(x, [S(0.39, -0.42), S(0.45, -0.3), S(0.45 + g * 0.03, -0.17), S(0.5 + g * 0.05, -0.12)], s * 0.065, D);
  curve(x, s, [0.36, -0.34, 0.4, -0.25, 0.49, -0.28], 0.028, '#fff8e6');
  oval(x, s, 0.36, -0.48, 0.018, 0.018, '#1d1b20');
  x.save();
  x.translate(s * 0.22, -s * 0.47);
  x.scale(1 - 0.22 * Math.abs(Math.sin(r.ph * 0.45)), 1);
  oval(x, s, 0, 0.03, 0.1, 0.14, F);
  oval(x, s, 0.005, 0.03, 0.07, 0.105, '#c9a3ab');
  x.restore();
  limb(x, [S(-0.05, -0.54), S(0.06, -0.46), S(0.04, -0.36)], s * 0.055, '#f0bd92');
  torso(x, r, s, S(-0.06, -0.54), S(-0.02 + g * 0.015, -0.7), S(0.13, -0.56), 0.41, g * 0.05);
};

export const horse = (x, r, s, sp) => {
  const q = r.ph * 0.95,
    S = (a, b) => [a * s, b * s],
    [D, F, M] = [
      ['#8a4f2a', '#6b3b1e', '#2f1b12'],
      ['#4a3a36', '#35292a', '#15100f'],
      ['#d9b38a', '#b98f64', '#fff4de'],
      ['#f2eee6', '#cfc8bb', '#a9a093'],
    ][r.no % 4],
    g = Math.sin(q) * sp;
  x.translate(0, -Math.abs(Math.cos(q)) * s * 0.06 * sp);
  x.rotate(g * 0.06);
  gait(x, s, q, sp * 1.15, -0.19, -0.29, 0.6, 0.29, 0.048, F, '#1d1b20');
  gait(x, s, q, sp * 1.15, 0.15, -0.29, 3.4, 0.29, 0.048, F, '#1d1b20');
  for (const v of [0, 0.03, 0.06])
    curve(x, s, [-0.24, -0.38, -0.36, -0.42 + g * 0.05, -0.45, -0.24 + v + g * 0.06], 0.032, M);
  oval(x, s, -0.03, -0.35, 0.25, 0.105, D);
  limb(x, [S(0.14, -0.37), S(0.29, -0.57)], s * 0.1, D);
  gait(x, s, q, sp * 1.15, -0.2, -0.29, 0, 0.29, 0.052, D, '#1d1b20');
  gait(x, s, q, sp * 1.15, 0.17, -0.29, 2.8, 0.29, 0.052, D, '#1d1b20');
  for (let i = 0; i < 4; i++)
    curve(
      x,
      s,
      [
        0.27 - i * 0.04,
        -0.63 + i * 0.055,
        0.2 - i * 0.04,
        -0.62 + i * 0.05 + g * 0.02,
        0.13 - i * 0.04,
        -0.55 + i * 0.05,
      ],
      0.035,
      M,
    );
  limb(x, [S(0.3, -0.585), S(0.42, -0.5)], s * 0.082, D);
  poly(x, [S(0.25, -0.62), S(0.27, -0.71), S(0.31, -0.62)], D);
  oval(x, s, 0.335, -0.585, 0.014, 0.014, '#1d1b20');
  oval(x, s, 0.435, -0.5, 0.009, 0.009, '#1d1b20');
  limb(x, [S(-0.12, -0.44), S(0.05, -0.44)], s * 0.04, kitOf(r)[1]);
  curve(x, s, [0.14, -0.48, 0.26, -0.42, 0.41, -0.47], 0.012, '#2b0610');
  limb(x, [S(-0.04, -0.46), S(0.06, -0.36), S(0.02, -0.23)], s * 0.055, '#f0bd92');
  limb(x, [S(0.02, -0.23), S(0.07, -0.22)], s * 0.045, '#fff');
  torso(x, r, s, S(-0.06, -0.47), S(-0.0 + g * 0.02, -0.64), S(0.14, -0.49), 0.42, g * 0.06);
};

export const dino = (x, r, s, sp) => {
  const q = r.ph * 0.75,
    S = (a, b) => [a * s, b * s],
    [D, F, L] = [
      ['#5fae4a', '#458536', '#cfe8a0'],
      ['#3f9c8f', '#2c7469', '#bfeadf'],
      ['#d07f3a', '#a45f24', '#ffe0ae'],
      ['#8d6cc2', '#6a4d99', '#e0d0f5'],
    ][r.no % 4],
    g = Math.sin(q) * (sp || 0.15);
  x.translate(0, -Math.abs(Math.cos(q)) * s * 0.05 * sp);
  x.rotate(g * 0.04);
  gait(x, s, q, sp, -0.02, -0.26, Math.PI, 0.27, 0.09, F, F);
  x.fillStyle = D;
  x.beginPath();
  x.moveTo(-s * 0.06, -s * 0.46);
  x.quadraticCurveTo(-s * 0.3, -s * 0.4, -s * 0.52, -s * (0.36 + g * 0.08));
  x.quadraticCurveTo(-s * 0.3, -s * 0.22, -s * 0.06, -s * 0.2);
  x.fill();
  oval(x, s, 0.01, -0.34, 0.2, 0.145, D, -0.25);
  limb(x, [S(0.12, -0.4), S(0.25, -0.53)], s * 0.13, D);
  oval(x, s, 0.08, -0.29, 0.13, 0.075, L, -0.45);
  for (let i = 0; i < 4; i++)
    poly(
      x,
      [
        S(-0.42 + i * 0.09, -0.36 - i * 0.02),
        S(-0.39 + i * 0.09, -0.45 - i * 0.02),
        S(-0.34 + i * 0.09, -0.38 - i * 0.02),
      ],
      '#ffd91a',
    );
  const m = 0.05 + 0.05 * Math.abs(Math.sin(r.ph * 0.5));
  x.save();
  x.translate(s * 0.27, -s * 0.55);
  poly(
    x,
    [
      [0, s * 0.02],
      [s * 0.21, s * (0.03 + m)],
      [s * 0.19, s * (0.07 + m)],
      [-s * 0.02, s * 0.1],
    ],
    F,
  );
  poly(
    x,
    [
      [-s * 0.07, s * 0.03],
      [-s * 0.04, -s * 0.075],
      [s * 0.1, -s * 0.085],
      [s * 0.24, -s * 0.02],
      [s * 0.24, s * 0.035],
    ],
    D,
    s * 0.012,
  );
  for (let i = 0; i < 4; i++)
    poly(
      x,
      [
        [s * (0.08 + i * 0.042), s * 0.034],
        [s * (0.1 + i * 0.042), s * 0.07],
        [s * (0.118 + i * 0.042), s * 0.034],
      ],
      '#fff',
    );
  oval(x, s, 0.05, -0.035, 0.026, 0.026, '#fff');
  oval(x, s, 0.057, -0.035, 0.013, 0.013, '#1d1b20');
  oval(x, s, 0.205, -0.015, 0.009, 0.009, '#1d1b20');
  x.restore();
  limb(x, [S(0.17, -0.34), S(0.23, -0.29 + g * 0.02), S(0.27, -0.32 + g * 0.03)], s * 0.03, F);
  gait(x, s, q, sp, -0.05, -0.27, 0, 0.28, 0.1, D, D);
  limb(x, [S(-0.07, -0.46), S(0.03, -0.39), S(0.0, -0.27)], s * 0.055, '#f0bd92');
  limb(x, [S(0, -0.27), S(0.05, -0.26)], s * 0.045, '#fff');
  torso(x, r, s, S(-0.09, -0.48), S(-0.05 + g * 0.02, -0.65), S(0.12, -0.5), 0.42, g * 0.06);
};

export const snail = (x, r, s, sp) => {
  const [c1, c2] = kitOf(r),
    S = (a, b) => [a * s, b * s],
    q = r.ph * 0.6,
    g = Math.sin(q) * (sp || 0.25),
    st = 1 + 0.07 * g,
    D = '#e8b878',
    F = '#c98f52';
  x.scale(st, 2 - st);
  curve(x, s, [-0.36, -0.012, -0.55, -0.004, -0.75, -0.012], 0.026, '#efffe0b0');
  x.fillStyle = D;
  x.strokeStyle = '#2b061066';
  x.lineWidth = s * 0.02;
  x.beginPath();
  x.moveTo(-s * 0.42, 0);
  x.quadraticCurveTo(-s * 0.3, -s * 0.13, -s * 0.05, -s * 0.13);
  x.quadraticCurveTo(s * 0.16, -s * 0.12, s * 0.2, -s * 0.26);
  x.quadraticCurveTo(s * 0.24, -s * 0.41, s * 0.36, -s * 0.38);
  x.quadraticCurveTo(s * 0.47, -s * 0.35, s * 0.43, -s * 0.22);
  x.quadraticCurveTo(s * 0.38, -s * 0.05, s * 0.32, 0);
  x.closePath();
  x.stroke();
  x.fill();
  x.strokeStyle = F;
  x.lineWidth = s * 0.014;
  for (let i = 0; i < 8; i++) {
    const X = -0.33 + ((((i * 0.085 - r.ph * 0.02) % 0.64) + 0.64) % 0.64);
    x.beginPath();
    x.moveTo(X * s, -s * 0.004);
    x.lineTo((X + 0.02) * s, -s * 0.04);
    x.stroke();
  }
  for (const [a, b] of [
    [0.3, 0.29],
    [0.39, 0.44],
  ]) {
    curve(x, s, [a, -0.36, a, -0.46, b + g * 0.02, -0.52], 0.024, D);
    oval(x, s, b + g * 0.02, -0.535, 0.036, 0.036, '#fff');
    oval(x, s, b + g * 0.02 + 0.012, -0.535, 0.018, 0.018, '#1d1b20');
  }
  curve(x, s, [0.33, -0.24, 0.38, -0.2, 0.41, -0.26], 0.014, '#7d3b1e');
  oval(x, s, 0.3, -0.25, 0.025, 0.018, '#ff9c8a');
  x.strokeStyle = '#2b061066';
  x.lineWidth = s * 0.02;
  x.fillStyle = c1;
  x.beginPath();
  x.arc(-s * 0.11, -s * 0.25, s * 0.2, 0, 7);
  x.stroke();
  x.fill();
  x.strokeStyle = c2;
  x.lineWidth = s * 0.032;
  x.beginPath();
  for (let i = 0; i <= 40; i++) {
    const a = i * 0.34 - 0.4,
      R = 0.175 * (1 - i / 43);
    x[i ? 'lineTo' : 'moveTo']((-0.11 + Math.cos(a) * R) * s, (-0.25 + Math.sin(a) * R) * s);
  }
  x.stroke();
  curve(x, s, [0.1, -0.47, 0.2, -0.33, 0.29, -0.33], 0.012, '#2b0610');
  limb(x, [S(-0.08, -0.46), S(0.06, -0.4), S(0.06, -0.27)], s * 0.055, '#f0bd92');
  limb(x, [S(0.06, -0.27), S(0.11, -0.26)], s * 0.045, '#fff');
  torso(x, r, s, S(-0.1, -0.46), S(-0.06 + g * 0.02, -0.63), S(0.1, -0.48), 0.43, g * 0.07);
};

/* everybody turns into a reindeer: own face, four legs, red blanket and a collar of bells */
export const reindeer = (x, r, s, sp) => {
  const q = r.ph * 0.95,
    S = (a, b) => [a * s, b * s],
    [c1, c2] = kitOf(r),
    [D, F, W] = [
      ['#a8713f', '#7f5229', '#f3e3cc'],
      ['#8c5a34', '#694122', '#ecd7bb'],
      ['#c08a55', '#94663a', '#fbefdc'],
    ][r.no % 3],
    g = Math.sin(q) * sp,
    H = '#2b1a12';
  x.translate(0, -Math.abs(Math.cos(q)) * s * 0.06 * sp);
  x.rotate(g * 0.06);
  gait(x, s, q, sp * 1.15, -0.19, -0.25, 0.6, 0.27, 0.05, F, H);
  gait(x, s, q, sp * 1.15, 0.13, -0.25, 3.4, 0.27, 0.05, F, H);
  oval(x, s, -0.29, -0.375, 0.055, 0.036, W, -0.7);
  oval(x, s, -0.04, -0.31, 0.255, 0.112, D);
  oval(x, s, -0.04, -0.255, 0.17, 0.05, W);
  limb(x, [S(0.12, -0.34), S(0.2, -0.45)], s * 0.15, D);
  oval(x, s, 0.2, -0.36, 0.062, 0.09, W, 0.35);
  gait(x, s, q, sp * 1.15, -0.2, -0.25, 0, 0.27, 0.056, D, H);
  gait(x, s, q, sp * 1.15, 0.15, -0.25, 2.8, 0.27, 0.056, D, H);
  x.fillStyle = c1;
  x.beginPath();
  x.moveTo(-s * 0.17, -s * 0.42);
  x.quadraticCurveTo(-s * 0.04, -s * 0.45, s * 0.07, -s * 0.415);
  x.lineTo(s * 0.08, -s * 0.25);
  x.quadraticCurveTo(-s * 0.05, -s * 0.215, -s * 0.18, -s * 0.255);
  x.fill();
  curve(x, s, [-0.18, -0.262, -0.05, -0.223, 0.08, -0.258], 0.02, '#ffd91a');
  tag(x, r, -s * 0.05, -s * 0.335, s * 1.05, g * 0.03);
  curve(x, s, [0.1, -0.43, 0.18, -0.36, 0.29, -0.41], 0.036, c2);
  for (const [a, b] of [
    [0.13, -0.392],
    [0.19, -0.372],
    [0.25, -0.385],
  ])
    oval(x, s, a, b, 0.02, 0.02, '#ffd91a');
  x.save();
  x.translate(s * 0.225, -s * 0.42);
  antlered(x, r, s * 0.45, g * 0.06, c1);
  x.restore();
};

/* the Thai children's game: a banana stalk makes a horse, nose and ears folded from the rib, a leaf left on for the tail */
export const bananaHorse = (x, r, s, sp) => {
  const q = r.ph * 0.9,
    S = (a, b) => [a * s, b * s],
    g = Math.sin(q) * sp;
  x.translate(0, -Math.abs(Math.cos(q)) * s * 0.075 * sp);
  x.rotate(g * 0.05);
  gait(x, s, q, sp, -0.03, -0.3, Math.PI, 0.3, 0.07, '#d99a66', '#fff');
  for (const [v, c] of [
    [0.05, '#3f8a3a'],
    [0, '#63b04a'],
    [-0.05, '#86c95e'],
  ])
    curve(x, s, [-0.2, -0.29, -0.36, -0.38 + v + g * 0.04, -0.52, -0.2 + v * 2.2 + g * 0.07], 0.05, c);
  limb(x, [S(-0.24, -0.28), S(0.22, -0.36), S(0.32, -0.52)], s * 0.055, '#8ecb5a');
  limb(x, [S(0.32, -0.52), S(0.46, -0.45)], s * 0.07, '#8ecb5a');
  poly(x, [S(0.3, -0.54), S(0.27, -0.66), S(0.35, -0.57)], '#63b04a');
  poly(x, [S(0.34, -0.55), S(0.35, -0.67), S(0.4, -0.55)], '#63b04a');
  oval(x, s, 0.385, -0.5, 0.018, 0.018, '#1d1b20');
  curve(x, s, [0.41, -0.42, 0.44, -0.41, 0.47, -0.43], 0.012, '#3f8a3a');
  for (let i = 0; i < 4; i++)
    curve(
      x,
      s,
      [
        0.29 - i * 0.035,
        -0.5 + i * 0.045,
        0.22 - i * 0.035,
        -0.52 + i * 0.045 + g * 0.02,
        0.17 - i * 0.03,
        -0.45 + i * 0.04,
      ],
      0.026,
      '#3f8a3a',
    );
  gait(x, s, q, sp, -0.03, -0.3, 0, 0.3, 0.075, '#f0bd92', '#fff');
  torso(x, r, s, S(-0.03, -0.32), S(0.03 + g * 0.015, -0.53), S(0.2, -0.4), 0.48, g * 0.06);
};

/* a naga swimming in coils, rider behind the crest */
export const naga = (x, r, s, sp) => {
  const S = (a, b) => [a * s, b * s],
    q = r.ph * 0.5,
    [D, F, G] = [
      ['#1f9a5f', '#0f6b43', '#ffd91a'],
      ['#2f7fc4', '#1b5290', '#ffe27a'],
      ['#c4412f', '#8a2418', '#ffd91a'],
      ['#8d5cc2', '#5f3a90', '#ffd36a'],
    ][r.no % 4],
    k = sp || 0.35,
    y = (X) => -0.12 + Math.sin(X * 9 + q * 2) * 0.085 * k - 0.03,
    pts = [];
  x.translate(0, Math.sin(q) * s * 0.012);
  for (let X = -0.82; X <= 0.06; X += 0.055) pts.push(S(X, y(X)));
  const wd = (i) => s * (0.045 + 0.095 * Math.min(1, i / 6.5));
  for (let i = 1; i < pts.length; i++)
    if (i % 2 === 0)
      poly(
        x,
        [
          [pts[i][0] - s * 0.02, pts[i][1] - wd(i) * 0.45],
          [pts[i][0] - s * 0.035, pts[i][1] - wd(i) * 0.95],
          [pts[i][0] + s * 0.025, pts[i][1] - wd(i) * 0.45],
        ],
        G,
      );
  x.lineCap = 'round';
  for (const [c, m] of [
    ['#2b061066', 1.22],
    [D, 1],
  ])
    for (let i = 1; i < pts.length; i++) {
      x.strokeStyle = c;
      x.lineWidth = wd(i) * m;
      x.beginPath();
      x.moveTo(...pts[i - 1]);
      x.lineTo(...pts[i]);
      x.stroke();
    }
  x.strokeStyle = F;
  x.lineWidth = s * 0.011;
  x.beginPath();
  for (let i = 2; i < pts.length; i++) {
    const q = wd(i) * 0.32;
    x.moveTo(pts[i][0] + q * 0.54, pts[i][1] - q * 0.84);
    x.quadraticCurveTo(pts[i][0] + q * 1.4, pts[i][1], pts[i][0] + q * 0.54, pts[i][1] + q * 0.84);
  }
  x.stroke();
  poly(x, [S(-0.8, y(-0.8)), S(-0.98, y(-0.8) - 0.1), S(-0.9, y(-0.8)), S(-0.99, y(-0.8) + 0.06)], G);
  const h = [0.4, -0.47 + Math.sin(q * 2) * 0.02 * k],
    n0 = S(0.05, y(0.05)),
    n1 = S(0.3, -0.12),
    n2 = S(0.24, -0.36),
    n3 = S(h[0] - 0.06, h[1]);
  for (const [c, w] of [
    ['#2b061066', 0.165],
    [D, 0.14],
  ]) {
    x.strokeStyle = c;
    x.lineWidth = s * w;
    x.beginPath();
    x.moveTo(...n0);
    x.bezierCurveTo(...n1, ...n2, ...n3);
    x.stroke();
  }
  x.strokeStyle = G;
  x.lineWidth = s * 0.04;
  x.beginPath();
  x.moveTo(n0[0] + s * 0.045, n0[1] + s * 0.03);
  x.bezierCurveTo(
    n1[0] + s * 0.05,
    n1[1],
    n2[0] + s * 0.05,
    n2[1] + s * 0.03,
    n3[0] + s * 0.03,
    n3[1] + s * 0.05,
  );
  x.stroke();
  x.save();
  x.translate(h[0] * s, h[1] * s);
  x.rotate(0.06 + Math.sin(q * 2) * 0.05 * k);
  poly(
    x,
    [
      S(-0.1, -0.06),
      S(-0.17, -0.17),
      S(-0.08, -0.13),
      S(-0.1, -0.27),
      S(-0.02, -0.16),
      S(0.02, -0.32),
      S(0.05, -0.15),
      S(0.12, -0.2),
      S(0.08, -0.05),
    ],
    G,
    s * 0.012,
  );
  poly(
    x,
    [
      S(-0.02, 0.05),
      S(0.17, 0.075 + 0.02 * Math.sin(q * 3)),
      S(0.15, 0.115 + 0.02 * Math.sin(q * 3)),
      S(-0.05, 0.1),
    ],
    F,
  );
  poly(
    x,
    [
      S(-0.12, 0.06),
      S(-0.11, -0.075),
      S(0.04, -0.085),
      S(0.13, -0.035),
      S(0.235, -0.05),
      S(0.225, 0.035),
      S(0.1, 0.055),
    ],
    D,
    s * 0.014,
  );
  for (let i = 0; i < 4; i++)
    poly(x, [S(0.09 + i * 0.032, 0.045), S(0.1 + i * 0.032, 0.082), S(0.115 + i * 0.032, 0.043)], '#fff');
  oval(x, s, 0.035, -0.03, 0.03, 0.026, '#fff');
  oval(x, s, 0.042, -0.03, 0.014, 0.016, '#c4122f');
  curve(x, s, [0.2, -0.04, 0.26, -0.1, 0.23, -0.15], 0.014, G);
  curve(x, s, [0.03, 0.09, -0.02, 0.16, -0.09, 0.15], 0.02, G);
  x.restore();
  limb(x, [S(-0.07, -0.2), S(0.05, -0.15), S(0.02, -0.05)], s * 0.058, '#f0bd92');
  torso(x, r, s, S(-0.09, -0.21), S(-0.06, -0.42), S(0.13, -0.29), 0.45, Math.sin(q) * 0.06);
  wake(x, r, s, '#3a2f5ed8', 0.86);
};
