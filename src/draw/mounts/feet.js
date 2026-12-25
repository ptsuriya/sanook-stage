import { bonnet, glam } from '../hats.js';
import { drawHd } from '../heads.js';
import { KIT, kitOf, tag, torso } from '../kit.js';
import { curve, disc, joint, limb, oval, poly, twinkle } from '../primitives.js';
import { chance, mix } from '../../lib/math.js';

export const swimmer = (x, r, s, sp) => {
  const [c1, c2] = KIT[(r.no - 1) % KIT.length],
    q = r.ph * 0.62,
    sk = '#f0bd92',
    sh = [s * 0.02, -s * 0.1],
    bob = Math.sin(q * 2) * s * 0.012;
  x.translate(0, bob);
  for (let i = 0; i < 5; i++) {
    const k = (r.ph * 0.21 + i * 0.2) % 1;
    x.fillStyle = `rgba(255,255,255,${(0.85 * (1 - k) * (sp ? 1 : 0.35)).toFixed(2)})`;
    x.beginPath();
    x.arc(
      -s * (0.36 + k * 0.2),
      -s * (0.03 + Math.sin(k * 3.14) * (sp ? 0.16 : 0.04)) - (i % 2) * s * 0.02,
      s * (0.035 - 0.018 * k),
      0,
      7,
    );
    x.fill();
  }
  const arm = (o, c) => {
    const a = o - q,
      h = [sh[0] + Math.cos(a) * s * 0.27, sh[1] - Math.sin(a) * s * 0.27 * (sp ? 1 : 0.35)];
    const e = joint(sh, h, s * 0.14, s * 0.14, Math.sin(a) > 0 ? -1 : 1);
    limb(x, [sh, e, h], s * 0.055, c);
    x.fillStyle = sk;
    x.beginPath();
    x.arc(h[0], h[1], s * 0.036, 0, 7);
    x.fill();
  };
  arm(Math.PI, '#d99a66');
  arm(0, sk);
  limb(
    x,
    [
      [-s * 0.2, -s * 0.045],
      [-s * 0.38, -s * 0.03 + Math.sin(q * 4) * s * 0.03 * (sp || 0.3)],
    ],
    s * 0.06,
    sk,
  );
  limb(
    x,
    [
      [s * 0.01, -s * 0.085],
      [-s * 0.2, -s * 0.05],
    ],
    s * 0.15,
    c1,
  );
  limb(
    x,
    [
      [-s * 0.17, -s * 0.055],
      [-s * 0.22, -s * 0.047],
    ],
    s * 0.14,
    c2,
  );
  tag(x, r, -s * 0.08, -s * 0.085, s * 0.95, -0.14);
  x.save();
  x.translate(s * 0.13, -s * 0.03);
  drawHd(x, r, s * 0.44, Math.sin(q) * 0.07 * sp, c1);
  x.restore();
  if (r.up) return;
  x.fillStyle = '#2b9fd8c8';
  x.beginPath();
  x.moveTo(-s * 0.5, s * 0.09);
  x.lineTo(-s * 0.5, -s * 0.01);
  for (let i = 0; i <= 10; i++)
    x.lineTo(-s * 0.5 + i * s * 0.09, -s * 0.012 + Math.sin(i * 1.3 + r.ph) * s * 0.012);
  x.lineTo(s * 0.4, s * 0.09);
  x.fill();
  x.strokeStyle = '#ffffffd0';
  x.lineWidth = s * 0.012;
  x.beginPath();
  for (let i = 0; i <= 10; i++) {
    const X = -s * 0.5 + i * s * 0.09,
      Y = -s * 0.012 + Math.sin(i * 1.3 + r.ph) * s * 0.012;
    i ? x.lineTo(X, Y) : x.moveTo(X, Y);
  }
  x.stroke();
};

