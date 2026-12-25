import { KIT, kitOf, torso, wake } from '../kit.js';
import { curve, limb, oval, petal, poly } from '../primitives.js';

export const longtail = (x, r, s, sp) => {
  const [c1, c2] = kitOf(r),
    S = (a, b) => [a * s, b * s],
    b = Math.sin(r.ph * 0.55);
  x.translate(0, -Math.abs(b) * s * 0.025 * sp);
  x.rotate((-0.05 + b * 0.03) * (sp || 0.2));
  if (sp)
    for (let i = 0; i < 13; i++) {
      const k = (r.ph * 0.15 + i / 13) % 1,
        h = i % 3;
      x.fillStyle = `rgba(255,255,255,${(0.92 * (1 - k)).toFixed(2)})`;
      x.beginPath();
      x.arc(
        -s * (0.68 + k * 0.34),
        -s * (Math.sin(k * 2.7) * (0.13 + 0.09 * h)),
        s * (0.058 - 0.035 * k),
        0,
        7,
      );
      x.fill();
    }
  limb(x, [S(-0.4, -0.22), S(-0.72, 0.0)], s * 0.022, '#c9d2d8');
  limb(x, [S(-0.4, -0.22), S(-0.2, -0.31)], s * 0.024, '#5b6066');
  const a = r.ph * 3;
  for (const q of [0, 1.57])
    limb(
      x,
      [
        S(-0.72 + Math.cos(a + q) * 0.02, Math.sin(a + q) * 0.045),
        S(-0.72 - Math.cos(a + q) * 0.02, -Math.sin(a + q) * 0.045),
      ],
      s * 0.018,
      '#8b98a2',
    );
  const hull = [
    S(-0.5, -0.17),
    S(-0.2, -0.12),
    S(0.22, -0.13),
    S(0.44, -0.24),
    S(0.64, -0.5),
    S(0.67, -0.49),
    S(0.53, -0.17),
    S(0.34, 0.03),
    S(-0.44, 0.04),
  ];
  poly(x, hull, c1, s * 0.02);
  poly(x, [S(-0.49, -0.09), S(0.4, -0.08), S(0.37, -0.03), S(-0.47, -0.03)], '#fff');
  poly(x, [S(-0.47, -0.03), S(0.37, -0.03), S(0.34, 0.03), S(-0.44, 0.04)], c2);
  for (const [k, c] of [
    [0, '#e8344f'],
    [1, '#ffd91a'],
    [2, '#ff6fae'],
    [3, '#8ee06a'],
  ])
    curve(
      x,
      s,
      [
        0.6 - k * 0.012,
        -0.45 + k * 0.035,
        0.5 + Math.sin(r.ph * 0.7 + k) * 0.02,
        -0.36 + k * 0.05,
        0.44 - k * 0.03 + Math.sin(r.ph * 0.9 + k) * 0.02,
        -0.24 + k * 0.055,
      ],
      0.026,
      c,
    );
  poly(x, [S(-0.47, -0.2), S(-0.33, -0.2), S(-0.33, -0.32), S(-0.45, -0.32)], '#46525b', s * 0.012);
  oval(x, s, -0.39, -0.33, 0.045, 0.03, '#e8344f');
  oval(x, s, -0.36, -0.26, 0.02, 0.02, '#c9d2d8');
  limb(x, [S(-0.1, -0.24), S(0.05, -0.22), S(0.03, -0.12)], s * 0.06, '#f0bd92');
  const hip = S(-0.09, -0.23),
    sh = S(-0.03 + b * 0.01, -0.44),
    grip = S(-0.2, -0.31);
  torso(x, r, s, hip, sh, grip, 0.45, b * 0.06);
  wake(x, r, s, '#2f8f86d8', 0.66);
};

