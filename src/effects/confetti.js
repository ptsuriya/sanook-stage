/* Confetti over every page: one burst, or a shower that keeps falling until rain(false). */
import { clap, hit } from '../audio/engine.js';
import { any } from '../lib/math.js';
import { nextFrame } from '../lib/time.js';

let canvas = null;
export const attachConfetti = (element) => {
  canvas = element;
};
export const clearConfetti = () => {
  bits = [];
};
let bits = [];

let fxOn = false;

let raining = false;

let nextPop = 0;

const PAPER = ['#ffd91a', '#fff', '#2f9a4f', '#e8344f', '#fff', '#7cc653', '#8fd3ff', '#ffd91a'];

const burst = (x, y, n, pow = 1) => {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28,
      v = (4 + Math.random() * 13) * pow;
    bits.push({
      x,
      y,
      vx: Math.cos(a) * v * 1.3,
      vy: Math.sin(a) * v - 6 * pow,
      s: 6 + Math.random() * 9,
      r: a,
      k: any(PAPER),
      t: 'paper',
    });
  }
};

const flake = (c, y = -30) => {
  const t = any(['paper', 'paper', 'paper', 'ribbon', 'star', 'round']);
  bits.push({
    x: Math.random() * c.width,
    y,
    fall: 1.6 + Math.random() * 2.6,
    sway: 0.6 + Math.random() * 1.5,
    o: Math.random() * 6.3,
    s:
      t === 'ribbon' ? 12 + Math.random() * 8 : t === 'star' ? 9 + Math.random() * 9 : 9 + Math.random() * 10,
    r: Math.random() * 6.3,
    k: any(PAPER),
    t,
  });
};

const drawBit = (x, b) => {
  x.save();
  x.translate(b.x, b.y);
  x.fillStyle = x.strokeStyle = b.k;
  if (b.t === 'ribbon') {
    x.rotate(Math.sin(b.r) * 0.5);
    x.lineWidth = b.s * 0.32;
    x.lineCap = 'round';
    x.beginPath();
    for (let i = 0; i <= 12; i++) {
      const y = (i - 6) * b.s * 0.42,
        q = Math.sin(i * 1.05 + b.r * 2) * b.s * 0.5;
      i ? x.lineTo(q, y) : x.moveTo(q, y);
    }
    x.stroke();
  } else {
    x.rotate(b.r);
    const flip = Math.abs(Math.cos(b.r * 1.7));
    if (b.t === 'star') {
      x.scale(0.35 + 0.65 * flip, 1);
      x.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i * 0.6283 - 1.571,
          q = i % 2 ? b.s * 0.45 : b.s;
        x.lineTo(Math.cos(a) * q, Math.sin(a) * q);
      }
      x.fill();
    } else if (b.t === 'round') {
      x.beginPath();
      x.ellipse(0, 0, b.s * 0.5, b.s * 0.5 * flip + 0.8, 0, 0, 7);
      x.fill();
    } else x.fillRect(-b.s / 2, -b.s / 4, b.s, (b.s / 2) * flip + 1);
  }
  x.restore();
};
const runFx = () => {
  if (fxOn || !canvas) return;
  fxOn = true;
  let last = 0,
    owe = 0;
  const c = canvas,
    x = c.getContext('2d');
  const step = (now) => {
    const d = Math.min(2.5, (now - (last || now - 16)) / 16);
    last = now;
    if (c.width !== innerWidth || c.height !== innerHeight) {
      c.width = innerWidth;
      c.height = innerHeight;
    }
    x.clearRect(0, 0, c.width, c.height);
    bits = bits.filter((b) => b.y < c.height + 40);
    if (raining) {
      owe += d * Math.min(1, c.width / 1300);
      while (owe > 1) {
        owe--;
        if (bits.length < 320) flake(c);
      }
      if (now > nextPop) {
        nextPop = now + 1100 + Math.random() * 1100;
        burst(c.width * (0.12 + Math.random() * 0.76), c.height * (0.12 + Math.random() * 0.3), 45, 0.62);
        hit(0.25, 1300, 0.25);
      }
    }
    for (const b of bits) {
      if (b.fall) {
        b.o += 0.045 * d;
        b.x += Math.sin(b.o) * b.sway * d;
        b.y += b.fall * d;
        b.r += 0.06 * d;
      } else {
        b.vy += 0.28 * d;
        b.vx *= 0.985;
        b.x += b.vx * d;
        b.y += b.vy * d;
        b.r += 0.15 * d;
      }
      drawBit(x, b);
    }
    if (bits.length || raining) nextFrame(step);
    else {
      fxOn = false;
      x.clearRect(0, 0, c.width, c.height);
    }
  };
  nextFrame(step);
};

export const confetti = () => {
  burst(innerWidth / 2, innerHeight * 0.45, 150);
  runFx();
};

export const rain = (on) => {
  raining = on;
  clap(on);
  if (!on) {
    bits = [];
    return;
  }
  nextPop = performance.now() + 700;
  const c = { width: innerWidth };
  for (let i = 0; i < 70; i++) flake(c, -Math.random() * innerHeight * 0.9);
  runFx();
};
