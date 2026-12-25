/*
 * Finishing order is a plain shuffle, so everyone has the same chance. The story on the way there is separate:
 * early leaders, surges from the pack, fire, and odd happenings.
 */
import { rnd } from '../lib/math.js';
import { shuffle } from '../lib/random.js';
import { pathOf, posAt } from './path.js';

/* odd happenings: seconds, caption. Dealt like cards so none comes back before the rest have been seen; about two races in five get one */
export const ODDS = {
  ufo: [3.8, 'โดนดูด!'],
  bolt: [2.6, 'ฟ้าผ่า!'],
  dog: [4.2, 'หมาไล่!'],
  giant: [3.8, 'ตัวโต!'],
  sleep: [2.8, 'หลับ!'],
  wrong: [2.4, 'ผิดทาง!'],
  peel: [3.6, 'ระวังลื่น!'],
  hens: [4.2, 'ฝูงไก่!'],
  twister: [4, 'พายุ!'],
  meteor: [4.6, 'อุกกาบาต!'],
  volcano: [5, 'ภูเขาไฟระเบิด!'],
};

/* these happen to the whole field, not to one person; in the last two smoke hides the race for a moment */
export const CROWD = ['peel', 'hens', 'twister', 'meteor', 'volcano'];

const MILD = ['sleep', 'wrong', 'peel', 'dog', 'hens'];
/** Odd happenings are dealt like cards, so none comes back before the rest have been seen. */
export function createOddDeck() {
  let deck = [];
  let last = '';
  return (mild, can = () => true) => {
    const ok = (k) => k !== last && can(k) && (!mild || MILD.includes(k));
    if (!deck.some(ok)) deck = shuffle(Object.keys(ODDS));
    last = deck.splice(deck.findIndex(ok), 1)[0];
    return last;
  };
}
/** More than half of the races have fire, but never more than two in a row, with or without. */
export function fireLuck(streak, roll = Math.random()) {
  if (streak >= 2) return 1;
  return streak <= -2 ? roll * 0.55 : roll;
}
export const nextStreak = (streak, fire) => (fire ? Math.max(0, streak) + 1 : Math.min(0, streak) - 1);