export const tuktuk = (x, r, s, sp) => {
  const [c1, c2] = KIT[(r.no - 1) % KIT.length],
    q = r.ph,
    S = (a, b) => [a * s, b * s],
    wh = (X, R) => {
      x.fillStyle = '#17151c';
      x.beginPath();
      x.arc(X * s, -R * s, R * s, 0, 7);
      x.fill();
      x.fillStyle = '#d5d8e0';
      x.beginPath();
      x.arc(X * s, -R * s, R * s * 0.55, 0, 7);
      x.fill();
      x.strokeStyle = '#5b6066';
      x.lineWidth = s * 0.014;
      for (let i = 0; i < 3; i++) {
        const a = q * 1.4 + i * 1.047,
          z = R * s * 0.5;
        x.beginPath();
        x.moveTo(X * s - Math.cos(a) * z, -R * s - Math.sin(a) * z);
        x.lineTo(X * s + Math.cos(a) * z, -R * s + Math.sin(a) * z);
        x.stroke();
      }
    };
  x.save();
  x.translate(0, Math.sin(q * 3) * s * 0.007 * sp);
  x.rotate(-0.045 * sp * (1 + Math.sin(q * 0.7)));
  poly(x, [S(0.36, -0.26), S(0.86, -0.34), S(0.86, -0.02), S(0.36, -0.2)], '#fff3a838');
  poly(x, [S(-0.34, -0.86), S(0.17, -0.86), S(0.25, -0.3), S(0.25, -0.1), S(-0.34, -0.1)], '#241a2e38');
  torso(x, r, s, S(-0.1, -0.18), S(-0.09, -0.38), S(0.17, -0.3), 0.43, Math.sin(q * 0.7) * 0.05 * sp);
  limb(x, [S(0.16, -0.19), S(0.18, -0.32)], s * 0.02, '#c9cbd8');
  poly(
    x,
    [
      S(-0.38, -0.27),
      S(-0.12, -0.27),
      S(-0.06, -0.15),
      S(0.14, -0.15),
      S(0.2, -0.3),
      S(0.33, -0.27),
      S(0.37, -0.12),
      S(0.28, -0.08),
      S(-0.36, -0.08),
    ],
    c1,
    s * 0.02,
  );
  poly(x, [S(-0.37, -0.2), S(-0.09, -0.2), S(-0.06, -0.15), S(-0.37, -0.15)], '#ffd91a');
  limb(x, [S(-0.34, -0.27), S(-0.34, -0.86)], s * 0.026, c2);
  limb(x, [S(0.25, -0.3), S(0.18, -0.86)], s * 0.026, c2);
  poly(x, [S(-0.4, -0.85), S(-0.35, -0.925), S(0.19, -0.925), S(0.27, -0.85)], c2, s * 0.02);
  poly(x, [S(-0.4, -0.865), S(0.265, -0.865), S(0.27, -0.84), S(-0.4, -0.84)], '#ffd91a');
  x.fillStyle = '#fff7c0';
  x.beginPath();
  x.arc(s * 0.35, -s * 0.23, s * 0.036, 0, 7);
  x.fill();
  x.fillStyle = '#ff4a5e';
  x.fillRect(-s * 0.39, -s * 0.25, s * 0.025, s * 0.07);
  x.restore();
  wh(-0.22, 0.085);
  wh(0.27, 0.08);
};

