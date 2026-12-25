/* What belongs to a sport: c [board colour, lettering], a call at the start and now and then, and the sound of moving. */
import { boosted, fadeOut, hasSound, hit, sample, steer, tone } from './engine.js';
import { rnd } from '../lib/math.js';

/* what belongs to a sport: [board colour, lettering], a call at the start and now and then, and the sound of moving: [ms between beats, beat(i)] */
const step = (v, f, l) => hit(v, f, l);

const notes = (a, len, vol, type) => a.forEach(([f, t, to]) => tone(f, t, len, vol, type, to));

const whistle = () =>
  notes(
    [
      [2050, 0, 2200],
      [2050, 0.2, 2200],
    ],
    0.15,
    0.1,
    'square',
  );

const MAQAM = [294, 311, 370, 392, 440, 392, 370, 311];

/* ranat-like notes */
const ranat = (a) =>
  a.forEach((f, i) => {
    tone(f, i * 0.13, 0.34, 0.12, 'triangle');
    tone(f * 2, i * 0.13, 0.14, 0.05, 'sine');
  });

export const FX = {
  run: {
    v: 7,
    c: ['#ffd91a', '#b01026'],
    call: whistle,
    beat: [165, (i) => step(0.42, i % 2 ? 430 : 350, 0.06)],
  },
  hurdles: {
    v: 7,
    c: ['#ff8a1c', '#4a1402'],
    call: whistle,
    beat: [
      165,
      (i) => {
        step(0.42, i % 2 ? 430 : 350, 0.06);
        if (i % 9 === 4) step(0.4, 1500, 0.06);
      },
    ],
  },
  swim: {
    v: 2.4,
    c: ['#0b4f8a', '#ffffff'],
    call: () => {
      whistle();
      step(0.6, 900, 0.38);
    },
    beat: [330, (i) => step(0.42, i % 2 ? 850 : 1500, 0.3)],
  },
  bike: {
    v: 4,
    c: ['#ffd91a', '#2b0610'],
    call: () =>
      notes(
        [
          [1900, 0],
          [1900, 0.16],
          [2250, 0.17],
        ],
        0.45,
        0.09,
        'sine',
      ),
    beat: [85, () => step(0.3, 3200, 0.025)],
  },
  sack: {
    v: 2.6,
    c: ['#7a4a1e', '#fff3d0'],
    call: whistle,
    beat: [
      330,
      () => {
        tone(170, 0, 0.17, 0.15, 'sine', 340);
        step(0.35, 250, 0.09);
      },
    ],
  },
  boat: {
    v: 2.4,
    c: ['#b01026', '#ffe9a0'],
    call: () => tone(85, 0, 1, 0.17, 'sawtooth', 330),
    beat: [
      95,
      (i) => {
        tone(i % 2 ? 118 : 128, 0, 0.13, 0.12, 'sawtooth', 134);
        if (i % 5 === 0) step(0.4, 1000, 0.3);
      },
    ],
  },
  skate: {
    v: 2.6,
    c: ['#19b8ac', '#06231f'],
    call: () => {
      step(0.6, 1700, 0.07);
      tone(300, 0.2, 0.09, 0.2, 'square', 120);
    },
    beat: [115, (i) => step(i % 8 ? 0.24 : 0.42, i % 8 ? 620 : 1300, 0.13)],
  },
  ski: {
    v: 2.3,
    c: ['#1d5f9e', '#ffffff'],
    call: () =>
      notes(
        [
          [523, 0],
          [784, 0.16],
          [659, 0.32],
          [1047, 0.48],
        ],
        0.2,
        0.1,
        'triangle',
      ),
    beat: [250, (i) => step(0.36, i % 2 ? 2700 : 2100, 0.24)],
  },
  horse: {
    v: 2.6,
    c: ['#8a3b1c', '#ffe0a8'],
    call: () =>
      [0, 0.1, 0.2, 0.3, 0.4, 0.5].forEach((t, k) =>
        tone(1000 - k * 90, t, 0.13, 0.12, 'sawtooth', 860 - k * 90),
      ),
    beat: [
      92,
      (i) => {
        if (i % 4 < 3) {
          step(0.45, 760, 0.045);
          tone(250, 0, 0.04, 0.12, 'square', 165);
        }
      },
    ],
  },
  jetski: {
    v: 2.4,
    c: ['#ff7a3c', '#3a1200'],
    call: () => tone(110, 0, 1, 0.15, 'sawtooth', 430),
    beat: [
      125,
      (i) => {
        tone(i % 2 ? 158 : 170, 0, 0.17, 0.1, 'sawtooth', 178);
        if (i % 5 === 0) step(0.4, 1100, 0.3);
      },
    ],
  },
  reindeer: {
    v: 2.4,
    c: ['#b01026', '#ffffff'],
    call: () =>
      [0, 0.24, 0.48].forEach((t) => {
        tone(165, t, 0.17, 0.24, 'sawtooth', 118);
        tone(330, t, 0.14, 0.07, 'triangle', 236);
      }),
    beat: [
      210,
      (i) => {
        for (const f of [3150, 4200, 5300]) tone(f, 0, 0.07, i % 4 ? 0.035 : 0.06, 'sine');
        step(0.2, 6500, 0.05);
      },
    ],
  },
  crawl: {
    v: 2.6,
    c: ['#ff8fb0', '#5a1030'],
    call: () => tone(640, 0, 0.2, 0.15, 'sine', 980),
    beat: [
      240,
      (i) => {
        step(0.3, 340, 0.07);
        if (i % 2 === 0)
          tone([1047, 1319, 1175, 1568, 1319, 1760, 1568, 1175][(i / 2) % 8], 0, 0.42, 0.12, 'sine');
        if (i % 8 === 7) [0, 0.05, 0.1].forEach((t) => tone(2200, t, 0.02, 0.06, 'square', 1700));
      },
    ],
  },
  catwalk: {
    v: 1.6,
    c: ['#1d1020', '#ffd36a'],
    call: () =>
      [0, 0.11, 0.3, 0.38, 0.6].forEach((t) => {
        tone(2100, t, 0.02, 0.12, 'square', 1400);
        tone(1500, t + 0.045, 0.02, 0.1, 'square', 900);
      }),
    beat: [
      465,
      (i) => {
        step(0.4, 2300, 0.03);
        if (i % 3 === 1) tone(1900, 0, 0.02, 0.08, 'square', 1300);
      },
    ],
  },
  chair: {
    v: 1.5,
    c: ['#1d5f9e', '#ffffff'],
    call: () => {
      step(0.42, 2600, 0.39);
      tone(700, 0.05, 0.5, 0.05, 'sine', 300);
    },
    beat: [
      85,
      (i) => {
        step(i % 4 ? 0.22 : 0.42, i % 4 ? 1900 : 900, 0.05);
        if (i % 9 === 0) step(0.5, 3200, 0.3);
      },
    ],
  },
  krathong: {
    v: 2.6,
    c: ['#1f6b3a', '#ffe27a'],
    call: () => ranat([587, 784, 880, 784, 1047]),
    beat: [380, (i) => tone([392, 440, 523, 587, 659, 587, 523, 440][i % 8], 0, 0.5, 0.13, 'triangle')],
  },
  naga: {
    v: 1.7,
    c: ['#0a5c3a', '#ffd91a'],
    call: () => {
      tone(150, 0, 1, 0.2, 'sawtooth', 62);
      step(0.9, 300, 0.4);
    },
    beat: [
      330,
      (i) => {
        step(0.5, 240 + 120 * Math.sin(i), 0.33);
        tone(i % 2 ? 74 : 62, 0, 0.28, 0.2, 'sine', 46);
      },
    ],
  },
  buffalo: {
    v: 2.2,
    c: ['#f2c14e', '#5a2d10'],
    call: () => tone(165, 0, 1, 0.22, 'sawtooth', 108),
    beat: [
      110,
      (i) => {
        if (i % 4 < 3) {
          step(0.55, 250, 0.08);
          tone(95, 0, 0.08, 0.2, 'sine', 60);
        }
      },
    ],
  },
  elephant: {
    v: 1.3,
    c: ['#1f6b3a', '#ffe27a'],
    call: () =>
      notes(
        [
          [420, 0, 800],
          [800, 0.22, 540],
        ],
        0.5,
        0.15,
        'sawtooth',
      ),
    beat: [
      300,
      () => {
        step(0.8, 110, 0.2);
        tone(78, 0, 0.2, 0.32, 'sine', 48);
      },
    ],
  },
  tuktuk: {
    v: 1.7,
    c: ['#c8006a', '#ffffff'],
    call: () =>
      [0, 0.2].forEach((t) => {
        tone(415, t, 0.14, 0.09, 'square');
        tone(523, t, 0.14, 0.09, 'square');
      }),
    beat: [72, (i) => tone(i % 2 ? 96 : 112, 0, 0.07, 0.17, 'square', 66)],
  },
  cart: {
    v: 3,
    c: ['#c91f3a', '#ffffff'],
    call: () =>
      notes(
        [
          [1250, 0],
          [1250, 0.24],
        ],
        0.12,
        0.1,
        'square',
      ),
    beat: [90, (i) => step(i % 3 ? 0.24 : 0.4, i % 3 ? 2500 : 1500, 0.045)],
  },
  duck: {
    v: 3.5,
    c: ['#ffe14a', '#0a4a66'],
    call: () => [0, 0.2, 0.4].forEach((t) => tone(640, t, 0.15, 0.15, 'sawtooth', 390)),
    beat: [
      430,
      (i) => {
        step(0.34, 1100, 0.26);
        if (i % 3 === 2) tone(620, 0, 0.14, 0.12, 'sawtooth', 390);
      },
    ],
  },
  carpet: {
    v: 2.5,
    c: ['#5a2a7a', '#ffd36a'],
    call: () =>
      notes(
        [
          [587, 0],
          [740, 0.09],
          [880, 0.18],
          [1175, 0.27],
        ],
        0.4,
        0.08,
        'sine',
      ),
    beat: [190, (i) => tone(MAQAM[i % 8] * (i % 16 > 7 ? 1.5 : 1), 0, 0.24, 0.11, 'triangle')],
  },
  snail: {
    v: 2.2,
    c: ['#ff8fb0', '#5a1030'],
    call: () => tone(420, 0, 0.6, 0.13, 'triangle', 130),
    beat: [
      400,
      (i) => {
        tone(i % 2 ? 230 : 150, 0, 0.24, 0.15, 'sine', i % 2 ? 135 : 270);
        step(0.2, 500, 0.12);
      },
    ],
  },
  rocket: {
    v: 4,
    c: ['#4a2bb0', '#9ff5e4'],
    call: () => {
      tone(80, 0, 1.1, 0.18, 'sawtooth', 430);
      step(0.8, 220, 0.4);
    },
    beat: [
      125,
      (i) => {
        step(0.5, 170, 0.34);
        if (i % 8 === 0) tone(1400, 0, 0.07, 0.07, 'sine');
      },
    ],
  },
  broom: {
    v: 3,
    c: ['#ff8a1c', '#2b1048'],
    call: () => {
      step(0.9, 1000, 0.39);
      tone(260, 0, 0.5, 0.07, 'sine', 820);
    },
    beat: [
      230,
      (i) => {
        step(0.34, 900 + 500 * Math.sin(i * 0.8), 0.36);
        if (i % 7 === 3) tone(440, 0, 0.7, 0.08, 'sine', i % 2 ? 330 : 540);
      },
    ],
  },
  dino: {
    v: 1.2,
    c: ['#3f6b1f', '#ffe9a0'],
    call: () => {
      tone(180, 0, 1, 0.24, 'sawtooth', 62);
      step(0.9, 300, 0.4);
    },
    beat: [
      300,
      () => {
        step(0.9, 90, 0.22);
        tone(70, 0, 0.22, 0.34, 'sine', 42);
      },
    ],
  },
  banana: {
    v: 4,
    c: ['#3f8a3a', '#fff6c8'],
    call: () => ranat([523, 587, 698, 784, 880]),
    beat: [
      118,
      (i) => {
        if (i % 3 < 2) {
          step(0.4, 620, 0.05);
          tone(210, 0, 0.04, 0.1, 'square', 140);
        }
      },
    ],
  },
};

