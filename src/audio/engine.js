/* Synthesised and recorded sounds. A recording that is missing or not loaded yet falls back to a synthesised one. */
import { rnd } from '../lib/math.js';

const settings = { sound: true, volume: 1, rollGain: 1 };
let ac;

let noise;

let rollT;

let rollH = null;

let boost = 1;

/* raised only while a sport's own sounds are being made */
let master = null;

let limiter = null;

export const audio = () => {
  if (!settings.sound) return null;
  try {
    ac ??= new AudioContext();
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    if (!noise) {
      noise = ac.createBuffer(1, ac.sampleRate * 0.4, ac.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    return ac;
  } catch {
    return null;
  }
};

const volume = () => settings.volume;

const output = () => {
  if (!master) {
    master = ac.createGain();
    limiter = ac.createDynamicsCompressor();
    limiter.threshold.value = -4;
    limiter.knee.value = 0;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.12;
    limiter.connect(ac.destination);
    setVolume();
  }
  return master;
};

const setVolume = () => {
  if (!master) return;
  const v = volume();
  master.disconnect();
  master.connect(limiter);
  master.gain.setTargetAtTime(v > 1 ? v : v * v, ac.currentTime, 0.03);
};

const env = (vol, at, len) => {
  const g = ac.createGain();
  g.gain.setValueAtTime(vol * boost, at);
  g.gain.exponentialRampToValueAtTime(0.001, at + len);
  g.connect(output());
  return g;
};

export const hit = (vol, freq, len) => {
  if (!audio()) return;
  const s = ac.createBufferSource(),
    f = ac.createBiquadFilter();
  s.buffer = noise;
  f.type = 'bandpass';
  f.frequency.value = freq;
  s.connect(f).connect(env(vol, ac.currentTime, len));
  s.start();
  s.stop(ac.currentTime + len);
};

export const tone = (freq, at, len, vol = 0.12, type = 'sawtooth', to) => {
  if (!audio()) return;
  const t = ac.currentTime + at,
    o = ac.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  const f = ac.createBiquadFilter();
  f.frequency.value = 2400;
  o.connect(f).connect(env(vol, t, len));
  o.start(t);
  o.stop(t + len);
};

/* recorded sounds in snd/ (credits on the menu); each falls back to a synthesised one until it has loaded */
const SND = {};

/* a dropped connection is tried again; a missing file is not */
const grab = async (u, n = 5) => {
  for (;;)
    try {
      return await fetch(u);
    } catch (e) {
      if (!--n) throw e;
      await new Promise((f) => setTimeout(f, 400 + Math.random() * 900));
    }
};

/* seconds of the seamless part of each looping recording; .1 s of padding sits on both sides */
const LOOPS = {
  gallop: 3.35,
  putt: 4.75,
  engine: 5.75,
  skate: 3.05,
  oud: 19.75,
  water: 8.5512,
  runway: 14.8837,
};

export const sample = (k, vol, loop, rate = 1) => {
  if (!SND[k] || !audio()) return null;
  const n = ac.createBufferSource(),
    g = ac.createGain();
  n.buffer = SND[k];
  n.loop = !!loop;
  n.playbackRate.value = rate;
  if (LOOPS[k]) {
    n.loopStart = 0.1;
    n.loopEnd = 0.1 + LOOPS[k];
  }
  g.gain.value = vol;
  n.connect(g).connect(output());
  n.start();
  return { n, g };
};

export const fadeOut = (h, t) => {
  if (!h) return;
  const now = ac.currentTime;
  h.g.gain.cancelScheduledValues(now);
  h.g.gain.setTargetAtTime(0, now, t / 3);
  h.n.stop(now + t + 0.05);
};
export const hasSound = (name) => !!SND[name];
/** Play fn louder: evens out the synthesised sounds of the sports. */
export const boosted = (k, fn) => {
  boost = k;
  try {
    fn();
  } finally {
    boost = 1;
  }
};
export function configure(change) {
  const was = settings.sound;
  Object.assign(settings, change);
  setVolume();
  if (was && !settings.sound) {
    roll(0);
    clap(false);
    setTimeout(() => settings.sound || ac?.suspend(), 250);
  }
}
/** Steer the volume of a playing loop. */
export const steer = (handle, vol) => handle?.g.gain.setTargetAtTime(vol, ac.currentTime, 0.1);
const FILES = { roll: 'roll.wav' };
export function loadSounds(names) {
  for (const k of names) {
    if (SND[k]) continue;
    grab(`${import.meta.env.BASE_URL}snd/${FILES[k] || k + '.mp3'}`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
      .then((data) => new OfflineAudioContext(1, 1, 44100).decodeAudioData(data))
      .then((buffer) => (SND[k] = buffer))
      .catch(() => {}); // the synthesised sound plays instead
  }
}
/* drum roll: louder and a touch faster as v rises; 0 stops it */
export const roll = (v) => {
  clearInterval(rollT);
  if (!v) {
    fadeOut(rollH, 0.09);
    rollH = null;
    return;
  }
  if (SND.roll && audio()) {
    rollH ??= sample('roll', 0, true);
    const now = ac.currentTime;
    rollH.g.gain.setTargetAtTime(Math.min(0.55, 0.05 + v * 0.8) * settings.rollGain, now, 0.09);
    rollH.n.playbackRate.setTargetAtTime(1 + v * 0.16, now, 0.12);
    return;
  }
  rollT = setInterval(() => hit(v * 0.45 * (0.7 + Math.random() * 0.6), 260, 0.09), 55);
};

export const tada = () => {
  hit(0.9, 3000, 0.4);
  [
    [392, 0, 0.18],
    [392, 0.18, 0.12],
    [523, 0.32, 1.3],
    [659, 0.32, 1.3],
    [784, 0.32, 1.3],
    [1047, 0.32, 1.3],
  ].forEach(([f, a, l]) => tone(f, a, l, 0.1));
};

export const womp = () => {
  [
    [311, 0.15],
    [294, 0.47],
    [277, 0.79],
  ].forEach(([f, a]) => tone(f, a, 0.3, 0.16));
  tone(262, 1.11, 1.1, 0.18, 'sawtooth', 190);
};

/* the covering being dragged: a thud as they take the strain, then paper scraping for as long as it moves; back = slipping the wrong way */
export const scrape = (ms, back, pow = 1) => {
  if (!audio()) return;
  const t = ac.currentTime,
    len = Math.max(0.22, Math.min(1.1, ms / 1000)),
    n = ac.createBufferSource(),
    f = ac.createBiquadFilter(),
    g = ac.createGain();
  n.buffer = noise;
  n.loop = true;
  f.type = 'bandpass';
  f.Q.value = 0.8;
  f.frequency.setValueAtTime(back ? 900 : 520, t);
  f.frequency.exponentialRampToValueAtTime(back ? 380 : 2100, t + len);
  g.gain.setValueAtTime(0.001, t);
  g.gain.exponentialRampToValueAtTime(0.62 * pow, t + 0.03);
  g.gain.setValueAtTime(0.62 * pow, t + len * 0.55);
  g.gain.exponentialRampToValueAtTime(0.001, t + len);
  n.connect(f).connect(g).connect(output());
  n.start(t);
  n.stop(t + len + 0.02);
  tone(back ? 120 : 170, 0, 0.2, 0.5 * pow, 'triangle', back ? 85 : 70);
  hit(1.3 * pow, back ? 180 : 260, 0.16);
};

export const whoosh = () => {
  hit(0.9, 1200, 0.3);
  tone(300, 0, 0.25, 0.08, 'sine', 1400);
};
let clapT = null;
/** Applause from many short bursts of noise. */
export const clap = (on) => {
  clearInterval(clapT);
  if (on) clapT = setInterval(() => hit(rnd(0.08, 0.2), rnd(900, 2300), 0.05), 38);
};