export const rocketeer = (x, r, s, sp) => {
  const [c1, c2] = KIT[(r.no - 1) % KIT.length],
    S = (a, b) => [a * s, b * s],
    b = Math.sin(r.ph * 0.45);
  x.translate(0, -s * 0.06 + b * s * 0.025);
  x.rotate(-0.05 + b * 0.03);
  const j = (sp ? 1 : 0.35) * (1 + 0.25 * Math.sin(r.ph * 5));
  for (const [c, k] of [
    ['#ff7a1c', 1],
    ['#ffd91a', 0.65],
    ['#fff6c0', 0.35],
  ]) {
    x.fillStyle = c;
    x.beginPath();
    x.moveTo(-s * 0.31, -s * (0.2 + 0.06 * k));
    x.quadraticCurveTo(-s * (0.31 + 0.2 * k * j), -s * (0.2 + 0.05 * k), -s * (0.31 + 0.3 * k * j), -s * 0.2);
    x.quadraticCurveTo(-s * (0.31 + 0.2 * k * j), -s * (0.2 - 0.05 * k), -s * 0.31, -s * (0.2 - 0.06 * k));
    x.fill();
  }
  poly(x, [S(-0.12, -0.28), S(-0.34, -0.4), S(-0.32, -0.2)], c2, s * 0.015);
  limb(x, [S(-0.33, -0.2), S(-0.28, -0.2)], s * 0.12, '#5b6066');
  x.fillStyle = c1;
  x.strokeStyle = '#2b061066';
  x.lineWidth = s * 0.02;
  x.beginPath();
  x.moveTo(-s * 0.31, -s * 0.28);
  x.quadraticCurveTo(s * 0.05, -s * 0.35, s * 0.24, -s * 0.27);
  x.quadraticCurveTo(s * 0.38, -s * 0.22, s * 0.42, -s * 0.19);
  x.quadraticCurveTo(s * 0.3, -s * 0.1, s * 0.1, -s * 0.085);
  x.quadraticCurveTo(-s * 0.1, -s * 0.075, -s * 0.31, -s * 0.12);
  x.closePath();
  x.stroke();
  x.fill();
  x.fillStyle = c1 === '#e8344f' ? '#ffd91a' : '#e8344f';
  x.beginPath();
  x.moveTo(s * 0.24, -s * 0.27);
  x.quadraticCurveTo(s * 0.38, -s * 0.22, s * 0.42, -s * 0.19);
  x.quadraticCurveTo(s * 0.33, -s * 0.12, s * 0.24, -s * 0.105);
  x.quadraticCurveTo(s * 0.28, -s * 0.19, s * 0.24, -s * 0.27);
  x.fill();
  poly(x, [S(-0.14, -0.14), S(-0.36, -0.02), S(-0.3, -0.16)], c2, s * 0.015);
  x.fillStyle = '#fff';
  x.beginPath();
  x.arc(s * 0.16, -s * 0.19, s * 0.04, 0, 7);
  x.fill();
  x.fillStyle = '#8fd8f5';
  x.beginPath();
  x.arc(s * 0.16, -s * 0.19, s * 0.028, 0, 7);
  x.fill();
  limb(x, [S(-0.07, -0.32), S(0.05, -0.24), S(-0.01, -0.12)], s * 0.06, '#e6e9f2');
  limb(x, [S(-0.01, -0.12), S(0.04, -0.115)], s * 0.05, c2);
  torso(x, r, s, S(-0.08, -0.33), S(-0.03, -0.52), S(0.14, -0.33), 0.42, b * 0.05);
  x.fillStyle = '#bfe8ff2e';
  x.strokeStyle = '#ffffffc8';
  x.lineWidth = s * 0.014;
  x.beginPath();
  x.arc(-s * 0.01, -s * 0.74, s * 0.25, 0, 7);
  x.fill();
  x.stroke();
  x.strokeStyle = '#ffffffe0';
  x.lineWidth = s * 0.022;
  x.lineCap = 'round';
  x.beginPath();
  x.arc(-s * 0.01, -s * 0.74, s * 0.205, 3.6, 4.4);
  x.stroke();
};

export const jetski = (x, r, s, sp) => {
  const [c1] = kitOf(r),
    S = (a, b) => [a * s, b * s],
    b = Math.sin(r.ph * 0.6);
  x.translate(0, -Math.abs(b) * s * 0.035 * sp);
  x.rotate((-0.07 + b * 0.05) * sp);
  if (sp)
    for (let i = 0; i < 9; i++) {
      const k = (r.ph * 0.16 + i / 9) % 1;
      x.fillStyle = `rgba(255,255,255,${(0.9 * (1 - k)).toFixed(2)})`;
      x.beginPath();
      x.arc(
        -s * (0.3 + k * 0.32),
        -s * (0.02 + Math.sin(k * 3) * (0.1 + 0.1 * (i % 3))),
        s * (0.05 - 0.03 * k),
        0,
        7,
      );
      x.fill();
    }
  poly(
    x,
    [
      S(-0.34, -0.16),
      S(-0.12, -0.2),
      S(0.08, -0.18),
      S(0.2, -0.31),
      S(0.28, -0.26),
      S(0.5, -0.12),
      S(0.36, 0.02),
      S(-0.32, 0.02),
    ],
    c1,
    s * 0.02,
  );
  poly(x, [S(-0.34, -0.09), S(0.45, -0.09), S(0.4, -0.04), S(-0.34, -0.04)], '#fff');
  poly(x, [S(-0.28, -0.17), S(-0.12, -0.24), S(0.06, -0.2), S(0.06, -0.16), S(-0.28, -0.14)], '#2b0610');
  limb(x, [S(0.18, -0.29), S(0.13, -0.38)], s * 0.026, '#2b0610');
  limb(x, [S(-0.1, -0.24), S(0.05, -0.2), S(0.02, -0.08)], s * 0.06, '#f0bd92');
  torso(x, r, s, S(-0.11, -0.25), S(-0.04, -0.45), S(0.13, -0.38), 0.45, b * 0.05);
  if (!r.up) {
    x.rotate((0.07 - b * 0.05) * sp);
    wake(x, r, s, '#1f8fd0d8', 0.55);
  }
};

