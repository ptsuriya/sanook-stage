import { santaHat } from '../draw/hats.js';
import { disc, joint, limb } from '../draw/primitives.js';
import { mix } from '../lib/math.js';

export const note = (x, X, Y, z, c, two) => {
  x.save();
  x.translate(X, Y);
  x.strokeStyle = x.fillStyle = c;
  x.lineWidth = z * 0.14;
  x.lineCap = 'round';
  for (const d of two ? [0, 0.75] : [0]) {
    x.beginPath();
    x.ellipse(d * z, 0, z * 0.3, z * 0.22, -0.35, 0, 7);
    x.fill();
    x.beginPath();
    x.moveTo((d + 0.25) * z, -z * 0.06);
    x.lineTo((d + 0.25) * z, -z * 1.15);
    x.stroke();
  }
  x.beginPath();
  if (two) {
    x.lineWidth = z * 0.24;
    x.moveTo(z * 0.25, -z * 1.1);
    x.lineTo(z, -z * 1.1);
  } else {
    x.moveTo(z * 0.25, -z * 1.15);
    x.quadraticCurveTo(z * 0.75, -z * 0.9, z * 0.6, -z * 0.45);
  }
  x.stroke();
  x.restore();
};

/* the band behind the singers, in darker colours so that the photo stays the brightest thing. +x is the way the player faces;
   ph is the beat, play 0-1 how much they move, blow 0-1 how high the horns are lifted */
