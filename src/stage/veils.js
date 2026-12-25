/* Coverings that open by themselves. They are drawn in 320 x 384 units; t runs 0..1 and must leave nothing at 1. */
import { hit, tone, whoosh } from '../audio/engine.js';
import { newCanvas } from '../draw/hats.js';
import { coverDraw, disc } from '../draw/primitives.js';
import { font } from '../draw/text.js';
import { any, rnd, sm } from '../lib/math.js';
import { fogCanvas } from './fog.js';

/* coverings: the box on stage opens by itself, with no pull first, so there is only ever one layer to remove.
   Drawn in 320 x 384 units at VQ times that resolution; t runs 0..1, starts as the box and must leave nothing at 1 */
const VW = 320;

const VH = 384;

const VQ = 2;

export const VEILS = {
  doors: {
    ms: 2000,
    draw(x, t, z) {
      const q = sm(t, 0.02, 0.2),
        e = sm(t, 0.22, 0.98),
        w = VW / 2;
      for (const d of [0, 1]) {
        x.save();
        x.translate(d ? VW : 0, 0);
        x.scale(1 - e || 0.001, 1);
        x.drawImage(z.paper, d * w * VQ, 0, w * VQ, VH * VQ, d ? -w : 0, 0, w, VH);
        x.fillStyle = `rgba(43,6,16,${(0.5 * e).toFixed(2)})`;
        x.fillRect(d ? -w : 0, 0, w, VH);
        x.restore();
      }
      if (q > 0 && e < 1) {
        x.fillStyle = `rgba(255,243,176,${(q * (1 - e)).toFixed(2)})`;
        const g = 3 + e * 10;
        x.fillRect(w * (1 - e) - g, 0, g, VH);
        x.fillRect(VW - w * (1 - e), 0, g, VH);
      }
      if (t > 0.2 && !z.n) {
        z.n = 1;
        hit(0.7, 500, 0.35);
        tone(200, 0, 0.9, 0.08, 'sawtooth', 330);
      }
    },
  },
  rip: {
    ms: 1700,
    draw(x, t, z) {
      const a = sm(t, 0.05, 0.45),
        b = sm(t, 0.45, 1);
      for (const d of [-1, 1]) {
        x.save();
        x.translate(d * b * VW * 0.8, b * b * 90);
        x.translate(VW / 2, VH);
        x.rotate(d * (a * 0.05 + b * 0.5));
        x.translate(-VW / 2, -VH);
        const p = [];
        for (let i = 0; i <= 12; i++) {
          const Y = (VH * i) / 12,
            open = Math.max(0, a * 1.25 - i / 12) * 30;
          p.push([VW / 2 + (i % 2 ? 9 : -9) + d * open, Y]);
        }
        x.beginPath();
        x.moveTo(d < 0 ? -2 : VW + 2, -2);
        p.forEach((q) => x.lineTo(...q));
        x.lineTo(d < 0 ? -2 : VW + 2, VH + 2);
        x.closePath();
        x.save();
        x.clip();
        x.drawImage(z.paper, 0, 0, VW, VH);
        x.restore();
        if (a > 0) {
          x.strokeStyle = '#fff';
          x.lineWidth = 5;
          x.beginPath();
          p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q)));
          x.stroke();
        }
        x.restore();
      }
      const n = Math.floor(t * 22);
      if (n !== z.n && t < 0.5) {
        z.n = n;
        hit(0.6, 2600 + rnd(-600, 900), 0.07);
      }
      if (b > 0 && !z.w) {
        z.w = 1;
        whoosh();
      }
    },
  },
};

/* smoke pours over the picture; a fan on one side (-1 left, 1 right) then blows it off the other */
export const makeSmoke = (side) => ({
  side,
  c: fogCanvas(VW * VQ, VH * VQ),
  t0: 1e15,
  ms: 1700,
  o: Array.from({ length: 44 }, (_, i) => [
    rnd(-10, VW + 10),
    ((i + 0.5) / 44) * (VH + 40) - 10,
    rnd(58, 96),
    any(['#8f949f', '#aeb3bd', '#c9cdd5', '#e3e6eb']),
    rnd(0, 6.3),
  ]),
  draw(x, t, z) {
    const s = performance.now() / 700;
    t = Math.max(0, t);
    const away = -z.side,
      g = x.createLinearGradient(z.side < 0 ? 0 : VW, 0, z.side < 0 ? VW : 0, 0),
      e = sm(t, 0.05, 0.75) * 1.4;
    for (const k of [0, 0.25, 0.5, 0.75, 1])
      g.addColorStop(k, `rgba(167,172,182,${Math.max(0, Math.min(1, 1 - (e - k * 0.4) * 2.2)).toFixed(3)})`);
    x.fillStyle = g;
    x.fillRect(0, 0, VW, VH);
    for (const [X, Y, R, c, o] of z.o) {
      const q = z.side < 0 ? X / VW : 1 - X / VW,
        d = 0.34 * q,
        k = sm(t, d, d + 0.62),
        a = 1 - sm(t, d + 0.2, d + 0.64);
      if (a <= 0) continue;
      x.globalAlpha = a * 0.92;
      x.fillStyle = c;
      x.beginPath();
      x.ellipse(
        X + Math.sin(s + o) * 13 * (1 - k) + away * k * (230 + 60 * Math.sin(o)),
        Y + Math.cos(s * 0.8 + o) * 9 - k * 30 * Math.cos(o),
        R * (1 + k * 0.7),
        R * (1 - k * 0.35),
        0,
        0,
        7,
      );
      x.fill();
    }
  },
});
/** The front of the box as a canvas, so that it can be torn or folded: picture is an image address, label its number. */
async function boxPaper(picture, label) {
  const c = newCanvas(VW * VQ, VH * VQ);
  const x = c.getContext('2d');
  x.scale(VQ, VQ);
  x.fillStyle = '#fff';
  x.fillRect(0, 0, VW, VH);
  x.save();
  x.beginPath();
  x.roundRect(10, 10, VW - 20, VH - 20, 10);
  x.clip();
  x.fillStyle = '#0a8f8b';
  x.fillRect(0, 0, VW, VH);
  if (picture) {
    const im = new Image();
    im.src = picture;
    await im.decode().then(
      () => coverDraw(x, im, 10, 10, VW - 20, VH - 20),
      () => {}, // the plain colour stays
    );
  }
  x.restore();
  disc(x, 70, 70, 54, '#fff');
  disc(x, 70, 70, 51, '#ffd91a');
  x.fillStyle = '#2b0610';
  x.font = font(64);
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(label, 70, 73);
  return c;
}
export const makeVeil = async (name, picture, label) => ({
  ...VEILS[name],
  c: fogCanvas(VW * VQ, VH * VQ),
  paper: await boxPaper(picture, label),
  n: name === 'doors' ? 0 : -1,
  t0: 1e15,
});
export function drawVeil(veil, now) {
  const t = Math.min(1, (now - veil.t0) / veil.ms);
  const x = veil.c.getContext('2d');
  x.setTransform(VQ, 0, 0, VQ, 0, 0);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
  x.clearRect(0, 0, VW, VH);
  if (t < 1) veil.draw(x, t, veil);
}