export const ducker = (x, r, s, sp) => {
  const S = (a, b) => [a * s, b * s],
    b = Math.sin(r.ph * 0.5),
    Y = '#ffd21f';
  x.translate(0, b * s * 0.015);
  x.rotate(b * 0.05 * (sp || 0.4));
  poly(x, [S(-0.24, -0.2), S(-0.42, -0.31), S(-0.34, -0.08)], Y, s * 0.015);
  limb(x, [S(0.16, -0.15), S(0.25, -0.36)], s * 0.13, Y);
  oval(x, s, -0.02, -0.1, 0.34, 0.15, Y);
  oval(x, s, 0.27, -0.42, 0.115, 0.11, Y);
  poly(x, [S(0.35, -0.45), S(0.48, -0.42), S(0.47, -0.375), S(0.35, -0.37)], '#ff7a1c', s * 0.012);
  oval(x, s, 0.3, -0.46, 0.024, 0.03, '#1d1b20');
  oval(x, s, 0.307, -0.468, 0.009, 0.009, '#fff');
  limb(x, [S(-0.06, -0.24), S(0.07, -0.21), S(0.05, -0.08)], s * 0.06, '#f0bd92');
  torso(x, r, s, S(-0.08, -0.23), S(-0.05, -0.43), S(0.14, -0.33), 0.45, b * 0.08);
  curve(x, s, [-0.2, -0.13, -0.08, 0.0, 0.08, -0.1], 0.022, '#e8a400');
  wake(x, r, s, '#58c7e0d8', 0.48);
};

export const carpeteer = (x, r, s, sp) => {
  const [c1, c2] = kitOf(r),
    S = (a, b) => [a * s, b * s],
    w = (v) => -0.17 + Math.sin(r.ph * 0.7 + v * 9) * 0.028 * (v < 0 ? 1.3 : 0.8),
    b = Math.sin(r.ph * 0.35);
  x.translate(0, -s * (0.05 + b * 0.025));
  x.rotate(-0.05 * sp);
  const u = [],
    d = [];
  for (let i = 0; i <= 12; i++) {
    const X = -0.42 + i * 0.07;
    u.push(S(X, w(X) - 0.025));
    d.unshift(S(X + 0.015, w(X) + 0.03));
  }
  poly(x, [...u, ...d], c1, s * 0.018);
  for (const [k, c] of [[0.0, '#ffd91a']]) {
    x.strokeStyle = c;
    x.lineWidth = s * 0.014;
    x.beginPath();
    for (let i = 0; i <= 12; i++) {
      const X = -0.42 + i * 0.07;
      x[i ? 'lineTo' : 'moveTo'](X * s, (w(X) + k) * s);
    }
    x.stroke();
  }
  for (const X of [-0.42, 0.42])
    for (let i = 0; i < 3; i++)
      limb(
        x,
        [S(X, w(X) - 0.015 + i * 0.018), S(X + Math.sign(X) * 0.05, w(X) - 0.01 + i * 0.026)],
        s * 0.01,
        '#ffd91a',
      );
  limb(x, [S(-0.06, -0.24), S(0.12, -0.23), S(-0.02, -0.2)], s * 0.065, c2);
  torso(x, r, s, S(-0.07, -0.25), S(-0.05, -0.46), S(0.13, -0.32), 0.46, b * 0.06);
  for (let i = 0; i < 4; i++) {
    const k = (r.ph * 0.09 + i / 4) % 1,
      X = -0.45 - k * 0.25,
      Y = -0.17 - 0.08 * Math.sin(i * 2.4 + k * 4),
      z = 0.03 * (1 - k);
    poly(x, [S(X, Y - z), S(X + z * 0.3, Y), S(X, Y + z), S(X - z * 0.3, Y)], '#fff3a0');
  }
};

