/* Prize plates: every plate hides a prize, or nothing when there are fewer prizes than plates. */
import { shuffle } from '../lib/random.js';

const cleanPrizes = (state) => state.prizes.filter((p) => p.name.trim() && p.qty > 0);
export const prizeTotal = (state) => cleanPrizes(state).reduce((n, p) => n + p.qty, 0);
export const plateTotal = (state) => {
  const people = state.faces.length;
  return people && state.repeat ? Math.max(people, prizeTotal(state)) : people;
};
const takeWhere = (list, test) => {
  const k = list.findIndex(test);
  return k < 0 ? null : list.splice(k, 1)[0];
};
/** Prizes go behind plates at random. With keep, opened plates stay with what they gave. */
export function dealPrizes(state, keep = false) {
  const pool = cleanPrizes(state).flatMap((p) =>
    Array.from({ length: p.qty }, () => ({ name: p.name.trim() })),
  );
  const faces = [...state.faces];
  const slots = [];
  const closed = () => slots.filter((s) => !s.done).length;
  const old = keep ? state.plates : [];
  for (const plate of old.filter((p) => p.open)) {
    takeWhere(faces, (f) => f.id === plate.fid);
    if (!plate.prize.dud) takeWhere(pool, (q) => q.name === plate.prize.name);
  }
  for (const plate of old) {
    if (plate.open) slots.push({ done: plate });
    else {
      const face = takeWhere(faces, (f) => f.id === plate.fid);
      if (face) slots.push({ face });
    }
  }
  slots.push(...shuffle(faces).map((face) => ({ face })));
  while (state.repeat && state.faces.length && closed() < pool.length)
    slots.push(
      ...shuffle([...state.faces])
        .slice(0, pool.length - closed())
        .map((face) => ({ face })),
    );
  const count = closed();
  const gifts = shuffle(pool).slice(0, count);
  while (gifts.length < count) gifts.push({ name: state.dud.trim() || 'ป้ายเปล่า', dud: true });
  shuffle(gifts);
  const plates = slots.map(({ done, face }) =>
    done
      ? done
      : {
          fid: face.id,
          name: face.name.trim(),
          img: face.img,
          art: face.art,
          text: face.text,
          prize: gifts.pop(),
          open: false,
        },
  );
  return { plates, show: keep ? state.show : {} };
}
export const openPlate = (state, i) => ({
  plates: state.plates.map((p, k) => (k === i ? { ...p, open: true } : p)),
});
export const prizeResults = (state) =>
  state.plates.map((p, i) => `${i + 1}. ${p.name || `ป้าย ${i + 1}`}: ${p.prize.name}`).join('\n');
