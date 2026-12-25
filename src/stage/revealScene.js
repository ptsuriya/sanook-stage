/*
 * The reveal: two hostesses carry a box or plate on stage, pull the slip out from behind it and react to it.
 * Timers set the targets of named numbers (tweens), and one loop draws them:
 *   p how far the slip is out, ent the entrance, fin the slip coming forward, chr the reaction, str the strain,
 *   jk a jerk, quake a shaken stage, gasp a fright, near a hand on the glass, f0 and f1 a fall, away and gone the endless sheet.
 */
import { hit, roll, scrape, tada, tone, whoosh, womp } from '../audio/engine.js';
import { drawSantaCard } from '../draw/cards.js';
import { fitText } from '../draw/fitText.js';
import { COAT } from '../draw/hostess.js';
import { confetti, rain } from '../effects/confetti.js';
import { mix, rnd } from '../lib/math.js';
import { nextFrame } from '../lib/time.js';
import { createTimeline } from '../lib/timeline.js';
import { createTweens } from '../lib/tweens.js';
import { arm2 } from './arms.js';
import { FLAIR } from './endings.js';
import { makeFog, makePale, makeSnow } from './fog.js';
import { brushSvg, clothSvg, crashSvg, fanSvg, gaspSvg, squeegeeSvg, starsSvg } from './props.js';
import { nextPullStyle, pullFor } from './pulls.js';
import { makeSheet, sheetStep } from './sheet.js';
import { VEILS, drawVeil, makeSmoke, makeVeil } from './veils.js';
import { WIPES } from './wipes.js';

const SIDES = [-1, 1];
const EMPTY_HAND = { x: null, a: 0 };