export const cyclist = (x, r, s, sp) => {
  const [c1, c2] = KIT[(r.no - 1) % KIT.length],
    q = r.ph * 0.8,
    sk = '#f0bd92',
    R = s * 0.145,
    A = [-s * 0.2, -R],
    B = [s * 0.2, -R],
    C = [-s * 0.02, -R],
    hip = [-s * 0.09, -s * 0.42 + Math.sin(q * 2) * s * 0.006],
    sh = [s * 0.06, -s * 0.62],
    bar = [s * 0.19, -s * 0.41],
    wheel = (p) => {
      x.strokeStyle = '#2b0610';
      x.lineWidth = s * 0.022;
      x.beginPath();
      x.arc(p[0], p[1], R, 0, 7);
      x.stroke();
      x.strokeStyle = '#ffffffb0';
      x.lineWidth = s * 0.006;
      for (let i = 0; i < 4; i++) {
        const a = q * 1.6 + i * 0.785;
        x.beginPath();
        x.moveTo(p[0] - Math.cos(a) * R, p[1] - Math.sin(a) * R);
        x.lineTo(p[0] + Math.cos(a) * R, p[1] + Math.sin(a) * R);
        x.stroke();
      }
    };
  const leg = (o, c) => {
    const f = [C[0] + Math.cos(q + o) * s * 0.07, C[1] + Math.sin(q + o) * s * 0.07];
    limb(x, [hip, joint(hip, f, s * 0.17, s * 0.17, -1), f], s * 0.06, c);
    limb(x, [f, [f[0] + s * 0.055, f[1]]], s * 0.045, '#fff');
  };
  leg(Math.PI, '#d99a66');
  wheel(A);
  wheel(B);
  limb(x, [A, [-s * 0.08, -s * 0.36], [s * 0.14, -s * 0.34], C, A], s * 0.02, c2);
  limb(x, [C, [-s * 0.09, -s * 0.39]], s * 0.02, c2);
  limb(x, [B, [s * 0.14, -s * 0.34], bar], s * 0.02, c2);
  limb(x, [hip, sh], s * 0.16, c1);
  limb(x, [hip, [hip[0] + s * 0.02, hip[1] - s * 0.03]], s * 0.17, c2);
  tag(x, r, -s * 0.005, -s * 0.52, s, 0.62);
  leg(0, sk);
  const e = joint(sh, bar, s * 0.14, s * 0.14, 1);
  limb(x, [sh, e], s * 0.06, c1);
  limb(x, [e, bar], s * 0.045, sk);
  x.save();
  x.translate(sh[0] + s * 0.03, sh[1] - s * 0.03);
  drawHd(x, r, s * 0.48, Math.sin(q) * 0.04 * sp + 0.05, c1);
  x.restore();
};

export const sacker = (x, r, s, sp) => {
  const [c1] = KIT[(r.no - 1) % KIT.length],
    h = Math.abs(Math.sin(r.ph * 0.5)) * sp,
    sq = 1 - Math.max(0, 0.25 - h) * 0.5 * sp;
  x.translate(0, -h * s * 0.2);
  x.rotate((0.1 - h * 0.12) * sp);
  x.scale(2 - sq, sq);
  const S = (a, b) => [a * s, b * s],
    top = -0.33;
  limb(x, [S(-0.09, -0.5), S(-0.16, -0.42), S(-0.13, top)], s * 0.055, c1);
  limb(x, [S(0, -0.3), S(0.01, -0.52)], s * 0.17, c1);
  tag(x, r, s * 0.005, -s * 0.44, s, 0);
  poly(
    x,
    [S(-0.13, top), S(0.13, top), S(0.17, -0.12), S(0.14, 0), S(-0.15, 0), S(-0.18, -0.12)],
    '#d2a766',
    s * 0.02,
  );
  poly(x, [S(-0.13, top), S(-0.05, top), S(-0.09, 0), S(-0.15, 0), S(-0.18, -0.12)], '#b0854a');
  x.strokeStyle = '#8a6432';
  x.lineWidth = s * 0.012;
  x.beginPath();
  x.moveTo(s * 0.05, -s * 0.27);
  x.lineTo(s * 0.08, -s * 0.05);
  x.moveTo(0, -s * 0.22);
  x.lineTo(s * 0.01, -s * 0.08);
  x.stroke();
  limb(x, [S(-0.13, top), S(0, top + 0.015), S(0.13, top)], s * 0.03, '#e6c58c');
  limb(x, [S(0.07, -0.5), S(0.17, -0.43), S(0.13, top)], s * 0.055, c1);
  x.fillStyle = '#f0bd92';
  for (const v of [-0.13, 0.13]) {
    x.beginPath();
    x.arc(v * s, top * s, s * 0.036, 0, 7);
    x.fill();
  }
  x.save();
  x.translate(s * 0.02, -s * 0.56);
  drawHd(x, r, s * 0.5, Math.sin(r.ph * 0.5) * 0.06 * sp, c1);
  x.restore();
};

