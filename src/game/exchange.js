/* Gift exchange: every box holds one person. Whoever comes out of a box draws next, and the first person comes out last. */
import { NO_NAME } from './defaults.js';
import { dice, shuffle } from '../lib/random.js';

const box = (face, number, skin = number) => ({
  person: true,
  box: number,
  skin,
  fid: face.id,
  name: face.name.trim(),
  img: face.img,
  art: face.art,
  text: face.text,
  head: face.head,
  round: face.round,
  open: false,
});
const isOpen = (plate) => plate.open;
export const personOf = (state, id) =>
  state.faces.find((f) => f.id === id) || state.plates.find((p) => p.fid === id);
export const hasDrawn = (state, id) => state.plates.some((p) => p.open && p.by === id);
/** Without a name, a person goes by the number of the box they came out of, the only number on screen. */
export function callName(state, id) {
  const name = personOf(state, id)?.name?.trim();
  if (name) return name;
  if (id === state.turn.starter) return 'คนแรก';
  const plate = state.plates.find((p) => p.open && p.fid === id);
  return plate ? `หมายเลข ${plate.box + 1}` : NO_NAME;
}
/** People go into boxes at random. With keep, opened boxes stay and only the closed ones are dealt again. */
export function dealBoxes(state, keep = false) {
  const old = keep ? state.plates : [];
  const out = new Set(old.filter(isOpen).map((p) => p.fid));
  const waiting = shuffle(state.faces.filter((f) => !out.has(f.id)));
  const plates = [];
  for (const plate of old) {
    if (plate.open) plates.push(plate);
    else if (waiting.length) plates.push(box(waiting.pop(), plate.box, plate.skin));
  }
  const used = new Set(plates.map((p) => p.box));
  let number = 0;
  for (const face of waiting) {
    while (used.has(number)) number++;
    used.add(number);
    plates.push(box(face, number));
  }
  if (!plates.some(isOpen)) {
    const order = plates.map((p) => p.box).sort((a, b) => a - b);
    plates.forEach((p) => (p.box = order.indexOf(p.box)));
  }
  const turn = keep ? { ...state.turn } : {};
  if (!state.faces.some((f) => f.id === turn.now)) turn.now = null;
  return { plates, turn, show: keep ? state.show : {} };
}
/** Everybody who may be drawn as the first (or next) person: those who have not drawn yet. */
export const starters = (state) => state.faces.filter((f) => !hasDrawn(state, f.id));
export const start = (state, id) => ({ turn: { ...state.turn, starter: id, now: id } });
/**
 * Called when box i is chosen. If the first person is inside while others are still waiting, they trade places
 * with a random closed box, so the chain reaches everyone before it closes.
 */
export function settleBox(state, i) {
  const { plates, turn } = state;
  const chosen = plates[i];
  if (chosen.fid !== turn.starter || turn.now === turn.starter) return plates;
  const others = plates.map((_, j) => j).filter((j) => j !== i && !plates[j].open);
  if (!others.length) return plates;
  const j = others[dice(others.length)];
  const other = plates[j];
  return plates.map((p, k) => {
    if (k === i) return { ...other, box: chosen.box, skin: chosen.skin };
    if (k === j) return { ...chosen, box: other.box, skin: other.skin };
    return p;
  });
}
/** True when somebody drew themself while other boxes are still closed: the box is put back. */
export const drewThemself = (state, i) =>
  state.plates[i].fid === state.turn.now && state.plates.some((p, j) => j !== i && !p.open);
export function openBox(state, i) {
  const n = state.plates.filter(isOpen).length + 1;
  const plates = state.plates.map((p, k) => (k === i ? { ...p, open: true, by: state.turn.now, n } : p));
  const next = plates[i].fid;
  return { plates, turn: { ...state.turn, now: hasDrawn({ plates }, next) ? null : next } };
}
/** Closed boxes trade places. Who is inside is shuffled; colours are dealt apart, so most places look different. */
export function mixBoxes(state) {
  const at = state.plates.map((_, i) => i).filter((i) => !state.plates[i].open);
  if (at.length < 2) return state.plates;
  const old = at.map((i) => state.plates[i]);
  let mixed = shuffle([...old]);
  if (mixed.every((p, k) => p === old[k])) mixed = [...old.slice(1), old[0]];
  const numbers = old.map((p) => p.box).sort((a, b) => a - b);
  const skins = differentSkins(old.map((p) => p.skin));
  const plates = [...state.plates];
  at.forEach((i, k) => (plates[i] = { ...mixed[k], box: numbers[k], skin: skins[k] }));
  return plates;
}
function differentSkins(was) {
  let best = was;
  let fewest = Infinity;
  for (let n = 0; n < 200 && fewest; n++) {
    const dealt = shuffle([...was]);
    const same = dealt.filter((v, k) => v === was[k]).length;
    if (same < fewest) [fewest, best] = [same, dealt];
  }
  return best;
}
/** Luck picks a closed box; every closed box is equally likely. */
export function luckyBox(state) {
  const closed = state.plates.map((_, i) => i).filter((i) => !state.plates[i].open);
  return closed.length ? closed[dice(closed.length)] : -1;
}
export const exchangeResults = (state) =>
  [...state.plates]
    .sort((a, b) => a.n - b.n)
    .map((p, i) => `${i + 1}. ${callName(state, p.by)} จับได้ ${callName(state, p.fid)}`)
    .join('\n');
