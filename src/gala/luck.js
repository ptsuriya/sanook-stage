/* Three ways to let luck choose a number. The number is drawn first; the drums, the stick and the dice then show it. */
import { hit, roll, tone, whoosh } from '../audio/engine.js';
import { GIRLS, girlPic } from '../draw/hostess.js';
import { disc, joint, limb, oval, poly } from '../draw/primitives.js';
import { PULLED } from './reel.js';
import { EASE, mix, rnd } from '../lib/math.js';

const SPUN = 2.8;

/* seconds the lottery drums turn before the bell */
const luckBack = (x, W, H, cx, now, hot) => {
  let g = x.createRadialGradient(cx, H * 0.45, 20, cx, H * 0.45, Math.max(W, H) * 0.7);
  g.addColorStop(0, '#e52a49');
  g.addColorStop(0.5, '#8d0a25');
  g.addColorStop(1, '#2b0610');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) {
    x.save();
    x.translate(cx, H * 0.5);
    x.rotate(i * 0.4488 + now / (hot ? 1800 : 6000));
    x.fillStyle = hot ? ['#ffd91a38', '#ff6fae2c'][i % 2] : '#ffffff12';
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(-W * 0.09, -W);
    x.lineTo(W * 0.09, -W);
    x.fill();
    x.restore();
  }
};

const big = (x, n, X, Y, z, c) => {
  x.fillStyle = c;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = `700 ${z}px Mitr,sans-serif`;
  x.fillText(n, X, Y);
};

/* a lady at the lottery or the dice; part 1 is her body, 2 her arms, 4 her hands, so that something she holds can be drawn between arms and hands; h1 and h2 are the points her near and far hands reach for */
const lady = (x, i, mood, gx, gy, k, m, h1, h2, low, part = 3) => {
  const im = girlPic(i, mood),
    [, c2] = GIRLS[i],
    c1 = GIRLS[i][0],
    n = (X, Y) => [gx + m * (X - 88) * k, gy + (Y - 300) * k],
    arm = (a, h, c, o) => {
      const d = Math.hypot(h[0] - a[0], h[1] - a[1]) || 1,
        L = part !== 3 ? Math.max(41 * k, d * 0.52) : Math.max(62 * k, d * 0.515),
        q = Math.min(1, (L * 1.98) / d),
        e = [a[0] + (h[0] - a[0]) * q, a[1] + (h[1] - a[1]) * q],
        j = joint(a, e, L, L, low ? o : (a[0] < gx ? 1 : -1) * (h[1] > a[1] ? 1 : -1));
      if (part & 2) limb(x, [a, j, e], 21 * k, c);
      if (part === 3 || part & 4) {
        disc(x, e[0], e[1], 11.8 * k, '#2b061055');
        disc(x, e[0], e[1], 10.6 * k, '#f5c79c');
      }
    };
  if (part & 1) {
    x.save();
    x.translate(gx, gy);
    x.scale(m * k, k);
    if (im.complete && im.naturalWidth) x.drawImage(im, -88, -340, 200, 370);
    x.restore();
  }
  if (part & 6) {
    const w = part === 3 ? 0 : 4;
    arm(n(54 - w, 156), h2 || n(20, 226), c2, m > 0 ? 1 : -1);
    arm(n(121 + w, 155), h1 || n(150, 226), c1, m > 0 === !!low ? 1 : -1);
  }
};