export const skier = (x, r, s, sp) => {
  const [c1, c2] = KIT[(r.no - 1) % KIT.length],
    q = r.ph * 0.55,
    S = (a, b) => [a * s, b * s],
    k = Math.sin(q) * (sp || 0.1),
    d = Math.max(0, k) * 0.05;
  x.rotate(0.07 * sp);
  const ski = (y, o, c) => {
    x.strokeStyle = c;
    x.lineCap = 'round';
    x.lineWidth = s * 0.026;
    x.beginPath();
    x.moveTo(-s * (0.3 - o), y * s);
    x.lineTo(s * (0.3 + o), y * s);
    x.quadraticCurveTo(s * (0.38 + o), y * s, s * (0.41 + o), (y - 0.07) * s);
    x.stroke();
  };
  const pole = (h, c) => {
    limb(x, [h, [h[0] - s * (0.2 + k * 0.14), -s * 0.01]], s * 0.014, '#5b6066');
    x.fillStyle = c;
    x.beginPath();
    x.ellipse(h[0] - s * (0.18 + k * 0.12), -s * 0.045, s * 0.03, s * 0.012, 0, 0, 7);
    x.fill();
  };
  const hip = S(-0.1, -0.25 + d),
    sh = S(0.06 + k * 0.02, -0.43 + d * 1.5),
    h1 = S(0.17 - k * 0.1, -0.27),
    h2 = S(0.22 - k * 0.1, -0.29);
  ski(-0.045, 0.05, c2);
  pole(h2, c2);
  limb(x, [hip, joint(hip, S(0.05, -0.06), s * 0.14, s * 0.14, -1), S(0.05, -0.06)], s * 0.07, '#16325c');
  ski(-0.012, 0, c1);
  limb(x, [hip, joint(hip, S(0, -0.04), s * 0.14, s * 0.14, -1), S(0, -0.04)], s * 0.075, c2);
  limb(x, [S(-0.02, -0.04), S(0.05, -0.04)], s * 0.055, '#2b0610');
  torso(x, r, s, hip, sh, h1, 0.47, k * 0.05);
  pole(h1, c1);
  x.strokeStyle = c1 === '#e8344f' ? '#ffd91a' : '#e8344f';
  x.lineCap = 'round';
  x.lineWidth = s * 0.045;
  const w = Math.sin(r.ph * 1.3) * s * 0.03;
  x.beginPath();
  x.moveTo(sh[0] + s * 0.05, sh[1] - s * 0.02);
  x.lineTo(sh[0] - s * 0.05, sh[1] - s * 0.02);
  x.quadraticCurveTo(sh[0] - s * 0.16, sh[1] - s * 0.05 + w, sh[0] - s * 0.27, sh[1] - w);
  x.stroke();
};

