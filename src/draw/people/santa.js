/* Santa on the sleigh behind the herd; reins run to the given points */
import { curve, disc, joint, limb, oval, twinkle } from '../primitives.js';

export const santa = (x, X, Y, s, ph, go, reins) => {
  const S = (a, b) => [a * s, b * s],
    b = Math.sin(ph * 0.5) * go,
    red = '#d3213c',
    dk = '#8f1029',
    gold = '#f0b92a',
    wave = Math.sin(ph * 0.55);
  x.save();
  x.translate(X, Y + b * s * 0.012);
  x.rotate(-0.02 + b * 0.02);
  x.strokeStyle = '#5a2d16c0';
  x.lineWidth = s * 0.012;
  for (const [a, c] of reins) {
    x.beginPath();
    x.moveTo(s * 0.27, -s * 0.5);
    x.quadraticCurveTo((s * 0.27 + a - X) / 2, -s * 0.24 + (c - Y) * 0.4, a - X, c - Y);
    x.stroke();
  }
  oval(x, s, 0, 0.02, 0.62, 0.045, '#2b061030');
  curve(x, s, [-0.52, 0, 0.1, 0.03, 0.5, 0], 0.034, gold);
  curve(x, s, [0.5, 0, 0.68, -0.04, 0.6, -0.2], 0.034, gold);
  for (const a of [-0.34, 0.02, 0.34]) limb(x, [S(a, -0.01), S(a * 0.92, -0.14)], s * 0.026, gold);
  x.fillStyle = '#8a5a33';
  x.beginPath();
  x.ellipse(-s * 0.3, -s * 0.52, s * 0.24, s * 0.25, -0.15, 0, 7);
  x.fill();
  x.fillStyle = '#a87243';
  x.beginPath();
  x.ellipse(-s * 0.33, -s * 0.56, s * 0.14, s * 0.16, -0.2, 0, 7);
  x.fill();
  for (const [a, h, c, d] of [
    [-0.42, -0.8, '#2f9a4f', '#ffd91a'],
    [-0.22, -0.84, '#2f6fc4', '#ffffff'],
  ]) {
    x.save();
    x.translate(a * s, h * s);
    x.rotate(a * 0.6);
    x.fillStyle = c;
    x.fillRect(-s * 0.08, -s * 0.07, s * 0.16, s * 0.15);
    x.fillStyle = d;
    x.fillRect(-s * 0.014, -s * 0.07, s * 0.028, s * 0.15);
    x.fillRect(-s * 0.08, -s * 0.012, s * 0.16, s * 0.026);
    x.restore();
  }
  limb(x, [S(0.08, -0.3), S(0.09, -0.52)], s * 0.3, red);
  oval(x, s, 0.12, -0.4, 0.17, 0.17, red);
  limb(x, [S(-0.04, -0.36), S(0.27, -0.36)], s * 0.045, '#2b0610');
  x.fillStyle = gold;
  x.fillRect(s * 0.13, -s * 0.39, s * 0.065, s * 0.06);
  x.fillStyle = red;
  x.beginPath();
  x.moveTo(-s * 0.58, -s * 0.62);
  x.quadraticCurveTo(-s * 0.5, -s * 0.42, -s * 0.34, -s * 0.4);
  x.lineTo(s * 0.26, -s * 0.33);
  x.quadraticCurveTo(s * 0.46, -s * 0.34, s * 0.5, -s * 0.52);
  x.quadraticCurveTo(s * 0.6, -s * 0.3, s * 0.44, -s * 0.12);
  x.lineTo(-s * 0.4, -s * 0.12);
  x.quadraticCurveTo(-s * 0.62, -s * 0.3, -s * 0.58, -s * 0.62);
  x.fill();
  x.fillStyle = dk;
  x.beginPath();
  x.moveTo(-s * 0.5, -s * 0.24);
  x.lineTo(s * 0.5, -s * 0.24);
  x.lineTo(s * 0.44, -s * 0.12);
  x.lineTo(-s * 0.4, -s * 0.12);
  x.fill();
  curve(x, s, [-0.34, -0.4, -0.04, -0.36, 0.26, -0.33], 0.028, gold);
  for (let i = 0; i < 4; i++) twinkle(x, s * (-0.3 + i * 0.2), -s * 0.29, s * 0.04, '#ffe27a');
  const arm = (a, h, c) => {
    const j = joint(a, h, s * 0.17, s * 0.17, 1);
    limb(x, [a, j, h], s * 0.1, c);
    oval(x, s, h[0] / s - 0.02, h[1] / s + 0.01, 0.056, 0.05, '#fff');
    disc(x, h[0] + s * 0.02, h[1] - s * 0.01, s * 0.045, '#2f7a45');
  };
  arm(S(0.02, -0.6), S(-0.16, -0.88 + wave * 0.05 * (go || 0.3)), dk);
  disc(x, s * 0.12, -s * 0.75, s * 0.13, '#f3c39c');
  x.fillStyle = '#fff';
  x.beginPath();
  x.moveTo(-s * 0.0, -s * 0.76);
  x.quadraticCurveTo(s * 0.0, -s * 0.5, s * 0.15, -s * 0.47);
  x.quadraticCurveTo(s * 0.29, -s * 0.52, s * 0.25, -s * 0.71);
  x.quadraticCurveTo(s * 0.14, -s * 0.67, -s * 0.0, -s * 0.76);
  x.fill();
  disc(x, s * 0.2, -s * 0.745, s * 0.028, '#e8806f');
  for (const a of [0.12, 0.2]) {
    x.fillStyle = '#2b0610';
    x.beginPath();
    x.ellipse(s * a, -s * 0.785, s * 0.012, s * 0.017, 0, 0, 7);
    x.fill();
  }
  curve(x, s, [0.12, -0.705, 0.18, -0.735, 0.25, -0.7], 0.03, '#fff');
  x.fillStyle = '#8a2418';
  x.beginPath();
  x.ellipse(s * 0.18, -s * 0.672, s * 0.028, s * (0.012 + 0.014 * Math.abs(wave)), 0, 0, 7);
  x.fill();
  x.fillStyle = red;
  x.beginPath();
  x.moveTo(-s * 0.02, -s * 0.82);
  x.quadraticCurveTo(s * 0.0, -s * 1.02, s * 0.14, -s * 1.0);
  x.quadraticCurveTo(s * 0.0, -s * 1.05, -s * 0.16, -s * (0.92 - b * 0.03));
  x.quadraticCurveTo(-s * 0.03, -s * 0.98, s * 0.02, -s * 0.86);
  x.lineTo(s * 0.25, -s * 0.85);
  x.quadraticCurveTo(s * 0.25, -s * 0.99, s * 0.1, -s * 1.02);
  x.quadraticCurveTo(-s * 0.04, -s * 1.0, -s * 0.02, -s * 0.82);
  x.fill();
  limb(x, [S(-0.01, -0.845), S(0.25, -0.855)], s * 0.055, '#fff');
  disc(x, -s * 0.17, -s * (0.9 - b * 0.03), s * 0.045, '#fff');
  arm(S(0.16, -0.58), S(0.27, -0.5), red);
  x.restore();
};