export function createRevealScene(els, options) {
  const { from, dud, self, isPerson, picture, label, skin, onOpen, onReact, onDone } = options;
  const timeline = createTimeline();
  const { later, pause } = timeline;
  const { go, value: val, moving, drop } = createTweens();
  const slip = els.card.firstElementChild;
  const parts = (girl) => ({
    ...EMPTY_HAND,
    el: girl,
    head: girl.querySelector('.head'),
    hair: girl.querySelector('.hair'),
    eyes: girl.querySelector('.eyes'),
  });
  const scene = {
    last: performance.now(),
    w: 0,
    p: 0,
    v: 0,
    side: 0,
    girls: els.girls.map(parts),
    dizzy: [],
    crash: [],
  };
  const sad = dud || self;

  /* ---- drawing ---- */
  function layout(now) {
    const W = innerWidth;
    const H = innerHeight;
    const tall = H > W;
    const dt = Math.min(0.05, (now - scene.last) / 1000 || 0.016);
    scene.last = now;
    const w = Math.round(tall ? Math.min(W * 0.46, H * 0.3) : Math.min(W * 0.33, (H - 135) / 1.44));
    const u = tall ? Math.min(W * 0.0019, H * 0.0012) : Math.min(W * 0.00138, H * 0.0027);
    const h = w * 1.2;
    const [p, ent, fin, chr, str, jk] = ['p', 'ent', 'fin', 'chr', 'str', 'jk'].map(val);
    const speed = (p - scene.p) / dt;
    scene.p = p;
    scene.v = mix(scene.v, Math.max(-2, Math.min(2, speed)), 1 - Math.exp(-dt * 12));
    const k = tall ? Math.min((W * 0.86) / w, (H * 0.52) / h) : Math.min((H - 175) / h, (W - 290 * u) / w);
    const cy = tall ? H * 0.45 : (H - 135) / 2 + 105;
    const cardY = (tall ? 112 : 92) + (k * h) / 2;
    const deskY = mix(cy + 93 * u, tall ? cardY + (k * h) / 2 + 230 * u : cy + 93 * u, fin);
    const pullX = (scene.both ? 0 : jk * scene.side) * 24 * u * (1 - Math.min(1, fin));
    const f = {
      W,
      H,
      tall,
      dt,
      now,
      s: now / 1000,
      w,
      u,
      h,
      p,
      ent,
      fin,
      chr,
      str,
      jk,
      k,
      cy,
      cardY,
      deskY,
      pullX,
    };
    return { ...f, e: 1 - ent, cam: mix(1.2, 0.86, p), off: p * 0.43 * w };
  }
  function drawCards(f) {
    const { W, s, w, h, p, fin, chr, str, cy, cardY, e, cam, off } = f;
    if (w !== scene.w) {
      scene.w = w;
      els.box.style.setProperty('--w', w + 'px');
      fitText(slip);
    }
    const quake = val('quake');
    const bx = mix(W / 2 + f.pullX, from.x, e);
    const by = mix(mix(cy, cardY, fin), from.y, e);
    const bs = mix(mix(cam, 1, fin), from.w / w, e);
    const shakeX = Math.sin(s * 70) * quake * 9;
    const shakeY = Math.sin(s * 83) * quake * 14;
    els.box.style.transform = `translate(${bx - w / 2 + shakeX}px,${by - h / 2 + shakeY}px) scale(${bs})`;
    const away = val('away');
    if (scene.sheet) sheetStep(scene.sheet, W, w, h, bs, str, s, away);
    const coverX = -off - (away * W) / bs - fin * W * 0.7 + Math.sin(s * 61) * 3 * str;
    const coverY = Math.sin(s * 47) * 2 * str - Math.sin(fin * 3.14) * h * 0.3;
    els.cover.style.transform = `translate(${coverX}px,${coverY}px) rotate(${Math.sin(s * 53) * 0.7 * str - fin * 38}deg)`;
    els.cover.style.opacity = scene.bare ? 0 : 1 - Math.max(0, fin - 0.55) * 2.2;
    els.card.style.transform = cardTransform(f);
    // the name stays blurred until the slip is nearly out; an empty slip looks like any other until then
    const c = Math.max(0, Math.min(1, (p - 0.85) / 0.15));
    const hidden = scene.clear ? 0 : scene.hazy ? 0.8 : (1 - c * c * 0.35) * (1 - Math.min(1, fin * 1.6));
    const inner = slip.firstElementChild;
    const px = Math.round(
      hidden * (inner.style.fontSize ? 0.42 * parseFloat(inner.style.fontSize) : w * 0.18),
    );
    if (px !== scene.blur) {
      scene.blur = px;
      inner.style.filter = px > 0 ? `blur(${px}px)` : 'none';
    }
    slip.classList.toggle('dud', !!dud && chr > 0.02);
  }
  function cardTransform({ H, fin, k, off }) {
    const q = scene.flair ? val('flair') : 1;
    const rest = 1 - q;
    const spin = scene.flair === 'spin' ? Math.cos(rest * rest * 18.85) : 1;
    const fall = Math.min(1, q * 1.12);
    const y =
      scene.flair === 'bounce' ? -Math.abs(Math.cos(fall * Math.PI * 2.5)) * (1 - fall) ** 1.6 * H * 0.95 : 0;
    const zoom = scene.flair === 'zoom' ? 1 + Math.sin(Math.min(1, q * 1.25) * Math.PI) * 1.1 * rest : 1;
    const turn = Math.sin(fin * 3.14) * -3;
    return `translate(${off * (1 - fin)}px,${y}px) scale(${mix(1, k, fin) * zoom}) scaleX(${spin}) rotate(${turn}deg)`;
  }

  /** Moves one hostess and returns her arms and the marks over her head as SVG text. */
  function drawHostess(f, i) {
    const { W, now, dt, s, u, fin, chr, str, jk, deskY, off, cam, e, w, k, tall } = f;
    const d = SIDES[i];
    const girl = scene.girls[i];
    const fl = val('f' + i);
    const gasp = val('gasp');
    const pulls = scene.both || scene.side === d;
    const gone = i ? 0 : val('gone') * W;
    const walking = !i && moving('gone', now);
    const edgeOut = tall ? W / 2 + d * 10 * u : W / 2 + (d * k * w) / 2;
    const edge = mix(W / 2 + f.pullX + d * (off + w * 0.5) * cam, edgeOut, fin) - gone;
    const wiping = scene.wipe?.pts[i];
    const tool = scene.ready?.tool;
    const rubs = tool === 'cloth' || tool === 'brush';
    const near = scene.ready && (scene.ready.two || scene.ready.side === d) ? val('near') : 0;

    const leadPull = 94 + str * 12 + Math.max(0, scene.v) * 6 + jk * (pulls ? 16 : -14);
    const lead = mix(leadPull, mix(64, rubs ? 50 : tool === 'fan' ? 84 : 66, near), fin);
    const tx = edge + d * (lead + fl * 24) * u;
    girl.x = girl.x === null ? tx : mix(girl.x, tx, 1 - Math.exp(-dt * 16));
    const joy = chr * (sad ? 0 : 1) * (1 - fl);
    const grief = chr * (sad ? 1 : 0) * (1 - fl);
    const beat = s * 7 + i * 1.3;
    const effort =
      str * (4 + Math.sin(s * 39 + i) * 0.8) + Math.max(-3, Math.min(4, scene.v * 5)) + jk * (pulls ? 9 : -8);
    const stretch = wiping ? (rubs ? Math.abs(wiping[0] - (d < 0 ? 0 : 1)) * 9 : (wiping[1] - 0.3) * 9) : 4;
    const lean =
      Math.sin(s * 1.9 + i) * 0.8 +
      effort +
      Math.sin(beat) * 4 * joy +
      grief * 2 -
      (near ? near * 3 + stretch : 0) +
      fl * 80;
    girl.a = mix(girl.a, lean, 1 - Math.exp(-dt * (fl ? 26 : 14)));
    const hop = scene.gaspAt ? Math.max(0, 1 - Math.abs((now - scene.gaspAt) / 190 - 1)) : 0;
    const bounce =
      Math.abs(Math.sin(beat)) * 15 * joy + hop * 30 + (walking ? Math.abs(Math.sin(s * 11)) * 13 : 0);
    const sink = 45 + e * 260 + grief * 8 + Math.sin(s * 1.9 + i) * 1.2 + fl * fl * 175;
    const gy = deskY + (sink - bounce) * u;

    /* a point of her drawing, in screen pixels */
    const angle = (-girl.a * Math.PI) / 180;
    const at = (X, Y) => {
      const [x, y] = [X - 88, Y - 300];
      return [
        girl.x - d * (x * Math.cos(angle) - y * Math.sin(angle)) * u,
        gy + (x * Math.sin(angle) + y * Math.cos(angle)) * u,
      ];
    };
    girl.el.style.transform = `translate(${girl.x}px,${gy}px) scale(${-d * u},${u}) rotate(${-girl.a}deg) translate(-88px,-300px)`;
    girl.el.dataset.mood = moodOf({ fl, walking, chr, gasp, near, str });
    const tilt =
      (wiping ? (wiping[1] - 0.45) * 20 : near * 8) +
      jk * (pulls ? -9 : 12) -
      str * 5 +
      Math.sin(s * 1.3 + i * 2) * 1.6 +
      Math.sin(beat) * 7 * joy +
      Math.sin(s * 3.2) * 7 * grief;
    girl.head.setAttribute('transform', `rotate(${tilt.toFixed(2)} 88 112)`);
    girl.hair.setAttribute('transform', `rotate(${(tilt * 0.6 + girl.a * 0.5).toFixed(2)} 88 60)`);
    const wide = 1 + gasp * 0.38;
    const lid = (gasp <= 0.1 && (s + i * 1.7) % 3.4 < 0.13 ? 0.1 : 1) * wide;
    girl.eyes.setAttribute(
      'transform',
      `translate(${88 * (1 - wide)} ${75 * (1 - lid)}) scale(${wide} ${lid})`,
    );

    const hands = handsOf(f, i, { at, edge, fl, gasp, beat, d });
    const held =
      near > 0.02
        ? holdTool(f, i, hands, { edge, reach: near, tool, wiping, d })
        : { ...hands, svg: '', pole: false };
    const limbs = armsSvg(f, i, { ...held, fl, gasp, reach: near, d });
    const marks =
      (gasp > 0.05 ? gaspSvg(at(88, -18), u, s, d, gasp) : '') +
      (scene.dizzy[i] && fl < 0.55 ? starsSvg(at(88, 14), u, s) : '');
    return clipToDesk(limbs, f, i, fl) + marks + crashOf(f, i, girl.x);
  }
  function moodOf({ fl, walking, chr, gasp, near, str }) {
    if (fl > 0.08 || (walking && !chr)) return 'effort';
    if (gasp > 0.25) return 'shock';
    if (near > 0.3) return 'effort';
    if (scene.wipe) return 'shock';
    if (chr > 0.3) return sad ? 'sad' : 'happy';
    return str > 0.45 || Math.abs(scene.v) > 0.25 ? 'effort' : 'smile';
  }
  /** Near hand and far hand: grip the edge, then cheer or cover the cheeks; thrown up in a fall, on the cheeks in a fright. */
  function handsOf({ s, u, str, chr, cy, e }, i, { at, edge, fl, gasp, beat, d }) {
    const pt = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
    const wave = [Math.sin(beat * 1.4) * 12, Math.cos(beat * 1.4) * 8];
    const cheer = [at(146 + wave[0], 52 + wave[1]), at(28 - wave[0], 52 + wave[1])];
    const end = sad ? [at(116, 100), at(60, 100)] : cheer;
    let near = pt([edge + d * 2 * u, cy + 6 * u + e * 260 * u], end[0], chr);
    let far = pt(at(58, 230 + Math.sin(s * 39 + i) * str), end[1], chr);
    if (fl > 0.02) {
      const q = Math.min(1, fl * 3);
      near = pt(near, at(172, 70 + Math.sin(s * 22) * 18), q);
      far = pt(far, at(2, 84 + Math.cos(s * 22) * 18), q);
    }
    if (gasp > 0.02) {
      near = pt(near, at(119, 98), gasp);
      far = pt(far, at(57, 98), gasp);
    }
    return { near, far, shoulder: at(121, 155), farShoulder: at(54, 156) };
  }
  function holdTool(
    f,
    i,
    { near: hand, far: other, shoulder, farShoulder },
    { edge, reach, tool, wiping, d },
  ) {
    const { W, s, u, w, h, k, cardY, now } = f;
    const base = { shoulder, farShoulder };
    const pull = (a, X, Y) => [mix(a[0], X, reach), mix(a[1], Y, reach)];
    if (tool === 'fan') {
      const X = edge + d * 2 * u;
      const Y = cardY - 6 * u;
      const svg = fanSvg({ d, X, Y, u, s, shown: reach, blowing: scene.blow });
      return { ...base, near: pull(hand, X + d * 20 * u, Y + 54 * u), far: other, svg, pole: false };
    }
    const cw = w * 0.95 * k;
    const spot = wiping || scene.wipe?.pts[i] || WIPES[tool].at(0, d, i);
    const X = W / 2 + (spot[0] - 0.5) * cw;
    const Y = cardY + (spot[1] - 0.5) * h * 0.95 * k;
    if (tool === 'squeegee') {
      const hx = edge + d * 16 * u;
      const hy = cardY + (Y - cardY) * 0.3 + 20 * u;
      const L = Math.hypot(hx - X, hy - Y) || 1;
      const along = (n) => [hx + ((hx - X) / L) * n * u, hy + ((hy - Y) / L) * n * u];
      const [px, py] = along(44);
      const svg = squeegeeSvg({ X, Y, px, py, cw, u, shown: reach, tilt: wiping?.[2] ? 0 : -8 * d });
      return { ...base, near: pull(hand, hx, hy), far: pull(other, ...along(30)), svg, pole: true };
    }
    const [dx, dy] = [X - shoulder[0], Y - shoulder[1]];
    const z = Math.min(1, (117 * u) / Math.hypot(dx, dy));
    const rubbing = pull(hand, shoulder[0] + dx * z, shoulder[1] + dy * z);
    const sway = wiping ? Math.sin(((now - scene.wipe.t0) / scene.wipe.ms) * (5 + i) * 3.1416) : 0;
    const held = { d, near: rubbing, far: other, u, s, shown: reach, sway, rubbing: !!wiping };
    return {
      ...base,
      near: rubbing,
      far: other,
      svg: tool === 'brush' ? brushSvg(held) : clothSvg(held),
      pole: false,
    };
  }
  function armsSvg({ u, chr, str }, i, { near, far, shoulder, farShoulder, svg, pole, fl, gasp, reach, d }) {
    const react = Math.max(0, Math.min(1, chr));
    const loose = Math.max(react, gasp, Math.min(1, fl * 3));
    const D = Math.hypot(near[0] - shoulder[0], near[1] - shoulder[1]);
    const nearLoose = Math.max(loose, reach);
    const farLoose = Math.max(loose, pole ? reach : 0);
    const farOut = pole && reach > 0.5 ? 0 : chr < 0.3 || sad ? d : 0;
    const nearOut = (sad && chr > 0.4) || gasp > 0.4 ? -d : 0;
    const bend = D * mix(0.55, 0.51, str);
    const a = arm2(
      ...farShoulder,
      ...far,
      u,
      COAT[i][1],
      farOut,
      mix(50, 62, farLoose) * u,
      mix(50, 58, farLoose) * u,
    );
    const b = arm2(
      ...shoulder,
      ...near,
      u,
      COAT[i][0],
      nearOut,
      mix(bend, 62 * u, nearLoose),
      mix(bend, 58 * u, nearLoose),
    );
    return pole ? a[0] + b[0] + svg + a[1] + b[1] : a[0] + a[1] + b[0] + svg + b[1];
  }
  /** A fallen hostess is hidden by the desk, arms included. */
  const clipToDesk = (svg, { W, deskY }, i, fl) =>
    fl > 0.02
      ? `<clipPath id="cut${i}"><rect x="-500" y="-500" width="${W + 1000}" height="${Math.max(0, deskY + 500)}"/></clipPath><g clip-path="url(#cut${i})">${svg}</g>`
      : svg;
  function crashOf({ W, now, u, deskY }, i, x) {
    const t = scene.crash[i] ? (now - scene.crash[i]) / 850 : 2;
    if (t >= 1) return '';
    return crashSvg(
      Math.max(95 * u, Math.min(W - 95 * u, x + SIDES[i] * 6 * u)),
      deskY - 46 * u,
      u,
      SIDES[i],
      t,
    );
  }

  function rubGlass(now) {
    const z = scene.wipe;
    const t = Math.min(1, (now - z.t0) / z.ms);
    const x = z.fog.getContext('2d');
    x.globalCompositeOperation = 'destination-out';
    x.lineCap = x.lineJoin = 'round';
    x.lineWidth = 104;
    z.pts = z.pts.map((q, i) => {
      if (!q) return null;
      const n = z.at(t, z.side, i);
      if (n[2] && q[2]) {
        if (z.two) {
          x.beginPath();
          x.moveTo(q[0] * 320, q[1] * 384);
          x.lineTo(n[0] * 320, n[1] * 384);
          x.stroke();
        } else
          x.fillRect(
            (n[0] - 0.14) * 320,
            Math.max(0, q[1] * 384 - 14),
            0.28 * 320,
            Math.max(4, (n[1] - q[1]) * 384 + 14),
          );
      }
      if ((n[2] && !q[2]) || now - z.rub > (z.two ? 190 : 240)) {
        z.rub = now;
        hit(0.28, z.two ? 1500 + Math.random() * 500 : 2600, z.two ? 0.2 : 0.34);
        if (!z.two) tone(rnd(700, 850), 0, 0.3, 0.03, 'sine', rnd(1200, 1500));
      }
      return n;
    });
  }
  function frame(now) {
    if (timeline.cancelled) return;
    const f = layout(now);
    drawCards(f);
    els.desk.style.transform = `translateY(${Math.min(f.deskY, f.H - 16)}px)`;
    els.arms.innerHTML = drawHostess(f, 0) + drawHostess(f, 1);
    els.arms.style.zIndex = scene.flair === 'zoom' && val('flair') < 1 ? 2 : 4;
    if (scene.wipe) rubGlass(now);
    if (scene.veil) drawVeil(scene.veil, now);
    nextFrame(frame);
  }

  /* ---- moments that come back in several endings ---- */
  const shake = (force, after = 70, ms = 520) => {
    go('quake', force, 40);
    later(after, () => go('quake', 0, ms));
  };
  async function gasp(hold = 820) {
    scene.gaspAt = performance.now();
    go('gasp', 1, 110);
    hit(1, 300, 0.12);
    tone(420, 0, 0.22, 0.13, 'square', 1250);
    tone(560, 0.02, 0.24, 0.09, 'square', 1500);
    await pause(hold);
    go('gasp', 0, 170);
  }
  function fallDown(i) {
    scene.crash[i] = performance.now();
    scene.dizzy[i] = true;
    hit(1.6, 80, 0.45);
    hit(1.1, 260, 0.22);
    hit(0.7, 1400, 0.12);
    shake(2.3, 70, 600);
  }
  function topple(i) {
    go('f' + i, 1, 340, 'fall');
    tone(1250, 0, 0.34, 0.12, 'sine', 220);
    later(330, () => fallDown(i));
    later(1500, () => go('f' + i, 0, 750, 'back'));
    later(3600, () => (scene.dizzy[i] = false));
  }
  /** Reels from the force, then catches herself. */
  function stagger(i) {
    go('f' + i, 0.2, 210, 'fall');
    tone(900, 0, 0.25, 0.09, 'sine', 420);
    hit(0.8, 200, 0.2);
    later(220, () => go('f' + i, -0.09, 260));
    later(490, () => go('f' + i, 0.12, 240));
    later(740, () => go('f' + i, 0, 460, 'back'));
  }
  const cover = (canvas, into = slip) => {
    into.append(canvas);
    return canvas;
  };

  /* ---- the pull ---- */
  /** Moves are [how far out 0..1, travel ms, pause ms, jerk]. */
  async function pullOut(moves, both) {
    let at = 0;
    for (const [to, ms, hold, jerk] of moves) {
      if (jerk) await jerkIt(jerk === 'all', both);
      go('p', to, ms, ms > 2000 ? 'lin' : 'io');
      go('str', to < at ? 0.2 : 0.8, 200);
      roll(0.2 + to * 0.4);
      scrape(ms, to < at, jerk ? 1.25 : 1);
      if (to === 1 && ms < 1700) whoosh();
      at = to;
      await pause(ms);
      if (hold) {
        go('str', 0.55, 200);
        roll(0.14);
        await pause(hold);
      }
    }
  }
  async function jerkIt(allTheirForce, both) {
    scene.side = Math.random() < 0.5 ? -1 : 1;
    if (allTheirForce) {
      // lean in, brace, then wrench with everything
      scene.both = both;
      go('str', 1, 200);
      roll(0.75);
      go('jk', -1, 430);
      tone(160, 0, 0.5, 0.1, 'sawtooth', 330);
      await pause(720);
      roll(0);
      hit(1.5, 150, 0.35);
      hit(1, 700, 0.2);
      shake(1.5, 70, 300);
    }
    go('jk', allTheirForce ? 1.9 : 1, 80);
    later(150, () => go('jk', 0, 430));
    hit(1.8, 190, 0.24);
    hit(1.3, 900, 0.14);
  }
  /** The box rattles where it stands, then takes over as the covering. */
  async function rattle(veil) {
    veil.c.getContext('2d').drawImage(veil.paper, 0, 0);
    veil.c.style.cssText = 'transition:none;opacity:1';
    cover(veil.c);
    for (let k = 0, n = 1 + Math.floor(rnd(0, 3)); k < n; k++) {
      go('str', 1, 120);
      roll(0.3 + k * 0.12);
      hit(1.5, 180, 0.14);
      hit(0.9, 700, 0.1);
      await pause(rnd(300, 520));
      go('str', 0.15, 160);
      roll(0.14);
      await pause(rnd(220, 600));
    }
    scene.clear = scene.bare = true;
  }
  /** The wrapping is one endless sheet: she walks out of the picture with it, and it keeps coming. */
  async function endlessSheet() {
    scene.sheet = makeSheet(skin);
    els.cover.before(scene.sheet.c);
    const pull = async (to, ms, hold) => {
      go('away', to, ms);
      go('gone', Math.min(to, 0.62), ms);
      go('str', 0.8, 150);
      roll(0.4);
      scrape(ms, false, 1.1);
      await pause(ms);
      go('str', 0.4, 200);
      roll(0.12);
      await pause(hold);
    };
    await pull(0.05, 300, 420);
    await pull(0.1, 350, 450);
    await pull(0.17, 480, 550);
    await pull(0.62, 2100, 900);
    await pull(2, 1900, 250);
    roll(0);
    await gasp(850);
    await pull(4.4, 1700, 300);
    go('str', 1, 200);
    roll(0.7);
    await pause(750);
    whoosh();
    go('away', 6, 620, 'fall');
    await pause(600);
    roll(0);
    fallDown(0);
    go('str', 0, 120);
    later(4200, () => (scene.dizzy[0] = false));
    await pause(850);
    scene.sheet.c.remove();
    scene.sheet = null;
    go('gone', 0, 900);
    later(1100, () => drop('away'));
  }

  /* ---- the endings ---- */
  async function flair(kind) {
    scene.flair = kind;
    go('flair', 1, FLAIR[kind], 'lin');
    if (kind === 'spin')
      [0, 0.17, 0.34, 0.55].forEach((t) => tone(500 + t * 700, t, 0.12, 0.07, 'sine', 900 + t * 900));
    if (kind === 'zoom') whoosh();
    if (kind === 'bounce')
      [330, 620, 840].forEach((t, k) => later(t, () => hit(0.8 - k * 0.22, 140 + k * 40, 0.16)));
    await pause(kind === 'spin' ? 820 : 360);
  }
  async function snowLands() {
    tone(1500, 0, 0.5, 0.12, 'sine', 300);
    avalanche(els.root);
    await pause(640);
    hit(1.7, 110, 0.5);
    hit(1.1, 600, 0.35);
    shake(1, 160, 380);
  }
  /** The picture comes up fogged, dusty, pale or snowed in; the hostesses gasp, grab something and rub it clean. */
  async function wipeClean(name) {
    const { ms, at, two, tool = name } = WIPES[name];
    roll(0.1);
    if (name === 'snow') await snowLands();
    const make = { brush: makePale, snow: makeSnow }[name] ?? ((el) => makeFog(el, name === 'dust'));
    const fog = cover(make(slip), (name === 'brush' && slip.querySelector('.pic')) || slip);
    await pause(60);
    fog.style.opacity = 1;
    await pause(560);
    scene.clear = true;
    roll(0);
    await gasp();
    roll(0.3);
    const side = Math.random() < 0.5 ? -1 : 1;
    go('near', 1, 230);
    scene.ready = { side, two, tool };
    await pause(270);
    const pts = [0, 1].map((i) => (two || SIDES[i] === side ? at(0, side, i) : null));
    scene.wipe = { t0: performance.now(), ms, at, side, two, fog, rub: 0, pts };
    await swell(ms, 0.3, 0.05);
    fog.style.opacity = 0;
    scene.wipe = scene.ready = null;
    go('near', 0, 350);
    [0, 0.09, 0.18].forEach((t, k) => tone(1500 + k * 420, t, 0.25, 0.09, 'sine'));
    await pause(260);
    fog.remove();
  }
  async function swell(ms, volume, more) {
    for (let k = 1; k <= 6; k++) {
      await pause(ms / 6);
      roll(volume + k * more);
    }
  }
  /** Ho ho ho... wrong card: a gasp, both grab it, and away it goes. */
  async function wrongGuest(guest) {
    roll(0);
    await pause(330);
    guest.style.opacity = 1;
    guest.style.filter = 'none';
    [0, 0.27, 0.54].forEach((t) => {
      tone(165, t, 0.19, 0.3, 'sawtooth', 118);
      tone(330, t, 0.16, 0.09, 'triangle', 236);
    });
    await pause(980);
    await gasp(720);
    const d = Math.random() < 0.5 ? -1 : 1;
    await pause(240);
    scene.both = true;
    go('jk', -1, 170);
    await pause(190);
    go('jk', 2, 80);
    later(120, () => go('jk', 0, 360));
    shake(1, 120, 260);
    whoosh();
    hit(1.5, 190, 0.22);
    guest.animate(
      [
        { transform: 'none' },
        {
          transform: `translate(${d * 34}vw,-34vh) rotate(${d * 300}deg) scale(.8)`,
          offset: 0.45,
          easing: 'ease-in',
        },
        { transform: `translate(${d * 92}vw,46vh) rotate(${d * 820}deg) scale(.5)` },
      ],
      { duration: 900, easing: 'ease-out', fill: 'forwards' },
    );
    scene.clear = true;
    later(880, () => {
      hit(1.2, 140, 0.25);
      hit(0.7, 1500, 0.12);
    });
    await pause(840);
    guest.remove();
    scene.both = false;
  }
  /** Smoke pours over the picture; they cough, and one of them blows it away with a fan. */
  async function blowSmoke() {
    const side = Math.random() < 0.5 ? -1 : 1;
    const smoke = makeSmoke(side);
    cover(smoke.c);
    scene.veil = smoke;
    await pause(60);
    smoke.c.style.opacity = 1;
    roll(0.12);
    for (let k = 0; k < 4; k++) later(k * 170, () => hit(0.5, 700 + k * 250, 0.38));
    await pause(480);
    scene.clear = true;
    roll(0);
    scene.gaspAt = performance.now();
    go('gasp', 1, 110);
    [0, 0.24, 0.62].forEach((t) => tone(230, t, 0.1, 0.16, 'sawtooth', 150));
    await pause(900);
    go('gasp', 0, 170);
    roll(0.2);
    scene.ready = { side, tool: 'fan' };
    go('near', 1, 230);
    await pause(300);
    scene.blow = true;
    tone(95, 0, 2, 0.12, 'sawtooth', 150);
    smoke.t0 = performance.now();
    for (let k = 1; k <= 6; k++) {
      hit(0.55, 800 + k * 120, 0.36);
      await pause(smoke.ms / 6);
      roll(0.2 + k * 0.06);
    }
    await pause(40);
    scene.veil = null;
    smoke.c.remove();
    scene.blow = false;
    go('near', 0, 300);
    later(300, () => (scene.ready = null));
  }
  async function openVeil(veil) {
    roll(0.12);
    await pause(260);
    veil.t0 = performance.now();
    scene.veil = veil;
    await swell(veil.ms, 0.12, 0.07);
    await pause(60);
    scene.veil = null;
    veil.c.remove();
  }
  function addGuest() {
    const guest = Object.assign(document.createElement('span'), {
      className: 'guest',
      innerHTML: drawSantaCard,
    });
    els.card.append(guest);
    return guest;
  }

  async function open(ending) {
    const falls = ending.startsWith('fall');
    const style = nextPullStyle();
    go('ent', 1, 650, 'back');
    frame(performance.now());
    roll(0.16);
    await pause(1000);
    go('str', 1, 250);
    tone(150, 0, 0.35, 0.3, 'triangle', 215);
    roll(0.35);
    const veil = VEILS[ending] ? await makeVeil(ending, picture, label) : null;
    await pause(rnd(500, 1400));
    els.card.style.visibility = 'visible';
    const guest = ending === 'santa' ? addGuest() : null;

    if (veil) await rattle(veil);
    else if (ending === 'long') await endlessSheet();
    else await pullOut(pullFor(guest ? 'clear' : ending, style), ending === 'fallBoth');

    const reels = ending === 'clear' && style === 'hard';
    if (!falls) await pause(reels ? 40 : 300);
    onOpen();
    go('str', 0, 150);
    if (WIPES[ending] || ending === 'smoke' || guest) scene.hazy = true;
    go('fin', 1, 600, 'back');
    const puller = scene.side > 0 ? 1 : 0;
    if (FLAIR[ending]) await flair(ending);
    else if (reels) {
      roll(0);
      stagger(puller);
      await pause(980);
    } else if (falls) {
      roll(0);
      if (ending === 'fallBoth') [0, 1].forEach(topple);
      else topple(puller);
      await pause(260);
    } else if (guest) await wrongGuest(guest);
    else if (veil) await openVeil(veil);
    else if (ending === 'smoke') await blowSmoke();
    else if (WIPES[ending]) await wipeClean(ending);

    roll(0);
    go('chr', 1, 450, 'back');
    if (sad) womp();
    else {
      tada();
      confetti();
      if (isPerson) rain(true);
    }
    onReact();
    await pause(800);
    onDone();
    if (sad || isPerson) return;
    await pause(400);
    confetti();
  }
  /** An opened box, looked at again. */
  function show() {
    ['ent', 'fin', 'chr'].forEach((k) => go(k, 1, 0));
    scene.clear = scene.bare = true;
    els.card.style.visibility = 'visible';
    frame(performance.now());
  }
  /** Drew themself: the slip goes back behind the box. */
  async function putBack() {
    rain(false);
    scene.clear = scene.hazy = scene.bare = false;
    go('p', 1, 0);
    go('fin', 0, 500);
    go('chr', 0, 350);
    await pause(560);
    go('str', 0.6, 150);
    go('p', 0, 650);
    hit(0.6, 900, 0.2);
    await pause(700);
    hit(0.8, 180, 0.25);
    go('str', 0, 150);
    await pause(350);
  }
  return {
    open,
    show,
    putBack,
    destroy() {
      timeline.cancel();
      scene.sheet?.c.remove();
      roll(0);
      rain(false);
    },
  };
}
/** The load itself: lumps of snow dropping past everything. */
function avalanche(root) {
  const k = innerWidth / 1300;
  for (let i = 0; i < 46; i++) {
    const R = (9 + Math.random() * 30) * k;
    const lump = Object.assign(document.createElement('i'), { className: 'lump' });
    Object.assign(lump.style, {
      width: `${2 * R}px`,
      height: `${2 * R}px`,
      left: `${innerWidth * (0.14 + 0.72 * Math.random())}px`,
    });
    root.append(lump);
    const steps = [
      { transform: 'translateY(0)' },
      {
        transform: `translateY(${innerHeight * (0.55 + 0.6 * Math.random())}px)`,
        easing: 'ease-out',
        offset: 0.8,
      },
      { transform: `translateY(${innerHeight * 1.25}px) scale(.7)` },
    ];
    const timing = {
      duration: 940 + Math.random() * 520,
      delay: Math.random() * 260,
      easing: 'cubic-bezier(.3,.1,.8,.8)',
      fill: 'both',
    };
    lump.animate(steps, timing).onfinish = () => lump.remove();
  }
}