export const skater = (x, r, s, sp) => {
  const [c1, c2] = kitOf(r),
    S = (a, b) => [a * s, b * s],
    q = r.ph * 0.42,
    k = sp ? Math.max(0, Math.sin(q)) : 0,
    v = Math.sin(q * 0.9) * (sp || 0.2);
  for (const X of [-0.17, 0.17]) {
    oval(x, s, X, -0.03, 0.034, 0.034, '#fff');
    oval(x, s, X, -0.03, 0.015, 0.015, '#5b6066');
  }
  limb(x, [S(-0.29, -0.11), S(-0.21, -0.075), S(0.21, -0.075), S(0.29, -0.11)], s * 0.03, c2);
  const hip = S(-0.03, -0.33 + k * 0.02),
    sh = S(0.03 + v * 0.03, -0.53),
    push = k > 0.02 ? S(-0.1 - k * 0.24, -0.02 - Math.max(0, -Math.cos(q)) * 0.08) : S(-0.12, -0.1);
  limb(x, [sh, S(-0.12, -0.55 - v * 0.05), S(-0.24, -0.6 - v * 0.08)], s * 0.052, c1);
  limb(x, [hip, joint(hip, push, s * 0.17, s * 0.17, -1), push], s * 0.07, '#d99a66');
  limb(x, [push, [push[0] + s * 0.06, push[1]]], s * 0.05, '#fff');
  const f = S(0.09, -0.1);
  limb(x, [hip, joint(hip, f, s * 0.15, s * 0.15, -1), f], s * 0.075, '#f0bd92');
  limb(x, [f, [f[0] + s * 0.065, f[1]]], s * 0.052, '#fff');
  torso(x, r, s, hip, sh, S(0.24, -0.5 + v * 0.07), 0.47, v * 0.07);
};

/* everybody small again: romper, nappy, hands and knees; a hand or knee is off the floor only while it reaches forward */
export const baby = (x, r, s, sp) => {
  const [c1, c2] = kitOf(r),
    z = s * 1.12,
    S = (a, b) => [a * z, b * z],
    q = r.ph * 0.7,
    k = sp || 0.12,
    v = Math.sin(q),
    skin = '#f3c49c',
    dk = '#dda276';
  x.translate(0, -Math.abs(Math.cos(q)) * z * 0.02 * k);
  x.rotate(v * 0.035 * k);
  const limbs = (o, near) => {
    const a = q + o,
      c = near ? skin : dk,
      kn = S(-0.13 + Math.cos(a) * 0.075 * k, -0.045 - Math.max(0, -Math.sin(a)) * 0.055 * k),
      ft = [kn[0] - z * 0.15, kn[1] + z * 0.005 - Math.max(0, -Math.sin(a)) * z * 0.03 * k],
      b = a + Math.PI,
      hd = S(0.15 + Math.cos(b) * 0.095 * k, -0.03 - Math.max(0, -Math.sin(b)) * 0.075 * k),
      sh = S(0.1, -0.2);
    limb(x, [S(-0.19, -0.17), kn], z * 0.105, near ? c1 : c2);
    limb(x, [kn, ft], z * 0.078, c);
    oval(x, z, ft[0] / z - 0.02, ft[1] / z - 0.008, 0.035, 0.042, c);
    const e = joint(sh, hd, z * 0.1, z * 0.1, 1);
    limb(x, [sh, e], z * 0.085, near ? c1 : c2);
    limb(x, [e, hd], z * 0.066, c);
    oval(x, z, hd[0] / z + 0.012, hd[1] / z, 0.04, 0.03, c);
  };
  limbs(Math.PI, false);
  x.fillStyle = '#2b061066';
  x.beginPath();
  x.ellipse(-z * 0.04, -z * 0.215, z * 0.205, z * 0.118, -0.06, 0, 7);
  x.fill();
  oval(x, z, -0.04, -0.215, 0.193, 0.106, c1, -0.06);
  x.fillStyle = '#fff';
  x.strokeStyle = '#c9bfc4';
  x.lineWidth = z * 0.01;
  x.beginPath();
  x.ellipse(-z * 0.17, -z * 0.2, z * 0.112, z * 0.118, -0.2, 0, 7);
  x.fill();
  x.stroke();
  oval(x, z, -0.09, -0.245, 0.018, 0.018, '#ffd91a');
  curve(x, z, [-0.26, -0.17, -0.2, -0.12, -0.12, -0.115], 0.01, '#c9bfc4');
  tag(x, r, -z * 0.015, -z * 0.245, z * 0.95, -0.06);
  limbs(0, true);
  x.save();
  x.translate(z * 0.165, -z * 0.255);
  bonnet(x, r, z * 0.5, v * 0.06 * k, c1);
  x.restore();
};