/* recordings where a good free one exists, as [file, volume, speed]; anything missing or not loaded yet falls back to the synthesised set above */
const REAL = {
  run: { call: ['whistle', 0.5], once: 1, step: 0.33 },
  hurdles: { call: ['whistle', 0.5], once: 1, step: 0.33 },
  swim: { call: ['whistle', 0.5], once: 1, loop: ['water', 0.6] },
  sack: { call: ['whistle', 0.5], once: 1 },
  bike: { call: ['bell', 0.6] },
  boat: { loop: ['engine', 0.5, 0.92] },
  catwalk: { loop: ['runway', 0.8], also: 1 },
  crawl: { call: ['squeak', 0.7, 1.15], also: 1 },
  reindeer: {},
  krathong: { loop: ['water', 0.35], also: 1 },
  naga: { call: ['roar', 1.1, 0.85], loop: ['water', 0.5], also: 1 },
  skate: { loop: ['skate', 0.6] },
  horse: { call: ['neigh', 0.6] },
  buffalo: { call: ['moo', 0.7] },
  elephant: { call: ['trumpet', 0.7] },
  jetski: { loop: ['engine', 0.5, 1.25] },
  tuktuk: { call: ['horn', 0.5], loop: ['putt', 0.6] },
  duck: { call: ['squeak', 0.6], loop: ['water', 0.5] },
  carpet: { loop: ['oud', 0.6] },
  dino: { call: ['roar', 0.8] },
};