/* two clear drums, tens and ones, each holding only the digits that the closed boxes can still give. They turn, slow down while the bell rings, and one ball drops through on each short ring */
const drawLotto = (x, W, H, t, z, now) => {
  const u = Math.min(W / 1230, H / 730),
    cx = W / 2,
    edge = H * 0.86,
    R = 180 * u,
    cy = edge - 290 * u,
    won = t - z.halt[1],
    hot = won > 0,
    k = 1.42 * u;
  luckBack(x, W, H, cx, now, hot);
  for (const i of [0, 1]) for (const m of ['happy', 'smile', 'shock', 'effort']) girlPic(i, m);
  const mood = hot ? 'happy' : t > PULLED + SPUN + 1.6 ? 'shock' : 'smile',
    turn = z.halt.map((h) => {
      const a = h - 1.5,
        v = 6.2;
      return t < a ? t * v : t < h ? a * v + v * (t - a - (t - a) ** 2 / 3) : a * v + v * 0.75;
    }),
    wave = (o) => Math.sin(now / 90 + o) * 9 * u;
  [-1, 1].forEach((d, i) => {
    const X = cx + d * 208 * u;
    /* stand, ring and drum */
    for (const e of [-1, 1]) {
      x.fillStyle = '#ffffff45';
      x.fillRect(X + e * 66 * u - 9 * u, cy + R * 0.6, 18 * u, edge - cy - R * 0.6);
      x.fillStyle = '#ffffff80';
      x.fillRect(X + e * 66 * u - 9 * u, cy + R * 0.6, 4 * u, edge - cy - R * 0.6);
    }
    x.fillStyle = '#ffffff30';
    x.fillRect(X - 66 * u, edge - 16 * u, 132 * u, 16 * u);
    disc(x, X, cy, R + 15 * u, '#2b061070');
    disc(x, X, cy, R + 11 * u, '#ffffff70');
    let g = x.createRadialGradient(X - R * 0.35, cy - R * 0.4, 10, X, cy, R);
    g.addColorStop(0, '#f2587a');
    g.addColorStop(0.6, '#cf2147');
    g.addColorStop(1, '#9a1232');
    disc(x, X, cy, R, g);
    x.save();
    x.beginPath();
    x.arc(X, cy, R, 0, 7);
    x.clip();
    for (let v = 0; v < 3; v++) {
      const a = turn[i] * d + v * 2.094;
      x.strokeStyle = '#ffffff30';
      x.lineWidth = 11 * u;
      x.beginPath();
      x.moveTo(X + Math.cos(a) * 24 * u, cy + Math.sin(a) * 24 * u);
      x.lineTo(X + Math.cos(a) * R, cy + Math.sin(a) * R);
      x.stroke();
    }
    const br = (z.balls[i].length < 4 ? 36 : z.balls[i].length < 5 ? 30 : 25) * u,
      calm = EASE.io(Math.max(0, Math.min(1, (t - z.halt[i] + 0.35) / 0.45))),
      start = 1 - Math.min(1, Math.max(0, (t - 0.3) / 0.7));
    const set = z.balls[i],
      still = set.filter((b) => b !== z.lotto[i]),
      pile = (k, n) => {
        const row = k < 5 ? 0 : k < 9 ? 1 : 2,
          c = row === 0 ? Math.min(5, n) : row === 1 ? Math.min(4, n - 5) : 1,
          v = k - [0, 5, 9][row] - (c - 1) / 2;
        return [v * br * 1.96, R - br - 3 * u - row * br * 1.72 - v * v * br * 0.17];
      };
    for (const b of set) {
      const gone = t > z.halt[i] - 0.22;
      if (b === z.lotto[i] && gone) continue;
      const at = set.indexOf(b);
      const p = (((turn[i] * 0.155 + at * 0.37 + ((at * 3) % 7) * 0.013) % 1) + 1) % 1,
        rr = R - br - 3 * u,
        A = (v) => [Math.cos(v) * rr * d, Math.sin(v) * rr];
      let q;
      if (p < 0.55) q = A(Math.PI / 2 - (p / 0.55) * 3.3);
      else {
        const v = (p - 0.55) / 0.45,
          a = A(Math.PI / 2 - 3.3),
          e = A(Math.PI / 2 + 0.25);
        q = [mix(a[0], e[0], v), mix(a[1], e[1], v * v) - Math.sin(v * Math.PI) * 16 * u];
      }
      const rest = gone ? pile(still.indexOf(b), still.length) : pile(at, set.length),
        m = Math.max(calm, start),
        X1 = X + mix(q[0], rest[0], m),
        Y1 = cy + mix(q[1], rest[1], m);
      disc(x, X1, Y1, br, '#16325c');
      disc(x, X1, Y1, br - 2.5 * u, '#3f7fd6');
      disc(x, X1, Y1, br * 0.58, '#fff');
      big(x, b, X1, Y1 + 1 * u, br * 0.92, '#16325c');
    }
    x.fillStyle = '#ffffff26';
    x.beginPath();
    x.ellipse(X - R * 0.4, cy - R * 0.5, R * 0.42, R * 0.2, -0.7, 0, 7);
    x.fill();
    x.restore();
    disc(x, X, cy, 21 * u, '#2b061070');
    disc(x, X, cy, 17 * u, '#e9eef2');
    disc(x, X, cy, 8 * u, '#8b98a2');
    const ry = edge - 60 * u;
    disc(x, X, ry, 44 * u, '#ffffff80');
    disc(x, X, ry, 36 * u, '#5a0f2a');
    x.fillStyle = '#ffffff90';
    x.fillRect(X - 52 * u, cy + R + 4 * u, 104 * u, 9 * u);
    /* crank and the lady who turns it */
    const ca = turn[i] * 1.4,
      hx = X + d * (R + 30 * u),
      hy = cy + 112 * u,
      hand = [hx + Math.cos(ca) * 22 * u, hy + Math.sin(ca) * 22 * u];
    limb(
      x,
      [
        [X + d * (R - 4 * u), hy],
        [hx, hy],
      ],
      11 * u,
      '#c9d2d8',
    );
    limb(x, [[hx, hy], hand], 10 * u, '#dfe6ea');
    disc(x, hand[0], hand[1], 11 * u, '#e8344f');
    const ox = cx + d * 518 * u;
    lady(
      x,
      i,
      mood,
      ox,
      edge + 48 * k - 14 * u,
      k,
      -d,
      hot ? [ox - d * 58 * u, cy - 105 * u + wave(i + 2)] : hand,
      hot ? [ox + d * 56 * u, cy - 105 * u - wave(i + 2)] : null,
      !hot,
    );
  });
  x.fillStyle = '#ffd91a';
  x.fillRect(0, edge, W, 9 * u);
  x.fillStyle = '#b08c00';
  x.fillRect(0, edge + 9 * u, W, 4 * u);
  let g = x.createLinearGradient(0, edge, 0, H);
  g.addColorStop(0, '#c4122f');
  g.addColorStop(1, '#5a0416');
  x.fillStyle = g;
  x.fillRect(0, edge + 13 * u, W, H);
  ['หลักสิบ', 'หลักหน่วย'].forEach((n, i) =>
    big(x, n, cx + (i ? 1 : -1) * 208 * u, edge + 48 * u, 34 * u, '#fff'),
  );
  [0, 1].forEach((i) => {
    const f = (t - z.halt[i] + 0.22) / 0.22;
    if (f < 0) return;
    const X = cx + (i ? 1 : -1) * 208 * u,
      ry = edge - 60 * u,
      e = EASE.back(Math.max(0, Math.min(1, (t - z.halt[1] - 0.25) / 0.5))),
      Y = mix(mix(cy + R - 22 * u, ry, Math.min(1, f * f)), cy, e),
      q = mix(31, 138, e) * u;
    disc(x, X, Y, q + 4 * u, '#16325c');
    disc(x, X, Y, q, '#3f7fd6');
    disc(x, X - q * 0.3, Y - q * 0.42, q * 0.28, '#8fc0ff');
    disc(x, X, Y, q * 0.66, '#fff');
    big(x, z.lotto[i], X, Y + q * 0.04, q * 1.05, '#c4122f');
  });
};

