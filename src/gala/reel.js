/*
 * Picking a person: two hostesses pull the levers once, and whole pictures roll past until the last one stays.
 * The pick is made beforehand (makeReel gets it); the strip of pictures only leads up to it.
 */
import { hit } from '../audio/engine.js';
import { portraitOf } from '../draw/heads.js';
import { COAT, girlPic } from '../draw/hostess.js';
import { coverDraw, disc, joint, limb } from '../draw/primitives.js';
import { bandsman, note } from './band.js';
import { EASE, any, clamp01, mix } from '../lib/math.js';

const BEAT = 0.44;

export const PULLED = 0.62;

/* photos go by at an even speed, then slow down so that the last one settles at t=1 */
const rolled = (t) => {
  const a = 0.66,
    k = a + (1 - a) / 2;
  return t < a ? t / k : t < 1 ? 1 - (1 - t) ** 2 / (1 - a) / 2 / k : 1;
};
export const ROLL_SECONDS = 4.2;
/** The strip that rolls past: other people at random, and the picked one at the end. */
export function makeReel(pool, picked) {
  const strip = [];
  for (let k = 0; k < 26; k++) {
    let face = any(pool);
    while (pool.length > 2 && (face === strip.at(-1) || (k === 25 && face === picked))) face = any(pool);
    strip.push(face);
  }
  return { strip: [...strip, picked], roll: ROLL_SECONDS, t0: performance.now(), n: 0 };
}
function viewOf(x, W, H, now, z) {
  const u = Math.min(W / 900, H / 730);
  const sing = z.sing0 ? (now - z.sing0) / 1000 : -1;
  const on = sing >= 0;
  const live = on && !z.stopAt;
  const b = on ? (sing / BEAT) * Math.PI : 0;
  const stop = z.stopAt ? (now - z.stopAt) / 1000 : -1;
  const t = (now - z.t0) / 1000;
  const v = { x, W, H, now, z, u, t, sing, on, live, b, stop, cx: W / 2, edge: H * 0.815 };
  const down = leverAt(t);
  const jolt = t > PULLED && t < PULLED + 0.3 ? Math.sin((t - PULLED) * 60) * (PULLED + 0.3 - t) * 18 * u : 0;
  return {
    ...v,
    beat: live ? Math.abs(Math.sin(b)) : 0,
    hot: stop >= 0,
    wide: W / 2 > 635 * u,
    far: Math.min(625 * u, W / 2 - 72 * u),
    bw: 196 * u,
    down,
    jolt,
    phi: 0.25 + 1.95 * down,
    hold: t < 1.05,
  };
}
/** Levers: up, one hard pull down, then they spring back. */
function leverAt(t) {
  if (t < 0.3) return -0.05 * Math.sin((t / 0.3) * Math.PI);
  if (t < PULLED) return EASE.fall((t - 0.3) / (PULLED - 0.3));
  return t < 0.95 ? 1 : Math.max(0, 1 - EASE.back(Math.min(1, (t - 0.95) / 0.45)));
}
function drawHall({ x, W, H, now, u, cx, edge, live, wide, far }) {
  let g = x.createRadialGradient(cx, H * 0.45, 20, cx, H * 0.45, Math.max(W, H) * 0.7);
  g.addColorStop(0, '#e52a49');
  g.addColorStop(0.5, '#8d0a25');
  g.addColorStop(1, '#2b0610');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) {
    x.save();
    x.translate(cx, H * 0.45);
    x.rotate(i * 0.4488 + now / (live ? 1500 : 6000));
    x.fillStyle = live ? ['#ffd91a30', '#ff6fae2c', '#0fb5ae2c'][i % 3] : '#ffffff12';
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(-W * 0.09, -W);
    x.lineTo(W * 0.09, -W);
    x.fill();
    x.restore();
  }
  for (const d of [-1, 1]) {
    x.save();
    x.translate(cx, 0);
    x.scale(d, 1);
    const a = Math.max(395 * u, W * 0.44, wide ? far + 82 * u : 0);
    for (let i = 0; i < 6; i++) {
      const w = Math.max(0, W / 2 - a + 30) / 6,
        X = a + i * w;
      if (w < 1) break;
      const k = x.createLinearGradient(X, 0, X + w, 0);
      k.addColorStop(0, '#7d0820');
      k.addColorStop(0.5, '#c4122f');
      k.addColorStop(1, '#6d0419');
      x.fillStyle = k;
      x.fillRect(X, 0, w + 1, edge);
    }
    x.restore();
  }
}
/** The band stands on a step behind the hostesses and stops dead on the last note. */
function drawBand({ x, z, u, cx, edge, sing, on, live, wide, far }) {
  {
    const play = on ? clamp01(sing / 0.35) : 0,
      blow = on ? 1 : 0,
      ph = on ? ((live ? sing : (z.stopAt - z.sing0) / 1000) / BEAT) * Math.PI : 0,
      top = edge - 150 * u,
      R = wide ? far + 78 * u : 330 * u;
    x.fillStyle = '#4a0818';
    x.fillRect(cx - R, top, R * 2, edge - top);
    x.fillStyle = '#8a6a10';
    x.fillRect(cx - R, top, R * 2, 5 * u);
    if (wide) {
      bandsman(x, cx - far, top + 14 * u, u * 0.98, 1, 'drums', ph, play, blow);
      bandsman(x, cx + far, top + 14 * u, u * 0.98, -1, 'cello', ph / 2, play, blow);
    }
    bandsman(x, cx - 268 * u, top - 24 * u, u * 0.98, 1, 'trumpet', ph, play, blow);
    bandsman(x, cx + 268 * u, top - 24 * u, u * 0.98, -1, 'sax', ph + 0.5, play, blow);
  }
}
function drawMachine({ x, now, z, u, t, cx, edge, live, stop, hot, bw, jolt, phi }) {
  let g;
  const q = 312 * u,
    mt = edge - 452 * u,
    wy = edge - 222 * u;
  x.save();
  x.translate(0, jolt);
  for (const d of [-1, 1]) {
    const px = cx + d * (bw + 8 * u),
      py = edge - 130 * u,
      ex = px + d * Math.sin(phi) * 92 * u,
      ey = py - Math.cos(phi) * 92 * u;
    x.fillStyle = '#8b98a2';
    x.fillRect(Math.min(px, cx + d * (bw - 6 * u)), py - 19 * u, 20 * u, 38 * u);
    limb(
      x,
      [
        [px, py],
        [ex, ey],
      ],
      12 * u,
      '#dfe6ea',
    );
    disc(x, px, py, 15 * u, '#5b6066');
    disc(x, ex, ey, 20 * u, '#7d0820');
    disc(x, ex, ey, 17 * u, '#e8344f');
    disc(x, ex - 5 * u, ey - 6 * u, 5 * u, '#ffb3c0');
  }
  x.fillStyle = '#2b0610';
  x.beginPath();
  x.roundRect(cx - bw - 7 * u, mt - 7 * u, bw * 2 + 14 * u, edge - mt + 40 * u, [60 * u, 60 * u, 0, 0]);
  x.fill();
  g = x.createLinearGradient(0, mt, 0, edge);
  g.addColorStop(0, '#ff6fae');
  g.addColorStop(1, '#a8185f');
  x.fillStyle = g;
  x.beginPath();
  x.roundRect(cx - bw, mt, bw * 2, edge - mt + 40 * u, [54 * u, 54 * u, 0, 0]);
  x.fill();
  const blink = Math.floor(now / (live ? BEAT * 500 : hot ? 110 : t < PULLED ? 320 : 90));
  for (let i = 0; i < 13; i++) {
    const c = i / 6 - 1,
      X = cx + c * (bw - 34 * u),
      Y = mt + 50 * u - Math.sqrt(1 - c * c) * 24 * u;
    disc(x, X, Y, 8 * u, (i + blink) % 2 ? '#fff6c0' : '#e59a00');
  }
  for (const d of [-1, 1])
    for (let i = 0; i < 6; i++)
      disc(x, cx + d * (bw - 17 * u), mt + (96 + i * 54) * u, 7 * u, (i + blink) % 2 ? '#fff6c0' : '#e59a00');
  x.fillStyle = hot ? '#ffd91a' : '#fff';
  x.beginPath();
  x.roundRect(cx - q / 2 - 11 * u, wy - q / 2 - 11 * u, q + 22 * u, q + 22 * u, 20 * u);
  x.fill();
  x.fillStyle = '#fff';
  x.fillRect(cx - q / 2, wy - q / 2, q, q);
  /* whole photos rolling down behind the glass */
  x.save();
  x.beginPath();
  x.roundRect(cx - q / 2, wy - q / 2, q, q, 12 * u);
  x.clip();
  const p = Math.max(0, Math.min(1, (t - PULLED) / z.roll)),
    last = z.strip.length - 1,
    at =
      p >= 1
        ? last + (stop < 0.35 ? Math.sin((Math.max(0, stop) / 0.35) * Math.PI) * 0.05 : 0)
        : last * rolled(p);
  if (p > 0) {
    const n = Math.round(at);
    if (n !== z.n && p < 1) {
      z.n = n;
      const slow = Math.max(0, p - 0.62) / 0.38;
      hit(0.45 + slow * 0.5, 1500, 0.045);
    }
  }
  for (let k = Math.floor(at); k <= Math.floor(at) + 1; k++) {
    const f = z.strip[k];
    if (!f) continue;
    const Y = wy - q / 2 - (k - at) * q,
      im = portraitOf(f);
    x.fillStyle = ['#0fb5ae', '#2f6fc4', '#ff8a1c', '#7cc653'][k % 4];
    x.fillRect(cx - q / 2, Y, q, q + 1);
    if (im) coverDraw(x, im, cx - q / 2, Y, q, q);
    else {
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = `700 ${q * 0.17}px Mitr,sans-serif`;
      x.fillText(f.name || '?', cx, Y + q / 2, q * 0.9);
    }
    x.fillStyle = '#2b0610';
    x.fillRect(cx - q / 2, Y - 2 * u, q, 4 * u);
  }
  if (!hot) {
    g = x.createLinearGradient(0, wy - q / 2, 0, wy + q / 2);
    g.addColorStop(0, '#2b0610a0');
    g.addColorStop(0.22, '#2b061000');
    g.addColorStop(0.78, '#2b061000');
    g.addColorStop(1, '#2b0610a0');
    x.fillStyle = g;
    x.fillRect(cx - q / 2, wy - q / 2, q, q);
  }
  if (hot && stop < 0.5) {
    x.fillStyle = `rgba(255,255,255,${(0.8 * (1 - stop * 2)).toFixed(2)})`;
    x.fillRect(cx - q / 2, wy - q / 2, q, q);
  }
  x.restore();
  x.restore();
}
function drawHostesses({
  x,
  W,
  now,
  z,
  u,
  sing,
  on,
  live,
  b,
  beat,
  cx,
  edge,
  hot,
  bw,
  down,
  jolt,
  phi,
  hold,
}) {
  let g;
  const size = Math.max(1.08, Math.min(1.7, (W / 2 / u - 300) / 168)),
    gu = size * u,
    big = size / 1.08,
    rise = z.micAt ? EASE.back(Math.min(1, (now - z.micAt) / 650)) : 0,
    mh = 152 * big * u * rise;
  [-1, 1].forEach((d, i) => {
    const w = Math.sin(b / 2),
      gx = cx + d * mix(204 + 131 * size, 290 + 76 * size, Math.min(1, rise)) * u,
      gy = edge + 40 * gu - beat * 9 * u + (hold ? Math.max(0, down) * 20 * u : 0),
      rot = hold ? -0.05 + down * 0.17 : live ? w * 0.07 : !hot ? Math.sin(now / 260 + i) * 0.025 : 0,
      m = -d;
    const mood = hold ? 'effort' : on ? (live ? 'smile' : 'happy') : 'smile',
      im = girlPic(i, mood);
    for (const k of ['happy', 'shock', 'smile', 'effort']) girlPic(i, k);
    x.save();
    x.translate(gx, gy);
    x.scale(m * gu, gu);
    x.rotate(rot);
    if (im.complete && im.naturalWidth) x.drawImage(im, -88, -340, 200, 370);
    x.restore();
    const n = (X, Y) => {
        const a = X - 88,
          v = Y - 300,
          c = Math.cos(rot),
          e = Math.sin(rot);
        return [gx + m * (a * c - v * e) * gu, gy + (a * e + v * c) * gu];
      },
      sh = n(121, 155),
      so = n(54, 156),
      px = cx + d * (bw + 8 * u),
      py = edge - 130 * u + jolt,
      ex = px + d * Math.sin(phi) * 92 * u,
      ey = py - Math.cos(phi) * 92 * u,
      mx = cx + d * 290 * u;
    const cheer = hot,
      h1 = hold
        ? [ex, ey]
        : cheer
          ? n(153, 46 + Math.sin(now / 80) * 9)
          : rise > 0.3
            ? [mx + d * 3 * u, edge - mh * 0.5]
            : n(134, 214),
      h2 = hold
        ? [ex + d * 13 * u, ey + 15 * u]
        : cheer
          ? n(22, 46 + Math.cos(now / 80) * 9)
          : on
            ? n(-14 - w * 10, 146 - w * 44)
            : n(58, 232);
    const arm = (a, h, c, o) => {
      const k0 = Math.hypot(h[0] - a[0], h[1] - a[1]) || 1,
        L = cheer && !hold ? 62 * gu : Math.min(61 * gu, Math.max(27 * gu, k0 * 0.545)),
        k = Math.min(1, (L * 1.99) / k0),
        e = [a[0] + (h[0] - a[0]) * k, a[1] + (h[1] - a[1]) * k],
        j = joint(a, e, L, L, o);
      limb(x, [a, j, e], 21 * gu, c);
      disc(x, e[0], e[1], 11.8 * gu, '#2b061055');
      disc(x, e[0], e[1], 10.6 * gu, '#f5c79c');
    };
    arm(so, h2, COAT[i][1], hold || cheer || on ? d : -d); /* elbows point away from the body */
    if (mh > 2) {
      x.save();
      x.beginPath();
      x.rect(0, 0, W, edge);
      x.clip();
      const my = edge - mh;
      limb(
        x,
        [
          [mx, edge + 20 * u],
          [mx, my + 12 * big * u],
        ],
        8 * big * u,
        '#c9d2d8',
      );
      disc(x, mx, edge - mh * 0.4, 7 * big * u, '#ffd91a');
      x.translate(mx, my);
      x.rotate(d * 0.32);
      x.scale(big, big);
      x.fillStyle = '#2b0610';
      x.beginPath();
      x.roundRect(-19 * u, -32 * u, 38 * u, 58 * u, 18 * u);
      x.fill();
      g = x.createLinearGradient(-16 * u, 0, 16 * u, 0);
      g.addColorStop(0, '#8b98a2');
      g.addColorStop(0.4, '#fff');
      g.addColorStop(1, '#77848e');
      x.fillStyle = g;
      x.beginPath();
      x.roundRect(-15.5 * u, -28 * u, 31 * u, 50 * u, 15.5 * u);
      x.fill();
      x.strokeStyle = '#46525b';
      x.lineWidth = 2.4 * u;
      for (let k = 0; k < 5; k++) {
        x.beginPath();
        x.moveTo(-13 * u, (-19 + k * 7.5) * u);
        x.lineTo(13 * u, (-19 + k * 7.5) * u);
        x.stroke();
      }
      x.fillStyle = '#ffd91a';
      x.fillRect(-16.5 * u, 16 * u, 33 * u, 6 * u);
      x.restore();
    }
    arm(sh, h1, COAT[i][0], hold || cheer || rise > 0.3 ? -d : d);
    if (live && sing > 1)
      for (let k = 0; k < 5; k++) {
        const v = (sing * 0.45 + k / 5 + i * 0.1) % 1;
        x.globalAlpha = Math.min(1, v * 6, (1 - v) * 2.5);
        note(
          x,
          mx + d * (v * 95 + Math.sin(v * 9 + k) * 15) * u,
          edge - (58 + v * 300) * u - mh,
          (19 + (k % 3) * 6) * u,
          ['#ffd91a', '#fff', '#8fe8e2', '#ffb8d6'][(k + i) % 4],
          k % 3 === 0,
        );
        x.globalAlpha = 1;
      }
  });
}
/* z is what makeReel gave; sing0, micAt and stopAt are set on it as the show goes on */
export function drawReel(x, W, H, now, z) {
  const v = viewOf(x, W, H, now, z);
  drawHall(v);
  drawBand(v);
  drawMachine(v);
  drawHostesses(v);
  drawFloor(x, W, H, v.edge, v.u);
}
export function drawFloor(x, W, H, edge, u) {
  let g;
  x.fillStyle = '#ffd91a';
  x.fillRect(0, edge, W, 9 * u);
  x.fillStyle = '#b08c00';
  x.fillRect(0, edge + 9 * u, W, 4 * u);
  g = x.createLinearGradient(0, edge, 0, H);
  g.addColorStop(0, '#c4122f');
  g.addColorStop(1, '#5a0416');
  x.fillStyle = g;
  x.fillRect(0, edge + 13 * u, W, H);
}