export const model = (x, r, s, sp) => {
  const [c1, c2] = kitOf(r),
    q = r.ph * 0.52,
    S = (a, b) => [a * s, b * s],
    v = Math.sin(q),
    k = sp || 0.12,
    w = v * 0.03 * k,
    skin = '#f0bd92';
  const sv = (performance.now() - (r.shoveAt || -9e9)) / 460,
    push = sv < 1 ? Math.sin(Math.PI * Math.min(1, sv * 1.05)) : 0;
  x.translate(push * s * 0.05, -Math.abs(Math.cos(q)) * s * 0.018 * k);
  x.rotate(push * 0.13);
  const hip = [0.0 + w, -0.37],
    sho = [0.02 - w * 0.8, -0.57],
    foot = (o) => [0.02 + Math.cos(q + o) * 0.17 * k, -Math.max(0, -Math.sin(q + o)) * 0.05 * k],
    shoe = (f) => {
      limb(x, [S(f[0] - 0.01, f[1] - 0.045), S(f[0] + 0.075, f[1] - 0.012)], s * 0.03, '#ffd91a');
      limb(x, [S(f[0] - 0.015, f[1] - 0.04), S(f[0] - 0.02, f[1])], s * 0.014, '#ffd91a');
    };
  const f2 = foot(Math.PI),
    f1 = foot(0);
  shoe(f2);
  if (f1[0] <= 0.05) shoe(f1); /* legs stay under the gown; its front hem moves with the leading foot */
  const hem = 0.095 + Math.max(0, f1[0] - 0.03, f2[0] - 0.03) * 0.8;
  {
    const h = [mix(sho[0] + 0.02 - Math.cos(q) * 0.13 * k, sho[0] + 0.27, push), mix(-0.33, -0.53, push)],
      e = joint(S(...sho), S(...h), s * 0.13, s * 0.13, 1);
    limb(x, [S(...sho), e], s * 0.044, '#d99a66');
    limb(x, [e, S(...h)], s * 0.042, c2);
  }
  /* skirt with a train that lags behind */
  const tr = Math.sin(q - 0.9) * 0.03 * k,
    g = x.createLinearGradient(0, -s * 0.42, 0, 0);
  g.addColorStop(0, c1);
  g.addColorStop(0.62, c1);
  g.addColorStop(1, c2);
  const skirt = () => {
    x.beginPath();
    x.moveTo((hip[0] - 0.062) * s, -s * 0.43);
    x.bezierCurveTo(-s * 0.15, -s * 0.33, -s * 0.13, -s * 0.16, -s * (0.34 + tr), -s * 0.035);
    x.quadraticCurveTo(-s * (0.42 + tr), -s * 0.0, -s * (0.5 + tr * 2), s * 0.004);
    x.bezierCurveTo(-s * 0.3, s * 0.022, -s * 0.1, s * 0.012, s * hem, -s * 0.012);
    x.bezierCurveTo(s * (hem * 0.6 + 0.05), -s * 0.14, s * 0.115, -s * 0.3, (hip[0] + 0.062) * s, -s * 0.43);
    x.closePath();
  };
  skirt();
  x.strokeStyle = '#2b061066';
  x.lineWidth = s * 0.02;
  x.stroke();
  x.fillStyle = g;
  x.fill();
  x.save();
  x.clip();
  x.strokeStyle = '#ffffff45';
  x.lineWidth = s * 0.012;
  for (const a of [-0.02, -0.09, -0.17, -0.26]) {
    x.beginPath();
    x.moveTo((hip[0] - 0.01) * s, -s * 0.38);
    x.quadraticCurveTo(s * (a * 0.4), -s * 0.18, s * (a * 1.6 - tr), s * 0.01);
    x.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const a = 0.5 + 0.5 * Math.sin(performance.now() / 160 + i * 2.3),
      Y = -0.36 + chance(i + 5) * 0.34;
    twinkle(
      x,
      s * (0.09 - (Y + 0.4) * 1.05 * chance(i)),
      s * Y,
      s * 0.022 * a,
      c1 === '#ffffff' ? '#ffd36a' : '#ffffff',
    );
  }
  x.restore();
  /* the slit opens only over the leading leg, and the leg is drawn only inside that opening */
  if (f1[0] > 0.05) {
    const o = Math.min(1, (f1[0] - 0.05) / 0.07),
      A = S(0.05, -0.29),
      L = S(f1[0] - 0.03 - 0.045 * o, -0.004),
      Q = S(hem - 0.012, -0.012);
    x.save();
    x.beginPath();
    x.moveTo(...A);
    x.quadraticCurveTo(s * (f1[0] * 0.45 + 0.0), -s * 0.13, ...L);
    x.lineTo(...Q);
    x.quadraticCurveTo(s * (hem * 0.62 + 0.045), -s * 0.15, ...A);
    x.closePath();
    x.fillStyle = '#2b061070';
    x.fill();
    x.clip();
    limb(
      x,
      [S(hip[0] + 0.02, -0.34), S(f1[0] * 0.55 + 0.035, -0.17), S(f1[0], f1[1] - 0.045)],
      s * 0.056,
      skin,
    );
    x.restore();
    shoe(f1);
  }
  const B = [
    S(hip[0] - 0.066, -0.425),
    S(-0.05, -0.48),
    S(sho[0] - 0.07, -0.555),
    S(sho[0] - 0.02, -0.53),
    S(sho[0] + 0.035, -0.53),
    S(sho[0] + 0.075, -0.56),
    S(0.068, -0.48),
    S(hip[0] + 0.066, -0.425),
  ];
  limb(x, [S(sho[0] - 0.045, -0.575), S(sho[0] + 0.05, -0.575)], s * 0.05, skin);
  limb(x, [S(sho[0], -0.57), S(sho[0] + 0.005, -0.62)], s * 0.07, skin);
  poly(x, B, c1, s * 0.016);
  poly(
    x,
    [S(sho[0] + 0.04, -0.585), S(sho[0] + 0.075, -0.565), S(hip[0] - 0.035, -0.4), S(hip[0] - 0.066, -0.43)],
    '#fff',
    s * 0.008,
  );
  tag(x, r, ((sho[0] + hip[0]) / 2) * s, -s * 0.485, s * 0.8, -0.75);
  {
    const a = S(sho[0] - 0.055, -0.565),
      h = S(mix(hip[0] - 0.045, sho[0] + 0.25, push), mix(-0.41, -0.49, push)),
      e = S(mix(sho[0] - 0.19, sho[0] + 0.1, push), mix(-0.475, -0.47, push));
    limb(x, [a, e], s * 0.045, skin);
    limb(x, [e, h], s * 0.043, c2);
    disc(x, h[0], h[1], s * 0.028, skin);
  }
  x.save();
  x.translate((sho[0] + 0.01) * s, -s * 0.6);
  glam(x, r, s * 0.46, w * 1.6, c1, Math.sin(q * 2 - 0.7) * k);
  x.restore();
};
