import { describe, expect, it } from 'vitest';
import * as rules from '../src/game/exchange.js';

const game = (n) => {
  const faces = Array.from({ length: n }, (_, i) => ({ id: `p${i}`, name: `P${i}`, art: i }));
  const state = { faces, plates: [], turn: {}, show: {} };
  return { ...state, ...rules.dealBoxes(state) };
};
const closedOnes = (s) => s.plates.map((_, i) => i).filter((i) => !s.plates[i].open);
const step = (state, i) => {
  const s = { ...state, plates: rules.settleBox(state, i) };
  return rules.drewThemself(s, i) ? { ...s, ...rules.dealBoxes(s, true) } : { ...s, ...rules.openBox(s, i) };
};
/** Plays a whole round, always choosing the box that choose() returns. */
function play(n, choose = (closed) => closed[Math.floor(Math.random() * closed.length)]) {
  let s = game(n);
  s = { ...s, ...rules.start(s, s.faces[0].id) };
  let steps = 0;
  while (closedOnes(s).length && steps++ < 1000) {
    expect(s.turn.now).toBeTruthy();
    s = step(s, choose(closedOnes(s)));
  }
  return s;
}

describe('dealing', () => {
  it('puts every person in exactly one box, numbered from 0', () => {
    const { faces, plates } = game(28);
    expect(new Set(plates.map((p) => p.fid)).size).toBe(28);
    expect(plates.map((p) => p.box)).toEqual(faces.map((_, i) => i));
  });
  it('gives everybody the same chance of being in the first box', () => {
    const counts = {};
    for (let i = 0; i < 12000; i++) {
      const { fid } = game(6).plates[0];
      counts[fid] = (counts[fid] || 0) + 1;
    }
    for (const n of Object.values(counts)) expect(Math.abs(n - 2000)).toBeLessThan(230);
  });
  it('keeps opened boxes when somebody is added or removed', () => {
    let s = game(6);
    s = { ...s, ...rules.start(s, 'p0') };
    while (!s.plates.some((p) => p.open)) s = step(s, 0);
    const opened = s.plates.find((p) => p.open);
    const removed = s.faces.find((f) => f.id !== opened.fid && f.id !== 'p0');
    const faces = [...s.faces.filter((f) => f !== removed), { id: 'new', name: 'New' }];
    s = { ...s, faces, ...rules.dealBoxes({ ...s, faces }, true) };
    expect(s.plates).toContain(opened);
    expect(s.plates.map((p) => p.fid).sort()).toEqual(faces.map((f) => f.id).sort());
    expect(new Set(s.plates.map((p) => p.box)).size).toBe(6);
  });
});

describe('the chain', () => {
  it.each([2, 3, 5, 28])('reaches all of %i people, and the first person comes out last', (n) => {
    for (let round = 0; round < 40; round++) {
      const opened = play(n).plates.sort((a, b) => a.n - b.n);
      expect(new Set(opened.map((p) => p.fid)).size).toBe(n);
      expect(new Set(opened.map((p) => p.by)).size).toBe(n);
      expect(opened.at(-1).fid).toBe('p0');
      opened.slice(1).forEach((p, i) => expect(p.by).toBe(opened[i].fid));
      opened.forEach((p) => expect(p.by).not.toBe(p.fid));
    }
  });
  it('does not depend on which boxes are chosen', () => {
    const s = play(10, (closed) => closed[0]);
    expect(s.plates.every((p) => p.open)).toBe(true);
  });
  it('lists the results in the order of opening', () => {
    const lines = rules.exchangeResults(play(4)).split('\n');
    expect(lines).toHaveLength(4);
    expect(lines[0]).toMatch(/^1\. P0 จับได้ P/);
    expect(lines[3]).toMatch(/จับได้ P0$/);
  });
});

describe('mixing and luck', () => {
  it('moves only closed boxes, and keeps the numbers in their places', () => {
    let s = game(8);
    s = { ...s, ...rules.start(s, 'p0') };
    while (!s.plates.some((p) => p.open)) s = step(s, 2);
    const mixed = rules.mixBoxes(s);
    s.plates.forEach((p, i) => {
      expect(mixed[i].box).toBe(p.box);
      if (p.open) expect(mixed[i]).toBe(p);
    });
    expect(mixed.map((p) => p.fid).sort()).toEqual(s.plates.map((p) => p.fid).sort());
    expect(mixed.some((p, i) => p.fid !== s.plates[i].fid)).toBe(true);
  });
  it('luck picks every closed box equally often, and never an opened one', () => {
    const s = game(5);
    s.plates[1].open = true;
    const counts = Array(5).fill(0);
    for (let i = 0; i < 8000; i++) counts[rules.luckyBox(s)]++;
    expect(counts[1]).toBe(0);
    [0, 2, 3, 4].forEach((i) => expect(Math.abs(counts[i] - 2000)).toBeLessThan(230));
  });
});
