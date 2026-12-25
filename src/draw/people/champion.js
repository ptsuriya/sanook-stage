/* the winner facing us, with one move flowing into the next. A pose gives, in body heights from the feet:
   y lift, lean, hip shift, hands and feet [left, right], elbows out (1) or in (-1), head tilt */
import { antlered, bonnet, glam, hatted } from '../hats.js';
import { KIT, kitOf } from '../kit.js';
import { disc, joint, limb, poly, twinkle } from '../primitives.js';
import { chance, mix, sm } from '../../lib/math.js';

const POSES = {
  jump: (t) => {
    const u = (t * 1.45) % 1,
      c =
        u < 0.2
          ? Math.sin((u / 0.2) * Math.PI)
          : u > 0.78
            ? Math.sin(((u - 0.78) / 0.22) * Math.PI) * 0.8
            : 0,
      a = u > 0.18 && u < 0.8 ? Math.sin(((u - 0.18) / 0.62) * Math.PI) : 0,
      w = Math.sin(t * 22) * 0.02 * a;
    return {
      y: a * 0.21 - c * 0.075,
      lean: 0,
      hip: 0,
      hands: [
        [-0.23 - 0.13 * a + w, -0.42 - 0.42 * a],
        [0.23 + 0.13 * a - w, -0.42 - 0.42 * a],
      ],
      feet: [
        [-0.09 - 0.1 * a, -0.05 * a - c * 0.0],
        [0.09 + 0.1 * a, -0.05 * a],
      ],
      elbow: [1, 1],
      head: Math.sin(t * 4.5) * 0.07,
      plant: 1 - a,
    };
  },
  trophy: (t) => {
    const b = Math.abs(Math.sin(t * 4.2));
    return {
      y: -0.02 + b * 0.025,
      lean: -0.05 + Math.sin(t * 2.1) * 0.04,
      hip: 0.02,
      hands: [
        [-0.17, -0.33],
        [0.33, -0.74 - b * 0.07],
      ],
      feet: [
        [-0.1, 0],
        [0.1, 0],
      ],
      elbow: [-1, 1],
      head: 0.1 + Math.sin(t * 2.1) * 0.06,
      plant: 1,
      cup: 1,
    };
  },
  dance: (t) => {
    const q = t * 6.4,
      v = Math.sin(q),
      k = Math.max(0, v),
      m = Math.max(0, -v);
    return {
      y: -0.03 + Math.abs(v) * 0.03,
      lean: v * 0.1,
      hip: -v * 0.055,
      hands: [
        [-0.27 - 0.05 * k, -0.52 - 0.32 * k],
        [0.27 + 0.05 * m, -0.52 - 0.32 * m],
      ],
      feet: [
        [-0.11, -0.07 * m],
        [0.11, -0.07 * k],
      ],
      elbow: [1, 1],
      head: -v * 0.13,
      plant: 1,
    };
  },
  flex: (t) => {
    const p = 0.5 + 0.5 * Math.sin(t * 7);
    return {
      y: -0.015 * p,
      lean: Math.sin(t * 2.4) * 0.05,
      hip: 0,
      hands: [
        [-0.23 + 0.02 * p, -0.71 - 0.02 * p],
        [0.23 - 0.02 * p, -0.71 - 0.02 * p],
      ],
      feet: [
        [-0.12, 0],
        [0.12, 0],
      ],
      elbow: [1, 1],
      head: Math.sin(t * 2.4) * 0.1,
      plant: 1,
    };
  },
  wave: (t) => ({
    y: Math.abs(Math.sin(t * 3.6)) * 0.018,
    lean: Math.sin(t * 1.8) * 0.04,
    hip: 0,
    hands: [
      [-0.17, -0.33],
      [0.27 + 0.07 * Math.sin(t * 9), -0.76],
    ],
    feet: [
      [-0.07, 0],
      [0.07, 0],
    ],
    elbow: [-1, 1],
    head: 0.05 + Math.sin(t * 1.8) * 0.05,
    plant: 1,
  }),
  clap: (t) => {
    const g = 0.025 + 0.12 * Math.abs(Math.sin(t * 8));
    return {
      y: Math.abs(Math.sin(t * 4)) * 0.02,
      lean: 0,
      hip: 0,
      hands: [
        [-g, -0.56],
        [g, -0.56],
      ],
      feet: [
        [-0.07, 0],
        [0.07, 0],
      ],
      elbow: [1, 1],
      head: Math.sin(t * 4) * 0.05,
      plant: 1,
    };
  },
};

