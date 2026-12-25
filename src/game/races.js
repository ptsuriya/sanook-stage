/* The races as a series: who is still in, which prizes are left, and which sport comes next. */
import { clamp01 } from '../lib/math.js';
import { shuffle } from '../lib/random.js';
import { SPORTS, STEPS } from '../race/sports.js';

export const stillRacing = (state) => state.faces.filter((f) => !state.winners.some((w) => w.fid === f.id));
export const numberOf = (state, id) => state.faces.findIndex((f) => f.id === id) + 1;
export const lastOneLeft = (state) => state.winners.length > 0 && stillRacing(state).length === 1;
export const prizesLeft = (state) =>
  state.prizes
    .filter((p) => p.name.trim())
    .map((p) => ({
      name: p.name.trim(),
      n: p.qty - state.winners.filter((w) => w.prize === p.name.trim()).length,
    }))
    .filter((p) => p.n > 0);
export function addWinner(state, face, prize) {
  const { id: fid, name, img, art, text, head, round } = face;
  return {
    winners: [
      ...state.winners,
      { fid, no: numberOf(state, fid), name: name.trim(), img, art, text, head, round, prize },
    ],
  };
}
export const returnWinner = (state, i) => ({ winners: state.winners.filter((_, k) => k !== i) });
/**
 * The plain sports come first, then stranger and stranger ones, and the plainer sports close the event.
 * The order inside each step is random. Every sport is used once before any comes back.
 */
export function dealSports(state) {
  const left = state.sports.filter((k) => SPORTS[k]);
  if (left.length) return { sports: left };
  const sports = state.sportRound
    ? shuffle(STEPS.flat())
    : STEPS.flatMap((step) => shuffle([...step])).reverse();
  if (sports.at(-1) === state.lastSport) sports.unshift(sports.pop());
  return { sports, sportRound: state.sportRound + 1 };
}
export const spendSport = (state) => ({ sports: state.sports.slice(0, -1), lastSport: state.sports.at(-1) });
/** 0 in the first two races, 1 from the eighth on: scales the chance of odd happenings other than fire. */
export const strangeness = (state) => clamp01((state.winners.length - 1) / 6);
/** What the race scene needs to know about a person. */
export function entrantOf(state, face) {
  const no = numberOf(state, face.id);
  return { f: face, no, label: face.name.trim() || `หมายเลข ${no}` };
}
