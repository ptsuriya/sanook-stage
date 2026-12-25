/*
 * How the picture is finally shown. It is picked apart from the pull, so the two mix freely, and never depends on
 * who or what is inside. Out of 17 cards 14 are plain, 2 are tricks and 1 is a fall, never two specials in a row.
 */
import { any } from '../lib/math.js';
import { shuffle } from '../lib/random.js';

export const FLAIR = { spin: 1150, bounce: 1150, zoom: 1150 };
const TRICKS = [...Object.keys(FLAIR), 'doors', 'rip'];
const GLASS = ['steam', 'dust', 'smoke'];
const GLASS_PER_ROUND = 4;
let tricks = [];
let deck = [];
let last = '';
const isSpecial = (ending) => ending !== 'clear';
export function dealEndings() {
  if (tricks.length < 2) tricks = shuffle([...TRICKS]);
  const cards = [
    ...Array(14).fill('clear'),
    ...tricks.splice(0, 2),
    Math.random() < 0.3 ? 'fallBoth' : 'fall',
  ];
  const crowded = () => cards.some((v, i) => i && isSpecial(v) && isSpecial(cards[i - 1]));
  const followsSpecial = () => isSpecial(cards.at(-1)) && isSpecial(last);
  for (let k = 0; k < 200; k++) {
    shuffle(cards);
    if (!crowded() && !followsSpecial()) break;
  }
  return cards;
}
const between = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
/** Four gags come once a round, each at least three boxes from the others: [after how many boxes, which]. */
export function planGags(opened, total) {
  const gags = [];
  const add = (name, lo, hi) => {
    let at = lo;
    for (let k = 0; k < 200; k++) {
      at = between(lo, Math.max(lo, hi));
      if (gags.every(([other]) => Math.abs(other - at) >= 3)) break;
    }
    gags.push([at, name]);
  };
  // the endless sheet is always reached, also in a small round
  add('long', Math.max(Math.min(3, total - 2), opened), Math.min(23, total - 2));
  add('santa', 4, 21);
  add('brush', 3, 23);
  add('snow', 3, 23);
  return gags;
}
/** Returns [ending, show]: show is what has to be remembered with the game. */
export function pickEnding(show, { opened, total, exchange }) {
  const done = (ending, next = show) => {
    last = ending;
    return [ending, next];
  };
  if (!exchange) return done(nextCard());
  const gags = show.gags ?? planGags(opened, total);
  const next = { ...show, gags };
  if (opened < total - 1) {
    const due = gags.find(([at]) => opened >= at);
    if (due) return done(due[1], { ...next, gags: gags.filter((g) => g !== due) });
  }
  const used = show.glass || {};
  const rest = GLASS_PER_ROUND - GLASS.reduce((n, k) => n + (used[k] || 0), 0);
  if (rest > 0 && Math.random() < rest / Math.max(1, total - opened)) {
    const least = Math.min(...GLASS.map((k) => used[k] || 0));
    const kind = any(GLASS.filter((k) => (used[k] || 0) === least));
    next.glass = { ...used, [kind]: least + 1 };
    if (kind !== 'steam') return done(kind, next);
    next.tool = { cloth: 'squeegee', squeegee: 'cloth' }[show.tool] || any(['cloth', 'squeegee']);
    return done(next.tool, next);
  }
  return done(nextCard(), next);
}
function nextCard() {
  if (!deck.length) deck = dealEndings();
  return deck.pop();
}
