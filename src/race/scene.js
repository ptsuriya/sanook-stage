/*
 * One race on the canvas. The order of finish is planned before the start (plan.js); this file moves the clock,
 * draws each frame from its layers, and tells React when something changes.
 */
import { clap, hit, roll, tada, tone } from '../audio/engine.js';
import { FX, beatSport, callSport, playBed } from '../audio/sports.js';
import { headOf } from '../draw/heads.js';
import { oddity } from '../draw/oddity.js';
import { cameraman } from '../draw/people/cameraman.js';
import { confetti, rain } from '../effects/confetti.js';
import { animateCanvas } from '../lib/canvas.js';
import { mix, rnd } from '../lib/math.js';
import { shuffle } from '../lib/random.js';
import { createTimeline } from '../lib/timeline.js';
import { drawPeels, drawSleigh, runOddity, scatter, shoveModels } from './layers/events.js';
import { drawLines, drawStadium, drawTrack } from './layers/ground.js';
import { drawOverlay, drawWinner } from './layers/overlay.js';
import { drawRunners } from './layers/runners.js';
import { posAt } from './path.js';
import { CROWD, createPlanner } from './plan.js';
import { THEME, TUMBLE, fits } from './sports.js';

export const RACE_STATES = { ready: 'ready', count: 'count', run: 'run', finish: 'finish', done: 'done' };
export function createRaceScene(canvas, { onState, onFinish, getBanner }) {
  const plan = createPlanner();
  let timeline = createTimeline();
  let R = null;
  const setState = (state) => {
    R.state = state;
    onState({ state, solo: !!R.solo });
  };

  /** Puts everyone who is still in the race on the starting grid. entrants: [{ f, no, label }] */
  function lineUp(entrants, sport) {
    timeline.cancel();
    timeline = createTimeline();
    const run = shuffle([...entrants]).map((r, i, all) => ({
      ...r,
      outfit: sport,
      lane: all.length > 1 ? i / (all.length - 1) : 0.5,
      col: all.length > 6 ? (i * 3) % 7 : 0,
      p: 0,
      ph: Math.random() * 6.3,
      air: 0,
      w: [1, 2, 3].map(() => [rnd(0.6, 1), Math.random() * 6.3]),
      T: 1,
      hitAt: -1e9,
    }));
    R = { sport, run, t: 0, cam: 0, last: performance.now(), big: '' };
    run.forEach((r) => headOf(r.f));
    setState('ready');
  }
  function mixPlaces() {
    if (R?.state !== 'ready' || R.run.length < 2) return;
    const spots = shuffle(R.run.map((r) => [r.toLane ?? r.lane, r.toCol ?? r.col]));
    R.run.forEach((r, i) => ([r.toLane, r.toCol] = spots[i]));
    R.mix = performance.now();
    [0, 90, 180, 270].forEach((t) => timeline.later(t, () => hit(0.4, 700 + t * 3, 0.08)));
  }
  async function start({ strange, prize }) {
    if (R?.state !== 'ready' || R.run.length < 2) return;
    R.prize = prize;
    setState('count');
    for (const c of ['3', '2', '1']) {
      R.big = c;
      tone(440, 0, 0.18, 0.16, 'square');
      await timeline.pause(750);
    }
    R.big = 'ไป!';
    tone(880, 0, 0.5, 0.18, 'square');
    hit(0.9, 1500, 0.3);
    Object.assign(
      R,
      plan(R.run, strange, (k) => fits(k, R.sport)),
      { t: 0 },
    );
    setState('run');
    roll(0.12);
    timeline.later(700, () => (R.big = ''));
  }
  async function finish() {
    setState('finish');
    playBed(null);
    roll(0);
    tada();
    clap(true);
    confetti();
    R.place = onFinish(R.win.f, R.prize);
    await timeline.pause(1700);
    celebrate();
  }
  function celebrate() {
    R.doneAt = performance.now();
    confetti();
    rain(true);
    setState('done');
  }
  /** Nobody left to race against: the last person gets the stage. */
  function honourLast(entrant, sport, prize) {
    lineUp([entrant], sport);
    Object.assign(R, { solo: true, t: 20, win: R.run[0], prize, place: onFinish(entrant.f, prize) });
    tada();
    celebrate();
  }

  function tick(now, dt) {
    if (R.state !== 'run' && R.state !== 'finish') return;
    const near = R.state === 'run' && R.win.T - R.t < 1.1; // slow motion for the photo finish
    R.t += dt * (near ? 0.42 : R.state === 'finish' ? 0.6 : 1);
    if (R.state !== 'run') return;
    const q = Math.min(1, R.t / R.win.T);
    const loud = 1 - 0.3 * q ** 3;
    if (now - (R.beat || 0) > 180) {
      R.beat = now;
      roll(0.01 + 0.4 * q ** 3);
    }
    if (now - (R.stepAt || 0) >= FX[R.sport].beat[0] * (near ? 2 : 1)) {
      R.stepAt = now;
      R.steps = (R.steps ?? -1) + 1;
      beatSport(R.sport, loud, R.steps);
      playBed(R.sport, loud);
    }
    if (now > (R.callAt || 0) && !near) {
      R.callAt = now + rnd(4200, 6000);
      callSport(R.sport, loud, R);
    }
    if (R.t >= R.win.T) {
      R.t = R.win.T;
      finish();
    }
  }
  function moveRunners(now, dt) {
    const on = R.state === 'run' || R.state === 'finish';
    for (const r of R.run) {
      const was = r.p;
      r.p = on || R.state === 'done' ? Math.max(was, posAt(r, R.t)) : 0;
      r.sp = on ? 1 : 0;
      const pace = 11 + Math.max(-3, Math.min(6, ((r.p - was) / (dt || 1)) * 30));
      r.ph += dt * (!r.sp ? 2.2 : r.nap ? 4 : pace);
    }
    if (!R.mix) return;
    const k = 1 - Math.exp(-dt * 5);
    for (const r of R.run.filter((r) => r.toLane != null)) {
      r.lane = mix(r.lane, r.toLane, k);
      r.col = mix(r.col, r.toCol, k);
      if (R.state === 'ready' && now - R.mix < 1300) {
        r.sp = 0.7;
        r.ph += dt * 9;
      }
    }
  }
  /** Someone from outside the top three breaks in: call it out. */
  function callPasses(now) {
    if (R.state !== 'run' || R.t <= 1.8) return;
    const top = [...R.run].sort((a, b) => b.p - a.p).slice(0, 3);
    const fresh = R.top && top.find((r) => !R.top.includes(r));
    if (fresh && now - (R.pass?.at || 0) > (R.pass?.hot ? 1300 : 900)) {
      R.pass = { r: fresh, at: now, say: 'แซง!' };
      tone(620, 0, 0.12, 0.14, 'square');
      tone(930, 0.1, 0.2, 0.14, 'square');
    }
    R.top = top;
  }
  /** All that the layers need to know about this frame. */
  function viewOf(x, W, H, now, dt) {
    const { run, sport, state } = R;
    const n = run.length;
    const top = H * 0.4;
    const lead = run.reduce((a, r) => (r.p > a.p ? r : a), run[0]);
    const average = run.reduce((sum, r) => sum + r.p, 0) / (n || 1);
    const waiting = state === 'ready' || state === 'count';
    R.cam = waiting ? -0.03 : mix(R.cam, mix(average, lead.p, 0.55), 1 - Math.exp(-dt * 4));
    const span = W * (W < 600 ? 3.4 : 2.9);
    const x0 = W * (W < 600 ? 0.45 : 0.55);
    const sx = (p) => x0 + (p - R.cam) * span;
    const size = Math.min((H - top) * (n > 20 ? 0.62 : n > 10 ? 0.7 : 0.82), W * 0.3);
    const live = state === 'run';
    const od = R.odd;
    const oe = od && live ? (R.t - od.at) / od.dur : -1;
    const oon = oe > 0 && oe < 1;
    const star = oon && !CROWD.includes(od.k) ? od.who : null;
    const th = THEME[sport];
    const [cBar, cInk] = FX[sport].c;
    const v = { x, W, H, now, dt, R, run, n, sport, top, lead, span, sx, scroll: R.cam * span, size, live };
    Object.assign(v, {
      od,
      oe,
      oon,
      star,
      th,
      cBar,
      cInk,
      canvas,
      banner: getBanner(),
      later: timeline.later,
    });
    Object.assign(v, {
      on: live || state === 'finish',
      wet: !!th.wet,
      swim: sport === 'swim',
      soft: TUMBLE.includes(sport),
      prog: (r) => R.t / r.T,
      touch: (b, o, w, d) =>
        b.x != null && o.x != null && Math.abs(o.x - b.x) < w * b.s && Math.abs(o.y - b.y) < d * b.s,
      twx: W * 1.12 - oe * W * 1.3,
      hen: (i) => [
        sx(od.p) + ((i % 3) - 1) * size * 0.3 + Math.sin(i * 2.1) * size * 0.12,
        top + (H - top) * (oe * 1.55 - 0.08 - i * 0.055),
      ],
    });
    const order = new Map(run.map((r) => [r, layerOf(v, r)])); // far lanes first
    v.sorted = [...run].sort((a, b) => order.get(a) - order.get(b));
    return v;
  }
  function draw(x, W, H, now) {
    if (!R?.run.length) return;
    const dt = Math.min(0.06, (now - R.last) / 1000);
    R.last = now;
    tick(now, dt);
    moveRunners(now, dt);
    callPasses(now);
    const v = viewOf(x, W, H, now, dt);
    drawStadium(v);
    drawTrack(v);
    drawLines(v);
    if (v.live) scatter(v);
    runOddity(v);
    drawPeels(v);
    if (v.live && v.sport === 'catwalk') shoveModels(v);
    if (v.sport === 'reindeer') drawSleigh(v);
    drawRunners(v);
    if (v.th.press) drawPress(v);
    if (v.oon) oddity(x, v.od, v.oe, now, v);
    drawOverlay(v);
    if (R.state === 'done') drawWinner(v);
  }
  const stop = animateCanvas(canvas, draw);
  return {
    lineUp,
    mixPlaces,
    start,
    honourLast,
    destroy() {
      stop();
      timeline.cancel();
      playBed(null);
      roll(0);
      rain(false);
    },
  };
}
/** Someone in the middle of the action is drawn in front of the others. */
function layerOf({ star, live, sport, now, prog }, r) {
  if (r === star || (r.fly && live && prog(r) > r.fly[0])) return 9;
  const shoving = now - (r.shoveAt || 0) < 900 || (now - (r.tripAt || 0) < 1050 && now > r.shovedAt);
  if (live && sport === 'catwalk' && shoving) return r.shovedAt && now - r.shovedAt < 1300 ? 8.9 : 8.8;
  return r.lane;
}
function drawPress({ x, W, H, now }) {
  for (let i = 0; i < 3; i++) {
    cameraman(x, W * (0.028 + i * 0.05), H * 1.01, H * 0.155, i + 40, now, 1);
    cameraman(x, W * (0.972 - i * 0.05), H * 1.01, H * 0.155, i + 60, now, -1);
  }
}