const SHOW = [
  ['jump', 2.76],
  ['trophy', 2.7],
  ['dance', 2.95],
  ['flex', 2.4],
];

const SHOWN = SHOW.reduce((n, v) => n + v[1], 0);

const blendPose = (a, b, k) => {
  if (k <= 0) return a;
  const m = (p, q) => p + (q - p) * k,
    v = (p, q) => p.map((e, i) => [m(e[0], q[i][0]), m(e[1], q[i][1])]);
  return {
    y: m(a.y, b.y),
    lean: m(a.lean, b.lean),
    hip: m(a.hip, b.hip),
    head: m(a.head, b.head),
    hands: v(a.hands, b.hands),
    feet: v(a.feet, b.feet),
    elbow: k < 0.5 ? a.elbow : b.elbow,
    cup: m(a.cup || 0, b.cup || 0),
  };
};

const cup = (x, X, Y, z, k) => {
  x.save();
  x.translate(X, Y);
  x.scale(z * k, z * k);
  x.strokeStyle = '#8a6200';
  x.lineWidth = 0.09;
  x.fillStyle = '#ffd91a';
  for (const d of [-1, 1]) {
    x.beginPath();
    x.ellipse(d * 0.42, -0.95, 0.2, 0.26, 0, 0, 7);
    x.stroke();
    x.strokeStyle = '#ffd91a';
    x.lineWidth = 0.06;
    x.stroke();
    x.strokeStyle = '#8a6200';
    x.lineWidth = 0.09;
  }
  x.beginPath();
  x.moveTo(-0.46, -1.32);
  x.lineTo(0.46, -1.32);
  x.quadraticCurveTo(0.44, -0.58, 0.1, -0.5);
  x.lineTo(0.1, -0.22);
  x.lineTo(0.3, -0.06);
  x.lineTo(-0.3, -0.06);
  x.lineTo(-0.1, -0.22);
  x.lineTo(-0.1, -0.5);
  x.quadraticCurveTo(-0.44, -0.58, -0.46, -1.32);
  x.closePath();
  x.stroke();
  x.fill();
  x.fillStyle = '#fff6b8';
  x.fillRect(-0.32, -1.22, 0.12, 0.44);
  x.fillStyle = '#c4122f';
  x.font = '700 .5px Mitr,sans-serif';
  x.restore();
};
/* a knitted party jumper: zigzag bands and dots in the wearer's second colour */
const jumper = (x, s, c1, c2) => {
  const w = s * 0.112;
  x.save();
  x.beginPath();
  x.roundRect(-w, -s * 0.252, w * 2, s * 0.275, s * 0.05);
  x.clip();
  x.fillStyle = c1;
  x.fillRect(-w, -s * 0.26, w * 2, s * 0.3);
  x.strokeStyle = c2;
  x.lineWidth = s * 0.014;
  x.lineJoin = 'round';
  for (const y of [-0.17, -0.06]) {
    x.beginPath();
    for (let i = 0; i <= 8; i++) x.lineTo(-w + (i * w) / 4, s * (y + (i % 2 ? -0.02 : 0.02)));
    x.stroke();
  }
  for (let i = 0; i < 5; i++) disc(x, w * (i - 2) * 0.42, -s * 0.115, s * 0.011, '#fff');
  x.fillStyle = c2;
  x.fillRect(-w, -s * 0.252, w * 2, s * 0.022);
  x.fillRect(-w, -s * 0.002, w * 2, s * 0.03);
  x.restore();
};
export const champion = (x, r, s, t, only) => {
  const [c1, c2] = KIT[(r.no - 1) % KIT.length],
    skin = '#f0bd92',
    shade = '#e0a878';
  let p;
  if (only) {
    p = POSES[only](r.leader ? t * 0.45 : t);
    if (r.flip) {
      const f = ([a, b]) => [-a, b];
      p = {
        ...p,
        lean: -p.lean,
        hip: -p.hip,
        head: -p.head,
        hands: [f(p.hands[1]), f(p.hands[0])],
        feet: [f(p.feet[1]), f(p.feet[0])],
        elbow: [p.elbow[1], p.elbow[0]],
      };
    }
  } else {
    let k = t % SHOWN,
      i = 0;
    while (k > SHOW[i][1]) k -= SHOW[i++][1];
    const n = SHOW[(i + 1) % SHOW.length][0],
      e = Math.max(0, (k - SHOW[i][1] + 0.32) / 0.32);
    p = blendPose(POSES[SHOW[i][0]](k), POSES[n](0), e * e * (3 - 2 * e));
  }
  /* leaders stand still and upright on straight legs; only the waving hand moves, slowly */
  if (r.leader)
    p = {
      ...p,
      y: 0,
      lean: 0,
      hip: 0,
      head: 0,
      feet: [
        [-0.055, 0],
        [0.055, 0],
      ],
    };
  const S = (a, b) => [a * s, b * s],
    Y = -p.y,
    hx = p.hip,
    hipY = -0.3 + Y,
    sn = Math.sin(p.lean),
    cs = Math.cos(p.lean),
    at = (a, b) => S(hx + a * cs - b * sn, hipY + a * sn + b * cs);
  p.feet.forEach(([fx, fy], i) => {
    const d = i ? 1 : -1,
      h = S(hx + d * 0.05, hipY + 0.01),
      f = S(fx, Math.min(0, fy + (p.y > 0.03 ? Y * 0.92 : 0)));
    limb(
      x,
      r.leader ? [h, f] : [h, joint(h, f, s * 0.152, s * 0.152, -d), f],
      s * (r.festive ? 0.092 : 0.078),
      r.festive ? (i ? '#2c3442' : '#232a36') : i ? skin : shade,
    );
    limb(
      x,
      [
        [f[0] - d * s * 0.01, f[1] - s * 0.012],
        [f[0] + d * s * 0.06, f[1] - s * 0.008],
      ],
      s * 0.066,
      r.festive ? '#17191f' : '#fff',
    );
  });
  x.save();
  x.translate(hx * s, hipY * s);
  x.rotate(p.lean);
  x.fillStyle = '#2b061066';
  x.beginPath();
  x.roundRect(-s * 0.122, -s * 0.262, s * 0.244, s * 0.31, s * 0.075);
  x.fill();
  x.fillStyle = c1;
  x.beginPath();
  x.roundRect(-s * 0.112, -s * 0.252, s * 0.224, s * 0.28, s * 0.07);
  x.fill();
  x.fillStyle = c2;
  x.beginPath();
  x.roundRect(-s * 0.115, -s * 0.035, s * 0.23, s * 0.085, s * 0.03);
  x.fill();
  if (r.festive) jumper(x, s, c1, c2);
  else {
    x.fillStyle = '#fff';
    x.beginPath();
    x.roundRect(-s * 0.062, -s * 0.135, s * 0.124, s * 0.088, s * 0.015);
    x.fill();
    x.fillStyle = '#2b0610';
    x.font = `700 ${s * 0.078}px Mitr,sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(r.no, 0, -s * 0.089);
  }
  if (!r.festive && (!only || only === 'jump')) {
    x.strokeStyle = '#c4122f';
    x.lineWidth = s * 0.022;
    x.lineCap = x.lineJoin = 'round';
    x.beginPath();
    x.moveTo(-s * 0.07, -s * 0.245);
    x.lineTo(0, -s * 0.165);
    x.lineTo(s * 0.07, -s * 0.245);
    x.stroke();
    x.fillStyle = '#8a6200';
    x.beginPath();
    x.arc(0, -s * 0.158, s * 0.036, 0, 7);
    x.fill();
    x.fillStyle = '#ffd91a';
    x.beginPath();
    x.arc(0, -s * 0.158, s * 0.029, 0, 7);
    x.fill();
  }
  x.restore();
  const n = at(0, -0.265);
  x.save();
  x.translate(...n);
  ((!r.festive && { catwalk: glam, crawl: bonnet, reindeer: antlered }[r.outfit]) || hatted)(
    x,
    r,
    s * (!r.festive && r.outfit === 'catwalk' ? 0.46 : 0.5),
    p.lean * 0.5 + p.head,
    c1,
  );
  x.restore();
  p.hands.forEach(([X, H], i) => {
    const d = i ? 1 : -1,
      a = at(d * 0.09, -0.215),
      h = S(X + hx * 0.5, H + Y),
      e = joint(a, h, s * 0.165, s * 0.165, d * p.elbow[i]);
    if (i && p.cup > 0.03) cup(x, h[0], h[1] + s * 0.02, s * 0.24, p.cup);
    limb(x, [a, e], s * (r.festive ? 0.078 : 0.072), c1);
    if (r.festive) {
      const q = (v, k) => a[v] + (e[v] - a[v]) * k;
      x.lineCap = 'butt';
      x.strokeStyle = c2;
      x.lineWidth = s * 0.08;
      x.beginPath();
      x.moveTo(q(0, 0.8), q(1, 0.8));
      x.lineTo(q(0, 0.94), q(1, 0.94));
      x.stroke();
    }
    limb(x, [e, h], s * 0.056, skin);
    x.fillStyle = '#2b061066';
    x.beginPath();
    x.arc(h[0], h[1], s * 0.05, 0, 7);
    x.fill();
    x.fillStyle = skin;
    x.beginPath();
    x.arc(h[0], h[1], s * 0.043, 0, 7);
    x.fill();
  });
};

/* the catwalk winner is crowned: evening gown, sash and bouquet; a hand to the cheek in disbelief first, then the slow wave */
export const queen = (x, r, s, t) => {
  const [c1, c2] = kitOf(r),
    S = (a, b) => [a * s, b * s],
    skin = '#f0bd92',
    w = Math.sin(t * 1.9) * 0.014,
    k = sm(t, 1.7, 2.2),
    now = performance.now(),
    P = (m, ...c) => {
      x.beginPath();
      x.moveTo(...S(...m));
      for (const b of c)
        b.length > 4
          ? x.bezierCurveTo(...b.map((v) => v * s))
          : b.length > 2
            ? x.quadraticCurveTo(...b.map((v) => v * s))
            : x.lineTo(...S(...b));
      x.closePath();
    };
  const g = x.createLinearGradient(0, -s * 0.45, 0, 0);
  g.addColorStop(0, c1);
  g.addColorStop(0.55, c1);
  g.addColorStop(1, c2);
  const paint = (f) => {
    x.strokeStyle = '#2b061066';
    x.lineWidth = s * 0.022;
    x.lineJoin = 'round';
    x.stroke();
    x.fillStyle = f;
    x.fill();
  };
  P([0.06, -0.2], [0.16, -0.08, 0.3, -0.04, 0.46, 0.0], [0.3, 0.05, 0.0, 0.035]);
  paint(c2); /* train */
  P(
    [w - 0.07, -0.425],
    [w - 0.16, -0.34, -0.125, -0.22, -0.125, -0.15],
    [-0.14, -0.07, -0.2, -0.035, -0.28, 0.0],
    [0, 0.05, 0.28, 0.0],
    [0.2, -0.035, 0.14, -0.07, 0.125, -0.15],
    [0.125, -0.22, w + 0.16, -0.34, w + 0.07, -0.425],
  );
  paint(g);
  x.save();
  x.clip();
  x.strokeStyle = '#ffffff45';
  x.lineWidth = s * 0.012;
  for (const a of [-0.8, -0.45, -0.1, 0.3, 0.7]) {
    x.beginPath();
    x.moveTo(...S(a * 0.09, -0.2));
    x.quadraticCurveTo(...[a * 0.12, -0.08, a * 0.27, 0.02].map((v) => v * s));
    x.stroke();
  }
  for (let i = 0; i < 20; i++)
    twinkle(
      x,
      s * (chance(i + 3) - 0.5) * (i % 2 ? 0.2 : 0.42),
      s * (i % 2 ? -0.4 + chance(i + 40) * 0.25 : -0.14 + chance(i + 40) * 0.13),
      s * 0.024 * (0.5 + 0.5 * Math.sin(now / 170 + i * 2.3)),
      c1 === '#ffffff' ? '#ffd36a' : '#ffffff',
    );
  x.restore();
  limb(x, [S(-0.07, -0.565), S(0.07, -0.565)], s * 0.055, skin);
  limb(x, [S(0, -0.56), S(w * 0.5, -0.63)], s * 0.075, skin);
  poly(x, [S(-0.09, -0.565), S(0.09, -0.565), S(0.075, -0.49), S(-0.075, -0.49)], skin);
  P(
    [w - 0.07, -0.42],
    [-0.055, -0.46, -0.09, -0.5],
    [-0.075, -0.55, -0.045, -0.55],
    [-0.012, -0.55, 0, -0.522],
    [0.012, -0.55, 0.045, -0.55],
    [0.075, -0.55, 0.09, -0.5],
    [0.055, -0.46, w + 0.07, -0.42],
  );
  paint(c1);
  x.strokeStyle = '#ffd91a';
  x.lineWidth = s * 0.016;
  x.beginPath();
  x.moveTo(...S(w - 0.068, -0.42));
  x.quadraticCurveTo(0, -s * 0.405, ...S(w + 0.068, -0.42));
  x.stroke();
  {
    const A = S(-0.078, -0.59),
      B = S(w + 0.078, -0.385),
      an = Math.atan2(B[1] - A[1], B[0] - A[0]),
      L = Math.hypot(B[0] - A[0], B[1] - A[1]),
      h = s * 0.084;
    poly(
      x,
      [
        S(w + 0.045, -0.41),
        S(w + 0.1, -0.385),
        S(w + 0.13 + w, -0.25),
        S(w + 0.095 + w, -0.262),
        S(w + 0.07 + w, -0.24),
      ],
      '#fff',
      s * 0.012,
    );
    x.save();
    x.translate(...A);
    x.rotate(an);
    x.fillStyle = '#fff';
    x.strokeStyle = '#2b061066';
    x.lineWidth = s * 0.012;
    x.beginPath();
    x.roundRect(0, -h / 2, L, h, s * 0.008);
    x.stroke();
    x.fill();
    x.fillStyle = '#ffd91a';
    x.fillRect(0, -h / 2, L, h * 0.13);
    x.fillRect(0, h * 0.37, L, h * 0.13);
    x.fillStyle = '#c4122f';
    x.font = `700 ${s * 0.06}px Mitr,sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('ชนะเลิศ', L * 0.6, h * 0.03);
    x.restore();
  }
  x.save();
  x.translate(w * 0.5 * s, -s * 0.6);
  glam(x, r, s * 0.48, w * 1.5 + Math.sin(t * 1.3) * 0.03, c1, Math.sin(t * 2.4) * 0.5);
  x.restore();
  const arm = (d, h, el) => {
    const a = S(d * 0.085, -0.555),
      H = S(...h),
      e = joint(a, H, s * 0.15, s * 0.15, d * el);
    limb(x, [a, e], s * 0.048, skin);
    limb(x, [[mix(a[0], e[0], 0.6), mix(a[1], e[1], 0.6)], e, H], s * 0.05, c2);
    disc(x, H[0], H[1], s * 0.034, c2);
  };
  {
    const [X, Y] = [0.255 + w, -0.42];
    for (const a of [-0.35, 0, 0.35])
      limb(x, [S(X, Y), S(X + Math.sin(a) * 0.07, Y + 0.1)], s * 0.012, '#2f9a4f');
    for (const [a, b] of [
      [-0.07, -0.02],
      [0.07, -0.02],
      [0, -0.08],
    ]) {
      x.fillStyle = '#2f9a4f';
      x.beginPath();
      x.ellipse((X + a * 1.2) * s, (Y + b) * s, s * 0.05, s * 0.028, a * 8, 0, 7);
      x.fill();
    }
    [
      [-0.05, -0.03],
      [0.05, -0.035],
      [0, -0.075],
      [-0.02, -0.005],
      [0.03, 0.0],
    ].forEach(([a, b], i) => {
      const q = S(X + a, Y + b);
      disc(x, ...q, s * 0.034, '#7d082080');
      disc(x, ...q, s * 0.03, i % 2 ? '#fff' : '#e8344f');
      disc(x, ...q, s * 0.013, i % 2 ? '#ffd91a' : '#7d0820');
    });
    arm(1, [X, Y + 0.045], -1);
  }
  arm(-1, [mix(-0.13, -0.3 + 0.035 * Math.sin(t * 5), k), mix(-0.68 + 0.008 * Math.sin(t * 16), -0.8, k)], 1);
};
