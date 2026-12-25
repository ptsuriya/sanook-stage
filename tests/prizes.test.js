import { describe, expect, it } from 'vitest';
import { dealPrizes, openPlate, plateTotal } from '../src/game/prizes.js';

const people = (n) => Array.from({ length: n }, (_, i) => ({ id: `p${i}`, name: `P${i}`, art: i }));
const game = (n, prizes, repeat = false) => {
  const state = { faces: people(n), prizes, repeat, dud: 'ว่าง', plates: [], show: {} };
  return { ...state, ...dealPrizes(state) };
};
const tally = (s) => {
  const counts = {};
  for (const { prize } of s.plates) counts[prize.name] = (counts[prize.name] || 0) + 1;
  return counts;
};

describe('prize plates', () => {
  it('hides every prize once and fills the rest with blanks', () => {
    const s = game(6, [
      { name: 'A', qty: 2 },
      { name: 'B', qty: 1 },
      { name: ' ', qty: 9 },
    ]);
    expect(tally(s)).toEqual({ A: 2, B: 1, ว่าง: 3 });
    expect(s.plates.filter((p) => p.prize.dud)).toHaveLength(3);
  });
  it('uses people again when there are more prizes, if asked to', () => {
    const prizes = [{ name: 'A', qty: 7 }];
    expect(game(3, prizes).plates).toHaveLength(3);
    const s = game(3, prizes, true);
    expect(s.plates).toHaveLength(plateTotal(s));
    expect(tally(s)).toEqual({ A: 7 });
  });
  it('keeps opened plates, and does not give their prize again', () => {
    let s = game(5, [{ name: 'A', qty: 1 }]);
    const i = s.plates.findIndex((p) => p.prize.name === 'A');
    s = { ...s, ...openPlate(s, i) };
    const opened = s.plates[i];
    s = { ...s, faces: people(8) };
    s = { ...s, ...dealPrizes(s, true) };
    expect(s.plates).toContain(opened);
    expect(s.plates).toHaveLength(8);
    expect(tally(s)).toEqual({ A: 1, ว่าง: 7 });
  });
  it('gives every plate the same chance of the prize', () => {
    const counts = {};
    for (let k = 0; k < 10000; k++) {
      const { fid } = game(5, [{ name: 'A', qty: 1 }]).plates.find((p) => p.prize.name === 'A');
      counts[fid] = (counts[fid] || 0) + 1;
    }
    for (const n of Object.values(counts)) expect(Math.abs(n - 2000)).toBeLessThan(230);
  });
});