function setFinishTimes(order) {
  let T = rnd(13, 17);
  order.forEach((r, i) => {
    Object.assign(r, { T, surge: [], live: null, hold: null, burn: null, fly: null, ram: null });
    Object.assign(r, { home: r.toLane ?? r.lane, toLane: null, hitAt: -1e9, fast: 0, pp: 0 });
    r.lane = r.home;
    T += i ? rnd(0.08, 0.5) : rnd(0.12, 0.4);
  });
}
/** Who leads when. A surge is [how far ahead, at what part of the race, how long]. Returns the pack. */
function tellStory(order) {
  const [win] = order;
  const rest = shuffle(order.slice(1));
  const story = Math.random();
  const leaders = rest.splice(0, story < 0.5 ? 3 : 2);
  const late = order.slice(1, 5).find((r) => !leaders.includes(r));
  leaders.forEach((r) => r.surge.push([rnd(0.1, 0.15), rnd(0.4, 0.52), rnd(0.24, 0.3)]));
  if (story < 0.5)
    win.surge.push([-rnd(0.07, 0.12), rnd(0.45, 0.58), rnd(0.2, 0.25)]); // from behind
  else {
    win.surge.push([rnd(0.1, 0.14), rnd(0.36, 0.46), rnd(0.2, 0.26)]); // leads
    if (story < 0.8) win.surge.push([-rnd(0.05, 0.07), rnd(0.76, 0.8), 0.075]); // passed late, then back in front
  }
  late?.surge.push([-rnd(0.05, 0.09), 0.4, 0.2], [rnd(0.05, 0.075), rnd(0.77, 0.83), 0.085]);
  const pack = rest.filter((r) => r !== late);
  for (const r of pack.slice(0, Math.min(6, Math.ceil(order.length / 4))))
    r.surge.push([-rnd(0.03, 0.07), rnd(0.2, 0.3), 0.14], [rnd(0.13, 0.19), rnd(0.4, 0.72), rnd(0.08, 0.11)]);
  return pack;
}
/** Dead last, then catches fire and burns through the whole field. */
function fireFromLast(win) {
  win.surge = [[-rnd(0.24, 0.28), rnd(0.56, 0.6), 0.24]];
  win.burn = [rnd(0.62, 0.68), 1];
}
/** A burning rival rams the winner, who is thrown over the line. */
function blastWinner(win, pack) {
  const rival = pack.reduce((a, o) => (o.T < a.T ? o : a));
  win.surge = [[-rnd(0.1, 0.12), 0.84, 0.075]];
  rival.burn = [0.62, 0.97];
  const touch = findTouch(win, rival);
  if (touch) {
    win.fly = [touch, 0.992];
    rival.ram = win;
    return 'blast';
  }
  rival.surge = [
    [-0.1, 0.4, 0.13],
    [0.2, 0.66, 0.11],
  ];
  rival.burn = [0.5, 0.74];
  return 'fire';
}
/** The part of the race at which the rival catches the winner, trying stronger and stronger surges. */
function findTouch(win, rival) {
  for (let push = 0.1; push < 1.2; push += 0.03) {
    rival.surge = [
      [-0.16, 0.6, 0.12],
      [push, 0.86, 0.09],
    ];
    if (posAt(rival, 0.7 * win.T) >= posAt(win, 0.7 * win.T) - 0.03) continue;
    for (let a = 0.74; a < 0.88; a += 0.002)
      if (posAt(rival, a * win.T) >= posAt(win, a * win.T) - 0.012) return a;
  }
  return 0;
}
/** Someone burns bright mid-race, scattering the pack, and fades. */
function fireInPack(pack) {
  const r = pack.at(-1);
  const c = rnd(0.5, 0.66);
  r.surge = [
    [-rnd(0.09, 0.13), c - 0.26, 0.13],
    [rnd(0.17, 0.22), c, 0.11],
  ];
  r.burn = [c - 0.2, c + 0.06];
}
/** 12% from last place, 13% thrown over the line, 30% just mayhem; a small field has only the first kind. */
function lightFire(win, pack, luck) {
  if (luck < (pack.length ? 0.12 : 0.55)) {
    fireFromLast(win);
    return 'fireLast';
  }
  if (luck < 0.25 && pack.length) return blastWinner(win, pack);
  if (luck < 0.55 && pack.length) {
    fireInPack(pack);
    return 'fire';
  }
  return 'plain';
}
function planOddity(run, win, k) {
  const n = run.length;
  const at = win.T * rnd(0.3, 0.42);
  const dur = ODDS[k][0];
  const by = [...run].sort((a, b) => posAt(b, at) - posAt(a, at));
  const pick = (a, b) => by[Math.min(n - 1, Math.floor(rnd(a, b)))];
  const mid = (at + dur * 0.55) / win.T;
  const range = { sleep: [0, 2], wrong: [0, 2], dog: [n * 0.4, n * 0.6], giant: [2, 6] }[k] || [1, 8];
  const who = pick(...range);
  const odd = { k, at, dur, who };
  if (k === 'sleep' || k === 'wrong') who.hold = [at, dur * 0.9];
  if (k === 'bolt') who.hold = [at + dur * 0.4, 0.7];
  if (k === 'ufo' || k === 'dog' || k === 'bolt') who.surge.push([rnd(0.09, 0.13), mid + 0.08, 0.1]);
  if (k === 'meteor' || k === 'volcano') {
    // places change behind the smoke
    const m = (at + dur * 0.5) / win.T;
    shuffle(by.slice(0, 4))
      .slice(0, 2)
      .forEach((r) => r.surge.push([-rnd(0.06, 0.09), m + 0.06, 0.12]));
    shuffle(by.slice(4, 14))
      .slice(0, 4)
      .forEach((r) => r.surge.push([rnd(0.07, 0.11), m + 0.06, 0.11]));
  }
  if (k === 'hens') odd.p = posAt(by[Math.min(2, n - 1)], at + dur * 0.45);
  if (k === 'peel')
    odd.peels = by
      .slice(1, 14)
      .filter((_, i) => i % 2 || n < 5)
      .map((r) => ({ p: posAt(r, at + rnd(0.3, dur * 0.8)), lane: r.lane }));
  return odd;
}
/** A planner remembers earlier races, so that fire and odd happenings are spread out over the event. */
export function createPlanner() {
  const nextOdd = createOddDeck();
  let streak = 0; // races in a row with fire, or below zero without
  /** strange scales odd happenings 0..1, can(k) says whether one suits the sport. */
  return (run, strange = 1, can = () => true) => {
    const order = shuffle([...run]);
    const [win] = order;
    setFinishTimes(order);
    const pack = tellStory(order);
    const tale = run.length < 2 ? 'plain' : lightFire(win, pack, fireLuck(streak));
    streak = nextStreak(streak, tale !== 'plain');
    let odd = null;
    if (tale === 'plain' && run.length > 1 && Math.random() < 0.9 * strange)
      odd = planOddity(run, win, nextOdd(strange < 0.6, can));
    run.forEach((r) => (r.live = pathOf(r)));
    return { win, order, tale, odd };
  };
}