/* fortune sticks: the cup is shaken harder and harder until one stick slides out, drops and comes up close */
const drawSiamsi = (x, W, H, t, z, now) => {
  const u = Math.min(W / 900, H / 730),
    cx = W / 2,
    s = Math.min(1, t / 0.4),
    pw = t < 2.7 ? s * (0.45 + 0.55 * Math.min(1, t / 2)) : Math.max(0, 1 - (t - 2.7) / 0.25),
    jx = Math.sin(t * 31) * 17 * u * pw,
    jy = Math.abs(Math.sin(t * 31)) * 24 * u * pw,
    X = cx - 62 * u + jx,
    Y = H * 0.845 - jy * 0.8,
    rot = 0.5 + Math.sin(t * 31 + 0.7) * 0.09 * pw;
  luckBack(x, W, H, cx, now, t > 3.7);
  const k = 2 * u,
    mood = t > 3.6 ? 'happy' : t > 2.5 ? 'shock' : t > 1.3 ? 'effort' : 'smile',
    gx = cx - 130 * u + jx * 0.2,
    gy = H + 40 * u - jy * 0.1,
    done = t > 3.7;
  for (const v of ['smile', 'effort', 'shock', 'happy']) girlPic(1, v);
  lady(x, 1, mood, gx, gy, k, 1, null, null, false, 1);

  const at = (a, b) => [
    X + (a * Math.cos(rot) - b * Math.sin(rot)) * u * 0.84,
    Y + (a * Math.sin(rot) + b * Math.cos(rot)) * u * 0.84,
  ];
  lady(
    x,
    1,
    mood,
    gx,
    gy,
    k,
    1,
    at(92, -8),
    done ? [gx - 190 * u, gy - 440 * u + Math.sin(now / 95) * 9 * u] : at(-92, -34),
    false,
    2,
  );
  const out = t < 1.5 ? 0 : t < 2.7 ? ((t - 1.5) / 1.2) ** 2 : 1,
    close = EASE.io(Math.max(0, Math.min(1, (t - 3.25) / 0.5)));
  x.save();
  x.translate(X, Y);
  x.rotate(rot);
  x.scale(0.84, 0.84);
  const stick = (a, top, c) => {
    x.fillStyle = '#2b061055';
    x.fillRect(a - 10 * u, top - 2 * u, 20 * u, -top);
    x.fillStyle = c;
    x.beginPath();
    x.roundRect(a - 8 * u, top, 16 * u, -top, [7 * u, 7 * u, 0, 0]);
    x.fill();
    x.fillStyle = '#c4122f';
    x.fillRect(a - 8 * u, top + 18 * u, 16 * u, 9 * u);
  };
  for (let i = 0; i < 13; i++)
    stick(
      (i - 6) * 11.5 * u,
      -(236 + 34 * Math.sin(i * 2.3) + 9 * Math.sin(t * 37 + i * 1.9) * pw) * u,
      ['#f3d58a', '#e8c272', '#f8e0a2'][i % 3],
    );
  if (out < 1) stick(24 * u, -(262 + 150 * out) * u, '#fff0bd');
  let g = x.createLinearGradient(-92 * u, 0, 92 * u, 0);
  g.addColorStop(0, '#8d0a25');
  g.addColorStop(0.35, '#ee4560');
  g.addColorStop(1, '#7d0820');
  const tube = (m, c) => {
    x.fillStyle = c;
    x.beginPath();
    x.moveTo((-90 - m) * u, -166 * u);
    x.lineTo((-90 - m) * u, 96 * u);
    x.ellipse(0, 96 * u, (90 + m) * u, (24 + m) * u, 0, Math.PI, 0, true);
    x.lineTo((90 + m) * u, -166 * u);
    x.ellipse(0, -166 * u, (90 + m) * u, (24 - m * 0.4) * u, 0, 0, Math.PI);
    x.fill();
  };
  tube(7, '#2b0610');
  tube(0, g);
  x.strokeStyle = '#ffd91a';
  x.lineWidth = 13 * u;
  for (const y of [-140, 66]) {
    x.beginPath();
    x.ellipse(0, y * u, 84 * u, 22 * u, 0, 0.08, Math.PI - 0.08);
    x.stroke();
  }
  disc(x, 0, -28 * u, 60 * u, '#ffd91a');
  disc(x, 0, -28 * u, 53 * u, '#8d0a25');
  big(x, 'ดวง', 0, -28 * u, 46 * u, '#ffd91a');
  x.restore();
  x.globalAlpha = 1;
  lady(
    x,
    1,
    mood,
    gx,
    gy,
    k,
    1,
    at(92, -8),
    done ? [gx - 190 * u, gy - 440 * u + Math.sin(now / 95) * 9 * u] : at(-92, -34),
    false,
    4,
  );
  if (t > 2.7) {
    const f = Math.min(1, (t - 2.7) / 0.55),
      a = at(24, -300),
      bx = cx + 300 * u,
      by = H * 0.86,
      fx = mix(a[0], bx, f),
      fy = mix(a[1], by, f * f) - Math.sin(Math.PI * f) * 90 * u,
      px = mix(fx, cx + 205 * u, close),
      py = mix(fy, H * 0.55, close),
      sc = mix(1, 2.15, close),
      ro = mix(rot + f * 4.2, 0, close);
    x.save();
    x.translate(px, py);
    x.rotate(ro);
    x.scale(sc, sc);
    x.fillStyle = '#2b0610';
    x.beginPath();
    x.roundRect(-mix(11, 43, close) * u, -124 * u, mix(22, 86, close) * u, 248 * u, 12 * u);
    x.fill();
    x.fillStyle = '#ffe9ae';
    x.beginPath();
    x.roundRect(-mix(8, 39, close) * u, -120 * u, mix(16, 78, close) * u, 240 * u, 10 * u);
    x.fill();
    x.fillStyle = '#c4122f';
    x.fillRect(-mix(8, 39, close) * u, -98 * u, mix(16, 78, close) * u, 12 * u);
    x.fillRect(-mix(8, 39, close) * u, 86 * u, mix(16, 78, close) * u, 12 * u);
    if (close > 0.35) {
      x.globalAlpha = (close - 0.35) / 0.65;
      big(x, 'ที่', 0, -56 * u, 30 * u, '#7d0820');
      big(x, z.num, 0, 12 * u, 62 * u, '#c4122f');
    }
    x.restore();
  }
};