export const carter = (x, r, s, sp) => {
  const [, c2] = kitOf(r),
    S = (a, b) => [a * s, b * s],
    b = Math.sin(r.ph * 1.4) * sp;
  x.save();
  x.translate(0, b * s * 0.006);
  x.rotate(-0.05 * sp * (1 + Math.sin(r.ph * 0.4)));
  oval(x, s, 0.15, -0.42, 0.05, 0.05, '#7cc653');
  oval(x, s, 0.23, -0.41, 0.045, 0.045, '#ff8a1c');
  limb(x, [S(0.2, -0.4), S(0.29, -0.55)], s * 0.04, '#d2a766');
  limb(x, [S(-0.0, -0.24), S(0.12, -0.4)], s * 0.07, c2);
  torso(x, r, s, S(-0.08, -0.22), S(-0.06, -0.45), S(0.09, -0.42), 0.46, b * 0.05);
  poly(x, [S(-0.25, -0.4), S(0.34, -0.36), S(0.27, -0.15), S(-0.18, -0.15)], '#dfe6ea66');
  x.strokeStyle = '#7f8a94';
  x.lineWidth = s * 0.012;
  x.beginPath();
  for (let i = 0; i <= 8; i++) {
    const k = i / 8;
    x.moveTo(s * (-0.25 + k * 0.59), s * (-0.4 + k * 0.04));
    x.lineTo(s * (-0.18 + k * 0.45), -s * 0.15);
  }
  for (const k of [0.33, 0.66]) {
    x.moveTo(s * (-0.25 + k * 0.07), s * (-0.4 + k * 0.25));
    x.lineTo(s * (0.34 - k * 0.07), s * (-0.36 + k * 0.21));
  }
  x.stroke();
  limb(
    x,
    [S(-0.25, -0.4), S(0.34, -0.36), S(0.27, -0.15), S(-0.18, -0.15), S(-0.25, -0.4)],
    s * 0.02,
    '#aab6bc',
  );
  limb(x, [S(-0.25, -0.4), S(-0.36, -0.46)], s * 0.024, '#aab6bc');
  limb(x, [S(-0.37, -0.48), S(-0.34, -0.42)], s * 0.036, '#e8344f');
  limb(x, [S(-0.17, -0.15), S(-0.2, -0.08), S(0.27, -0.08)], s * 0.02, '#aab6bc');
  x.restore();
  for (const X of [-0.17, 0.24]) {
    oval(x, s, X, -0.04, 0.042, 0.042, '#2b0610');
    oval(x, s, X, -0.04, 0.018, 0.018, '#dfe6ea');
  }
};

