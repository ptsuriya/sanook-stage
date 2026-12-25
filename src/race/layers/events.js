/* Things that happen during a race besides running. */
import { hit, sample, tone } from '../../audio/engine.js';
import { banana, volcano } from '../../draw/effects.js';
import { santa } from '../../draw/people/santa.js';
import { disc } from '../../draw/primitives.js';
import { any, chance, mix, rnd } from '../../lib/math.js';
import { CROWD, ODDS } from '../plan.js';

/** Whoever burns or has grown swerves at the people around them; someone is knocked away only when two bodies meet. */
export function scatter(v) {
  const { R, W, run, star, od, prog, now, dt, live, touch } = v;
  const safe = (o) =>
    !o.hot && now - o.hitAt > 2600 && !(o.fly && (R.tale === 'blast' || prog(o) > o.fly[0] - 0.05));
  if (live)
    for (const b of run) {
      const big = star === b && od.k === 'giant',
        ram = b.ram && prog(b.ram) > b.ram.fly[0] - 0.14 && prog(b.ram) < b.ram.fly[0] + 0.01;
      if (!b.hot && !big && !ram) {
        if (b.home != null && Math.abs(b.home - b.lane) > 0.004)
          b.lane += Math.max(-dt * 0.5, Math.min(dt * 0.5, b.home - b.lane));
        continue;
      }
      let to = ram ? b.ram : null,
        near = 1.3 * (b.s || 1);
      if (!to && b.x != null)
        for (const o of run)
          if (o !== b && safe(o) && o.x != null && o.x > 0 && o.x < W) {
            const q = Math.abs(o.x - b.x - b.s * 0.15) + Math.abs(o.y - b.y) * 0.6;
            if (q < near) {
              near = q;
              to = o;
            }
          }
      if (to) b.lane += Math.max(-dt * (ram ? 1.6 : 1.1), Math.min(dt * (ram ? 1.6 : 1.1), to.lane - b.lane));
    }
  if (live)
    for (const b of run) {
      b.hot = !!b.burn && prog(b) >= b.burn[0] && prog(b) <= b.burn[1];
      if (!b.hot) continue;
      if (!b.lit) {
        b.lit = true;
        R.pass = { r: b, at: now, say: 'ไฟลุก!', hot: true };
        hit(1, 500, 0.5);
        tone(180, 0, 0.5, 0.12, 'sawtooth', 700);
      }
      for (const o of run)
        if (o !== b && safe(o) && touch(b, o, 0.3, 0.13) && now - (R.bump || 0) > 70) {
          o.hitAt = now;
          R.bump = now;
          hit(0.9, 210, 0.16);
          tone(rnd(500, 800), 0, 0.25, 0.07, 'sine', 1300);
        }
    }
}
function announce(v) {
  const { R, now, od, oon, lead } = v;
  if (oon && !od.on) {
    od.on = true;
    R.pass = { r: CROWD.includes(od.k) ? lead : od.who, at: now, say: ODDS[od.k][1], hot: od.k === 'bolt' };
    if (od.k === 'ufo')
      for (let i = 0; i < 7; i++) tone(i % 2 ? 620 : 880, i * 0.22, 0.24, 0.09, 'sine', i % 2 ? 880 : 620);
    if (od.k === 'dog' && !sample('bark', 0.8))
      [0, 0.2, 0.75, 0.95, 1.6, 1.8].forEach((t) => tone(330, t, 0.1, 0.17, 'sawtooth', 170));
    if (od.k === 'giant') tone(130, 0, 0.8, 0.18, 'sawtooth', 520);
    if (od.k === 'sleep') [0, 0.9, 1.8].forEach((t) => tone(120, t, 0.6, 0.12, 'sawtooth', 75));
    if (od.k === 'wrong') [0, 0.18].forEach((t) => tone(300, t, 0.16, 0.13, 'square'));
    if (od.k === 'hens' && !sample('hens', 0.6))
      for (let i = 0; i < 10; i++) tone(rnd(700, 1000), i * 0.3, 0.09, 0.09, 'square', rnd(1100, 1500));
    if (od.k === 'meteor') tone(1900, 0, 1, 0.13, 'sine', 190);
    if (od.k === 'volcano') {
      tone(42, 0, 1.2, 0.26, 'sawtooth', 70);
      hit(0.7, 110, 0.4);
    }
    if (od.k === 'twister') {
      hit(0.8, 300, 2.6);
      tone(90, 0, 3, 0.14, 'sawtooth', 220);
    }
  }
}
/** Starts the odd happening when its time has come, with the sounds that follow. */
export function runOddity(v) {
  const { x, W, H, top, now, od, oe, oon, canvas } = v;
  announce(v);
  if (oon && od.k === 'bolt' && oe > 0.4 && !od.hit) {
    od.hit = now;
    if (sample('thunder', 0.6)) hit(0.7, 900, 0.3);
    else {
      hit(1.7, 900, 0.5);
      hit(1.2, 120, 0.6);
    }
  }
  if (oon && od.k === 'volcano') volcano(x, oe, now, W, H, top);
  if (oon && (od.k === 'meteor' || od.k === 'volcano') && oe > 0.22 && !od.hit) {
    od.hit = now;
    if (!sample('thunder', 0.7)) hit(1.6, 90, 0.4);
    hit(0.9, 160, 0.4);
    tone(70, 0, 1.4, 0.2, 'sawtooth', 38);
  }
  {
    const j = od?.hit && (od.k === 'meteor' || od.k === 'volcano') ? 1 - (now - od.hit) / 750 : 0;
    canvas.style.transform =
      j > 0 ? `translate(${Math.sin(now / 13) * 9 * j}px,${Math.cos(now / 11) * 7 * j}px)` : '';
  }
}
export function drawPeels(v) {
  const { x, H, top, sx, size, now, live, od, oe } = v;
  if (od?.peels && live && oe > -0.25)
    for (const b of od.peels) {
      const X = sx(b.p) - 30 * 0.5,
        y = top + (H - top) * (0.24 + 0.7 * Math.pow(b.lane, 1.1)),
        k = b.hit ? (now - b.hit) / 700 : 0;
      if (k < 1) banana(x, X + k * 90, y - Math.sin(k * 3.14) * 90, size * 0.15, k * 9);
    }
}
/** Models shove the one in front of them. */
export function shoveModels(v) {
  const { R, W, run, star, now, later } = v;
  if (R.t <= 1.6 || R.win.T - R.t <= 1.6 || now <= (R.shoveNext || 0)) return;
  const ok = (o) =>
    o.x > W * 0.06 &&
    o.x < W * 0.94 &&
    !o.hot &&
    o !== star &&
    now - (o.tripAt || 0) > 2600 &&
    now - (o.shoveAt || 0) > 1500 &&
    now - o.hitAt > 1500;
  const ready = run.filter(ok);
  const near = (p, q) => q.x - p.x > p.s * 0.12 && q.x - p.x < p.s * 0.42 && Math.abs(q.y - p.y) < p.s * 0.14;
  const pairs = ready.flatMap((p) => ready.filter((q) => q !== p && near(p, q)).map((q) => [p, q]));
  if (!pairs.length) return;
  const [p, q] = any(pairs);
  p.shoveAt = now;
  q.shovedAt = now - 1;
  q.tripAt = now + 170;
  R.shoveNext = now + rnd(1500, 2700);
  if (!R.pass?.hot || now - R.pass.at > 1000)
    R.pass = { r: q, at: now, say: any(['ผลัก!', 'หลบไป!', 'มงฉัน!']) };
  later(170, () => {
    hit(0.9, 230, 0.2);
    tone(1250, 0, 0.3, 0.1, 'sine', 520);
  });
}
/** Santa drives the herd in the reindeer race. */
export function drawSleigh(v) {
  const { x, R, W, H, top, size, run, n, scroll, now, dt, on, sport } = v;
  if (sport === 'reindeer') {
    for (let i = 0; i < 70; i++) {
      const v = 0.5 + chance(i + 40),
        X =
          (((chance(i) * W * 1.2 - scroll * (0.3 + 0.5 * v) + Math.sin(now / 900 + i) * 14) % (W * 1.1)) +
            W * 1.1) %
          (W * 1.1),
        Y = (chance(i + 90) * H + now * 0.05 * v) % H;
      disc(x, X, Y, 1.5 + 2.5 * chance(i + 7), '#ffffffd0');
    }
    const seen = run.filter((r) => r.x > W * 0.2 && r.x < W && r.s).sort((a, b) => a.x - b.x),
      many = n > 12,
      z = size * (many ? 1.2 : 1.02),
      to = Math.max(W * 0.12, Math.min(W * 0.5, (seen[0]?.x ?? W * 0.3) - z * 0.95));
    R.sleigh = R.sleigh == null ? to : mix(R.sleigh, to, 1 - Math.exp(-dt * 2.5));
    const Y = top + (H - top) * (many ? 0.23 : 0.5);
    R.sph = (R.sph || 0) + dt * (on ? 11 : 2);
    santa(
      x,
      R.sleigh,
      Y,
      z,
      R.sph,
      on ? 1 : 0.2,
      seen
        .filter((r) => r.x > R.sleigh + z * 0.5)
        .slice(0, 4)
        .map((r) => [r.x + r.s * 0.05, r.y - r.s * 0.4]),
    );
  }
}