/* hi-lo: a red die for the tens (0, 1, 2) and a white ten-sided one for the ones, shaken under a woven cover */
const drawHilo = (x, W, H, t, z, now) => {
  const u = Math.min(W / 900, H / 730),
    cx = W / 2,
    by = H * 0.8;
  luckBack(x, W, H, cx, now, t > 3.2);
  const sh = t < 1.9 ? Math.min(1, t / 0.3) : 0,
    lift = EASE.io(Math.max(0, Math.min(1, (t - 2.7) / 0.6))),
    y0 = sh ? Math.abs(Math.sin(t * 15)) * 52 * u * sh : t < 2.05 ? 0 : 0,
    jx = sh * Math.sin(t * 23) * 20 * u,
    X = cx + jx,
    Y = by - y0,
    k = 1.9 * u,
    mood = t < 2.1 ? 'effort' : t < 2.9 ? 'shock' : 'happy',
    gx = cx + jx * 0.4,
    gy = by + 92 * u - y0 * 0.12;
  for (const v of ['effort', 'shock', 'happy']) girlPic(0, v);
  lady(x, 0, mood, gx, gy, k, 1, null, null, false, 1);
  const hop = Math.sin(Math.PI * lift),
    ly = Y - 12 * u - hop * 120 * u + lift * 34 * u,
    lx = X + lift * 262 * u,
    tilt = hop * 0.3 + lift * 0.06; /* lifted over and set down beside the plate */
  const c = Math.cos(tilt),
    q = Math.sin(tilt),
    at = (a, b) => [lx + (a * c - b * q) * u * 0.63, ly + (a * q + b * c) * u * 0.63];
  const done = t > 3.3,
    w = Math.sin(now / 95) * 8 * u;
  lady(
    x,
    0,
    mood,
    gx,
    gy,
    k,
    1,
    done ? [cx + 196 * u, by - 372 * u + w] : lift > 0 ? at(0, -236) : at(188, -84),
    done ? [cx - 196 * u, by - 372 * u - w] : lift > 0.12 ? [cx - 168 * u, by - 14 * u] : at(-188, -84),
    false,
    2,
  );
  oval(x, u, cx / u, (H * 0.93) / u, 560, 150, '#0a6b3d');
  oval(x, u, cx / u, (H * 0.93) / u, 530, 136, '#12874f');
  oval(x, u, X / u, (Y + 22 * u) / u, 186, 41, '#2b061060');
  oval(x, u, X / u, Y / u, 180, 40, '#cfd6dc');
  oval(x, u, X / u, (Y - 6 * u) / u, 175, 36, '#ffffff');
  oval(x, u, X / u, (Y - 4 * u) / u, 136, 25, '#e4e9ee');
  const pop = t > 3.1 ? EASE.back(Math.min(1, (t - 3.1) / 0.4)) : 0.0,
    die = (dx, n, red) => {
      x.save();
      x.translate(X + dx * u, Y - (32 + 14 * pop) * u);
      x.rotate((red ? -0.1 : 0.1) * (1 - pop * 0.4));
      const k = u * (0.66 + pop * 0.3);
      x.scale(k, k);
      x.lineJoin = 'round';
      x.lineWidth = 5;
      x.strokeStyle = '#2b0610';
      if (red) {
        x.fillStyle = '#8d0a25';
        x.beginPath();
        x.roundRect(-52, -40, 104, 100, 20);
        x.fill();
        x.stroke();
        x.fillStyle = '#e8344f';
        x.beginPath();
        x.roundRect(-52, -52, 104, 96, 20);
        x.fill();
        x.stroke();
        big(x, n, 0, 0, 76, '#fff');
      } else {
        poly(
          x,
          [
            [0, -74],
            [62, -22],
            [50, 40],
            [0, 66],
            [-50, 40],
            [-62, -22],
          ],
          '#cfd8df',
          9,
        );
        poly(
          x,
          [
            [0, -74],
            [42, 16],
            [0, 40],
            [-42, 16],
          ],
          '#ffffff',
          4,
        );
        x.strokeStyle = '#8b98a2';
        x.lineWidth = 3;
        x.beginPath();
        x.moveTo(-62, -22);
        x.lineTo(-42, 16);
        x.moveTo(62, -22);
        x.lineTo(42, 16);
        x.moveTo(0, 40);
        x.lineTo(0, 66);
        x.stroke();
        big(x, n, 0, 0, 58, '#2b0610');
      }
      x.restore();
    };
  if (t > 2.6) {
    die(-58, z.lotto[0], true);
    die(58, z.lotto[1], false);
  }
  if (t > 3.3) {
    x.globalAlpha = Math.min(1, (t - 3.3) / 0.3);
    x.shadowColor = '#2b0610';
    x.shadowBlur = 8;
    big(x, 'หลักสิบ', cx - 68 * u, Y + 58 * u, 24 * u, '#fff');
    big(x, 'หลักหน่วย', cx + 72 * u, Y + 58 * u, 24 * u, '#fff');
    x.shadowBlur = 0;
    x.globalAlpha = 1;
  }
  x.save();
  x.translate(lx, ly);
  x.rotate(tilt);
  x.scale(0.63, 0.63);
  let g = x.createLinearGradient(-200 * u, 0, 200 * u, 0);
  g.addColorStop(0, '#8a5a2e');
  g.addColorStop(0.35, '#e0b068');
  g.addColorStop(1, '#7a4a1e');
  x.fillStyle = '#2b0610';
  x.beginPath();
  x.moveTo(-212 * u, 6 * u);
  x.bezierCurveTo(-214 * u, -300 * u, 214 * u, -300 * u, 212 * u, 6 * u);
  x.ellipse(0, 6 * u, 212 * u, 42 * u, 0, 0, Math.PI);
  x.fill();
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(-205 * u, 2 * u);
  x.bezierCurveTo(-207 * u, -290 * u, 207 * u, -290 * u, 205 * u, 2 * u);
  x.ellipse(0, 2 * u, 205 * u, 38 * u, 0, 0, Math.PI);
  x.fill();
  x.save();
  x.clip();
  x.strokeStyle = '#6b3f1a70';
  x.lineWidth = 5 * u;
  for (let i = -9; i < 10; i++) {
    x.beginPath();
    x.moveTo(i * 46 * u - 90 * u, -260 * u);
    x.lineTo(i * 46 * u + 90 * u, 60 * u);
    x.moveTo(i * 46 * u + 90 * u, -260 * u);
    x.lineTo(i * 46 * u - 90 * u, 60 * u);
    x.stroke();
  }
  x.restore();
  x.strokeStyle = '#c4122f';
  x.lineWidth = 15 * u;
  x.beginPath();
  x.ellipse(0, 0, 203 * u, 38 * u, 0, 0.04, Math.PI - 0.04);
  x.stroke();
  disc(x, 0, -226 * u, 21 * u, '#2b0610');
  disc(x, 0, -226 * u, 17 * u, '#c4122f');
  x.restore();
  lady(
    x,
    0,
    mood,
    gx,
    gy,
    k,
    1,
    done ? [cx + 196 * u, by - 372 * u + w] : lift > 0 ? at(0, -236) : at(188, -84),
    done ? [cx - 196 * u, by - 372 * u - w] : lift > 0.12 ? [cx - 168 * u, by - 14 * u] : at(-188, -84),
    false,
    4,
  );
};
export const LUCK = {
  lotto: {
    title: 'กงล้อ',
    hint: 'หมุนตัวเลขในแบบที่คุ้นเคย',
    ask: 'กงล้อจะออกเลขอะไร?',
    draw: drawLotto,
    play: playLotto,
  },
  siamsi: { title: 'เซียมซี', hint: 'เสี่ยงดวงแบบที่คุ้นเคย', ask: 'เสี่ยงเซียมซี', draw: drawSiamsi, play: playSiamsi },
  hilo: { title: 'ลูกเต๋า', hint: 'ใช้ลูกเต๋าแบบที่คุ้นเคย', ask: 'เปิดถ้วยเสี่ยงดวง', draw: drawHilo, play: playHilo },
};
/** numbers are those of all closed boxes: the drums hold only digits that can still come up. */
export function makeDraw(number, numbers) {
  const digits = [(n) => Math.floor(n / 10), (n) => n % 10];
  return {
    num: number,
    lotto: digits.map((f) => f(number)),
    balls: digits.map((f) => [...new Set(numbers.map(f))].sort()),
    halt: [2.23, 2.46].map((v) => PULLED + SPUN + v),
    t0: performance.now(),
  };
}
/* the drums spin on their own first; the bell is rung near the end, and its two short rings stop the two digits */
async function playLotto({ later, pause }) {
  await pause(PULLED * 1000);
  for (let v = 0; v < (SPUN + 2) * 1000; v += 74)
    later(v + rnd(0, 28), () => hit(v > SPUN * 1000 ? 0.28 : 0.5, rnd(900, 1900), 0.045));
  later(SPUN * 1000, () => {
    for (let k = 0; k < 22; k++) tone(k % 2 ? 1000 : 940, k * 0.085, 0.08, 0.12, 'square');
    [2.23, 2.46].forEach((t) => tone(1000, t, 0.15, 0.14, 'square'));
  });
  const drop = (force) => {
    hit(force, 170, 0.2);
    tone(620, 0, 0.09, 0.2, 'triangle', 400);
  };
  later((SPUN + 2.23) * 1000, () => drop(1.1));
  await pause((SPUN + 2.46) * 1000);
  drop(1.2);
  await pause(650);
}
async function playSiamsi({ later, pause }) {
  for (let t = 120; t < 2700; t += 52)
    later(t + rnd(0, 22), () => {
      const v = 0.35 + (0.75 * t) / 2700;
      hit(v, rnd(1900, 3400), 0.035);
      if (Math.random() < 0.4) tone(rnd(700, 1100), 0, 0.03, 0.09 * v, 'square');
    });
  later(3240, () => {
    hit(1.5, 1700, 0.05);
    hit(1, 2600, 0.04);
    tone(900, 0, 0.07, 0.2, 'triangle', 600);
  });
  later(3370, () => hit(0.8, 2100, 0.04));
  later(3450, whoosh);
  await pause(3900);
}
async function playHilo({ later, pause }) {
  for (let t = 100; t < 1900; t += 70)
    later(t + rnd(0, 25), () => {
      hit(rnd(0.6, 1.1), rnd(1300, 2600), 0.04);
      tone(rnd(380, 620), 0, 0.04, 0.12, 'triangle');
    });
  later(1950, () => {
    hit(1.7, 150, 0.25);
    hit(0.9, 1200, 0.06);
  });
  later(2050, () => roll(0.45));
  later(2700, whoosh);
  await pause(3150);
  roll(0);
}