export const witch = (x, r, s, sp) => {
  const [c1, c2] = kitOf(r),
    S = (a, b) => [a * s, b * s],
    b = Math.sin(r.ph * 0.4),
    w = Math.sin(r.ph * 1.1) * 0.03;
  x.translate(0, -s * (0.07 + b * 0.03));
  x.rotate(-0.06 * sp + b * 0.03);
  poly(x, [S(-0.06, -0.5), S(-0.3, -0.42 + w), S(-0.34, -0.24 - w), S(-0.1, -0.28)], c2, s * 0.012);
  for (let i = 0; i < 6; i++)
    limb(
      x,
      [S(-0.24, -0.2), S(-0.46 + (i % 2) * 0.03, -0.29 + i * 0.035)],
      s * 0.026,
      i % 2 ? '#e0b45c' : '#c4933c',
    );
  limb(x, [S(-0.27, -0.2), S(0.42, -0.25)], s * 0.03, '#8a5a2b');
  limb(x, [S(-0.25, -0.23), S(-0.25, -0.17)], s * 0.022, '#e8344f');
  limb(x, [S(-0.05, -0.27), S(0.07, -0.2), S(-0.02, -0.09)], s * 0.06, '#cdb8f2');
  limb(x, [S(-0.02, -0.09), S(0.04, -0.08)], s * 0.05, '#ffd91a');
  torso(x, r, s, S(-0.06, -0.28), S(0.01, -0.47), S(0.2, -0.25), 0.43, b * 0.05);
  x.save();
  x.translate(s * 0.03, -s * 0.5);
  x.rotate(b * 0.05);
  {
    const hat = [S(-0.13, -0.37), S(-0.07, -0.55), S(-0.15, -0.63), S(0.02, -0.6), S(0.13, -0.37)],
      brim = (g, c) => {
        x.fillStyle = c;
        x.beginPath();
        x.ellipse(0, -s * 0.355, s * (0.21 + g), s * (0.028 + g), 0, 0, 7);
        x.fill();
      };
    x.lineJoin = 'round';
    brim(0.014, '#fff3d6');
    x.strokeStyle = '#fff3d6';
    x.lineWidth = s * 0.034;
    x.beginPath();
    hat.forEach((p, n) => (n ? x.lineTo(...p) : x.moveTo(...p)));
    x.closePath();
    x.stroke();
    poly(x, hat, c1);
    poly(
      x,
      [S(-0.125, -0.41), S(0.12, -0.41), S(0.13, -0.365), S(-0.13, -0.365)],
      c1 === '#ffd91a' || c1 === '#ffffff' ? c2 : '#ffd91a',
    );
    brim(0, c1);
  }
  x.restore();
  for (let i = 0; i < 5; i++) {
    const k = (r.ph * 0.1 + i / 5) % 1;
    x.fillStyle = ['#ffd91a', '#c9a3ff', '#8ee06a'][i % 3];
    x.beginPath();
    x.arc(
      -s * (0.48 + k * 0.25),
      -s * (0.2 + 0.07 * Math.sin(i * 2 + k * 5)),
      s * 0.02 * (1 - k) + 0.5,
      0,
      7,
    );
    x.fill();
  }
};

/* leaning back on an office chair with a fire extinguisher for an engine */
export const chairman = (x, r, s, sp) => {
  const [, c2] = kitOf(r),
    S = (a, b) => [a * s, b * s],
    q = r.ph,
    b = Math.sin(q * 0.5);
  x.translate(0, -Math.abs(Math.sin(q * 1.3)) * s * 0.008 * sp);
  x.rotate((-0.07 + b * 0.05) * (sp || 0.2));
  if (sp)
    for (let i = 0; i < 15; i++) {
      const k = (q * 0.17 + i / 15) % 1;
      x.fillStyle = `rgba(255,255,255,${(0.95 * (1 - k)).toFixed(2)})`;
      x.beginPath();
      x.arc(
        -s * (0.36 + k * 0.44),
        -s * (0.3 - k * 0.12 + Math.sin(i * 2.1 + q) * 0.05 * k),
        s * (0.035 + 0.075 * k),
        0,
        7,
      );
      x.fill();
    }
  for (const X of [-0.17, -0.06, 0.07, 0.18]) {
    limb(x, [S(0, -0.11), S(X, -0.055)], s * 0.026, '#46525b');
    oval(x, s, X, -0.028, 0.028, 0.028, '#1d1b20');
  }
  limb(x, [S(0, -0.1), S(0, -0.2)], s * 0.035, '#8b98a2');
  limb(x, [S(-0.17, -0.27), S(-0.235, -0.56)], s * 0.075, c2);
  limb(x, [S(-0.14, -0.225), S(0.12, -0.225)], s * 0.075, c2);
  limb(x, [S(-0.15, -0.33), S(0.05, -0.34)], s * 0.028, '#46525b');
  const kick = Math.sin(q * 0.8) * 0.03 * sp;
  limb(x, [S(-0.06, -0.29), S(0.15, -0.33), S(0.32, -0.26 - kick)], s * 0.062, '#d99a66');
  limb(x, [S(0.32, -0.26 - kick), S(0.36, -0.31 - kick)], s * 0.05, '#fff');
  limb(x, [S(-0.06, -0.28), S(0.15, -0.3), S(0.34, -0.33 + kick)], s * 0.066, '#f0bd92');
  limb(x, [S(0.34, -0.33 + kick), S(0.375, -0.385 + kick)], s * 0.052, '#fff');
  torso(x, r, s, S(-0.08, -0.29), S(-0.12 + b * 0.01, -0.5), S(0.06, -0.4), 0.47, b * 0.06 - 0.04);
  limb(x, [S(-0.13, -0.345), S(0.05, -0.375)], s * 0.085, '#e8344f');
  limb(x, [S(-0.1, -0.365), S(0.0, -0.38)], s * 0.018, '#ffb3c0');
  limb(x, [S(-0.15, -0.342), S(-0.33, -0.315)], s * 0.03, '#1d1b20');
  oval(x, s, 0.06, -0.4, 0.032, 0.032, '#f0bd92');
};