export const bandsman = (x, X, Y, z, m, kind, ph, play, blow) => {
  const J = '#7a1a40',
    Jd = '#570f2d',
    sk = '#cf9a76',
    G = '#d9a11c',
    Gd = '#9c6f0c',
    ink = '#2b0610',
    hand = (p) => disc(x, p[0], p[1], 8.5, sk),
    arm = (a, h, c, o) => {
      const j = joint(a, h, 36, 36, o);
      limb(x, [a, j, h], 17, c);
      hand(h);
    };
  x.save();
  x.translate(X, Y - Math.abs(Math.sin(ph)) * 5 * z * play);
  x.scale(m * z, z);
  x.rotate(Math.sin(ph / 2) * 0.045 * play);
  x.fillStyle = ink;
  if (kind === 'drums') x.fillRect(-28, -6, 56, 30);
  else {
    x.beginPath();
    x.moveTo(-31, -6);
    x.lineTo(-27, 112);
    x.lineTo(-4, 112);
    x.lineTo(1, 16);
    x.lineTo(6, 112);
    x.lineTo(29, 112);
    x.lineTo(33, -6);
    x.fill();
    for (const X of [-12, 22]) {
      x.beginPath();
      x.ellipse(X, 113, 18, 7, 0, Math.PI, 0);
      x.fill();
    }
  }
  x.fillStyle = J;
  x.beginPath();
  x.moveTo(-30, -156);
  x.quadraticCurveTo(-46, -154, -44, -120);
  x.lineTo(-34, 0);
  x.lineTo(34, 0);
  x.lineTo(44, -120);
  x.quadraticCurveTo(46, -154, 30, -156);
  x.fill();
  x.fillStyle = '#e9d9dc';
  x.beginPath();
  x.moveTo(-11, -158);
  x.lineTo(17, -158);
  x.lineTo(5, -100);
  x.fill();
  x.fillStyle = G;
  x.beginPath();
  x.moveTo(3, -150);
  x.lineTo(-9, -157);
  x.lineTo(-9, -143);
  x.moveTo(3, -150);
  x.lineTo(15, -157);
  x.lineTo(15, -143);
  x.fill();
  limb(
    x,
    [
      [2, -160],
      [3, -172],
    ],
    17,
    '#b98460',
  );
  disc(x, 3, -194, 31, sk);
  x.fillStyle = '#24110f';
  x.beginPath();
  x.arc(1, -197, 32.5, Math.PI * 0.8, Math.PI * 1.93);
  x.quadraticCurveTo(6, -214, -13, -196);
  x.fill();
  x.fillStyle = ink;
  x.beginPath();
  x.roundRect(4, -201, 14, 10, 4);
  x.roundRect(20, -201, 12, 10, 4);
  x.fill();
  x.fillRect(-14, -199, 36, 2.5);
  x.save();
  x.translate(2, -160);
  santaHat(x, 64);
  x.restore();
  if (kind !== 'trumpet' && kind !== 'sax') {
    x.strokeStyle = ink;
    x.lineWidth = 2.4;
    x.lineCap = 'round';
    x.beginPath();
    x.arc(15, -183, 8, 0.25, 2.5);
    x.stroke();
  }
  if (kind === 'trumpet') {
    const a = mix(0.95, -0.72 - blow * 0.45, play),
      o = mix(0, 1, play),
      at = (b, c) => [
        mix(20, 29, o) + b * Math.cos(a) - c * Math.sin(a),
        mix(-140, -178, o) + b * Math.sin(a) + c * Math.cos(a),
      ],
      h1 = at(38, 9),
      h2 = at(52, 12);
    arm([-32, -142], h2, Jd, -1);
    x.save();
    x.translate(...at(0, 0));
    x.rotate(a);
    x.lineCap = 'round';
    x.strokeStyle = G;
    x.lineWidth = 6;
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(84, 0);
    x.stroke();
    x.strokeStyle = Gd;
    x.lineWidth = 4.5;
    x.beginPath();
    x.roundRect(22, -2, 44, 17, 8);
    x.stroke();
    for (let i = 0; i < 3; i++)
      limb(
        x,
        [
          [34 + i * 8, -9 + ((Math.floor(ph * 2) + i) % 3 ? 0 : 5) * play],
          [34 + i * 8, 14],
        ],
        5,
        '#f0c65a',
      );
    x.fillStyle = G;
    x.beginPath();
    x.moveTo(74, -3);
    x.quadraticCurveTo(96, -5, 108, -21);
    x.lineTo(108, 21);
    x.quadraticCurveTo(96, 5, 74, 3);
    x.fill();
    x.fillStyle = Gd;
    x.beginPath();
    x.ellipse(108, 0, 5, 21, 0, 0, 7);
    x.fill();
    x.restore();
    arm([32, -142], h1, J, 1);
  }
  if (kind === 'sax') {
    const a = mix(0.4, 0.34 - blow * 0.3 - Math.sin(ph / 2) * 0.05, play),
      at = (b, c) => [29 + b * Math.cos(a) - c * Math.sin(a), -179 + b * Math.sin(a) + c * Math.cos(a)];
    arm([-32, -142], at(13, 72), Jd, -1);
    x.save();
    x.translate(29, -179);
    x.rotate(a);
    x.lineCap = 'round';
    x.lineJoin = 'round';
    x.strokeStyle = '#241414';
    x.lineWidth = 6;
    x.beginPath();
    x.moveTo(-2, 1);
    x.lineTo(7, -3);
    x.stroke();
    x.strokeStyle = G;
    x.lineWidth = 7;
    x.beginPath();
    x.moveTo(7, -3);
    x.quadraticCurveTo(17, -5, 15, 12);
    x.stroke();
    x.lineWidth = 12;
    x.beginPath();
    x.moveTo(15, 14);
    x.lineTo(12, 88);
    x.stroke();
    x.lineWidth = 17;
    x.beginPath();
    x.moveTo(12, 88);
    x.quadraticCurveTo(14, 116, 36, 110);
    x.quadraticCurveTo(50, 104, 54, 76);
    x.stroke();
    x.fillStyle = G;
    x.beginPath();
    x.moveTo(45, 84);
    x.lineTo(40, 52);
    x.lineTo(80, 60);
    x.lineTo(62, 88);
    x.fill();
    x.fillStyle = Gd;
    x.beginPath();
    x.ellipse(60, 56, 20, 6, 0.2, 0, 7);
    x.fill();
    for (let i = 0; i < 5; i++) disc(x, 14 - i * 0.4, 24 + i * 13, 3.6, '#f6dd92');
    x.restore();
    arm([32, -142], at(16, 38), J, 1);
  }
  /* the cello stands in front of the player with its neck over the far shoulder, so the singer does not cover it */
  if (kind === 'cello') {
    const q = -0.2,
      at = (b, c) => [2 + b * Math.cos(q) - c * Math.sin(q), b * Math.sin(q) + c * Math.cos(q)],
      wood = '#a85f2c',
      dark = '#6e3515',
      sw = Math.sin(ph) * 20 * play;
    x.save();
    x.translate(2, 0);
    x.rotate(q);
    limb(
      x,
      [
        [0, 30],
        [0, 92],
      ],
      3.5,
      '#c9d2d8',
    );
    x.fillStyle = dark;
    for (const [y, a, b] of [
      [-6, 43, 40],
      [-68, 34, 32],
    ]) {
      x.beginPath();
      x.ellipse(0, y, a, b, 0, 0, 7);
      x.fill();
    }
    x.fillStyle = wood;
    for (const [y, a, b] of [
      [-6, 37, 34],
      [-68, 28, 26],
    ]) {
      x.beginPath();
      x.ellipse(0, y, a, b, 0, 0, 7);
      x.fill();
    }
    x.fillRect(-20, -56, 40, 40);
    x.strokeStyle = ink;
    x.lineWidth = 2.6;
    x.lineCap = 'round';
    for (const d of [-1, 1]) {
      x.beginPath();
      x.moveTo(d * 13, -46);
      x.quadraticCurveTo(d * 20, -34, d * 14, -22);
      x.stroke();
    }
    x.fillStyle = ink;
    x.fillRect(-9, -29, 18, 4);
    x.beginPath();
    x.moveTo(-6, -8);
    x.lineTo(6, -8);
    x.lineTo(3, 24);
    x.lineTo(-3, 24);
    x.fill();
    limb(
      x,
      [
        [0, -62],
        [0, -222],
      ],
      8,
      '#3a1a0c',
    );
    disc(x, 3, -229, 8.5, dark);
    for (const y of [-206, -216])
      limb(
        x,
        [
          [-10, y],
          [10, y],
        ],
        3,
        ink,
      );
    x.strokeStyle = '#f0dfb6';
    x.lineWidth = 1.2;
    for (const d of [-2.4, 0, 2.4]) {
      x.beginPath();
      x.moveTo(d, -214);
      x.lineTo(d + Math.sin(ph * 9) * play, -44);
      x.lineTo(d, -8);
      x.stroke();
    }
    x.restore();
    arm([-32, -142], at(3, -150 + Math.sin(ph / 4) * 14 * play), Jd, 1);
    const h = [44 + sw, -52 + sw * 0.12];
    limb(x, [h, [h[0] - 92, h[1] + 14]], 3.4, '#f0dcb0');
    arm([32, -142], h, J, -1);
  }
  if (kind === 'drums') {
    const hit1 = Math.abs(Math.sin(ph)),
      hit2 = Math.abs(Math.cos(ph)),
      cy = (X, Y, a) => {
        limb(
          x,
          [
            [X, Y],
            [X, 26],
          ],
          4,
          '#8b98a2',
        );
        x.save();
        x.translate(X, Y);
        x.rotate(a);
        x.fillStyle = G;
        x.beginPath();
        x.ellipse(0, 0, 31, 5.5, 0, 0, 7);
        x.fill();
        x.restore();
      };
    cy(66, -128, 0.16 + Math.sin(ph * 6) * 0.07 * play);
    cy(-66, -122, -0.16 - Math.sin(ph * 5) * 0.06 * play);
    x.fillStyle = '#8f1230';
    x.fillRect(-46, -84, 38, 26);
    x.fillRect(8, -84, 38, 26);
    for (const X of [-27, 27]) {
      x.fillStyle = '#e8dcd6';
      x.beginPath();
      x.ellipse(X, -84, 20, 6.5, 0, 0, 7);
      x.fill();
    }
    disc(x, 0, -22, 47, '#d9c9c4');
    x.strokeStyle = '#8f1230';
    x.lineWidth = 8;
    x.beginPath();
    x.arc(0, -22, 46, 0, 7);
    x.stroke();
    disc(x, 0, -22, 17 - hit1 * 2 * play, G);
    for (const [a, h, t, c, o] of [
      [[-32, -142], [-46, -104 - hit2 * 26 * play], [-22, -90 - hit2 * 44 * play], Jd, 1],
      [[32, -142], [47, -104 - hit1 * 26 * play], [24, -90 - hit1 * 44 * play], J, -1],
    ]) {
      limb(x, [h, t], 4.5, '#f0dcb0');
      arm(a, h, c, o);
    }
  }
  x.restore();
};