const SPORT_VOL = 0.75;
export const RACE_SOUNDS = [
  'whistle',
  'bell',
  'neigh',
  'moo',
  'trumpet',
  'squeak',
  'bark',
  'hens',
  'thunder',
  'step',
  'horn',
  'roar',
  'putt',
  'engine',
  'skate',
  'oud',
  'water',
  'runway',
];
/** The call of a sport. Some calls, like the whistle, are heard only once a race. */
export function callSport(sport, k, race) {
  const { call, once } = REAL[sport] || {};
  if (call && hasSound(call[0])) {
    if (!(once && race.called)) sample(call[0], call[1] * k * SPORT_VOL, false, call[2]);
    race.called = true;
  } else boosted(k * SPORT_VOL * 1.9, FX[sport].call);
}
/** One beat of moving; k fades it as the drum roll takes over. */
export function beatSport(sport, k, i) {
  const real = REAL[sport] || {};
  if (real.step && sample('step', real.step * k * SPORT_VOL, false, rnd(0.9, 1.15))) return;
  if (real.loop && hasSound(real.loop[0]) && !real.also) return;
  boosted(k * SPORT_VOL * FX[sport].v, () => FX[sport].beat[1](i));
}
let bed = null;
const MUSIC = ['runway', 'oud'];
/** The loop under a race; no sport stops it. */
export function playBed(sport, k) {
  const loop = REAL[sport]?.loop;
  if (!loop || !hasSound(loop[0])) {
    fadeOut(bed, 0.25);
    bed = null;
    return;
  }
  bed ??= sample(loop[0], 0, true, loop[2]);
  steer(bed, loop[1] * k * (MUSIC.includes(loop[0]) ? 1 : SPORT_VOL));
}