/* sitting in a lotus krathong with its candle and incense */
export const krathong = (x, r, s) => {
  const S = (a, b) => [a * s, b * s],
    b = Math.sin(r.ph * 0.4),
    t = performance.now() / 90;
  x.translate(0, b * s * 0.018);
  x.rotate(b * 0.045);
  x.save();
  x.translate(0, -s * 0.105); /* rides high, so that the whole base shows above the water */
  for (let i = 0; i < 9; i++)
    petal(x, s, (i - 4) * 0.078, -0.06, (i - 4) * 0.23, 0.3, 0.075, i % 2 ? '#ff8fc0' : '#ff6fae');
  torso(x, r, s, S(-0.03, -0.15), S(-0.01, -0.38), S(0.14, -0.26), 0.47, b * 0.07);
  for (const d of [0, 1, 2]) {
    limb(x, [S(0.2 + d * 0.022, -0.12), S(0.215 + d * 0.03, -0.38)], s * 0.008, '#a8543a');
    oval(x, s, 0.215 + d * 0.03, -0.385, 0.007, 0.007, '#ff8a1c');
  }
  limb(x, [S(0.29, -0.1), S(0.29, -0.27)], s * 0.032, '#fff3d6');
  oval(x, s, 0.29, -0.33, 0.06 + 0.01 * Math.sin(t), 0.075, '#ffd91a45');
  x.fillStyle = '#ff8a1c';
  x.beginPath();
  x.ellipse(s * 0.29, -s * 0.318, s * 0.018, s * (0.036 + 0.006 * Math.sin(t)), 0, 0, 7);
  x.fill();
  x.fillStyle = '#fff6c0';
  x.beginPath();
  x.ellipse(s * 0.29, -s * 0.31, s * 0.009, s * 0.02, 0, 0, 7);
  x.fill();
  for (let i = 0; i < 8; i++)
    petal(x, s, (i - 3.5) * 0.1, 0.02, (i - 3.5) * 0.25, 0.2, 0.07, i % 2 ? '#2f9a4f' : '#43b566');
  for (let i = 0; i < 7; i++)
    petal(x, s, (i - 3) * 0.105, 0.02, (i - 3) * 0.2, 0.13, 0.055, i % 2 ? '#ffb8d6' : '#ff8fc0');
  x.fillStyle = '#5c3a1c';
  x.beginPath();
  x.roundRect(-s * 0.39, s * 0.005, s * 0.8, s * 0.105, s * 0.04);
  x.fill();
  x.fillStyle = '#a9743d';
  x.beginPath();
  x.roundRect(-s * 0.375, s * 0.012, s * 0.77, s * 0.075, s * 0.032);
  x.fill();
  x.fillStyle = '#c9965a';
  x.fillRect(-s * 0.35, s * 0.022, s * 0.72, s * 0.016);
  x.fillStyle = '#2f9a4f';
  x.fillRect(-s * 0.375, s * 0.052, s * 0.77, s * 0.022);
  for (const d of [-0.3, -0.1, 0.1, 0.32]) oval(x, s, d, -0.0, 0.026, 0.026, '#ffd21f');
  x.restore();
  wake(x, r, s, '#173a66d8', 0.56);
};
