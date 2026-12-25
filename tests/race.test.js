import { describe, expect, it } from 'vitest';
import { addWinner, dealSports, lastOneLeft, spendSport, stillRacing } from '../src/game/races.js';
import { posAt } from '../src/race/path.js';
import { createOddDeck, createPlanner, fireLuck, nextStreak } from '../src/race/plan.js';
import { SPORTS, STEPS } from '../src/race/sports.js';

const runners = (n) =>
  Array.from({ length: n }, (_, i) => ({
    no: i + 1,
    lane: i / Math.max(1, n - 1),
    col: 0,
    w: [1, 2, 3].map(() => [0.8, Math.random() * 6]),
  }));

describe('the order of finish', () => {
  it('gives everybody the same chance to win, whatever happens on the way', () => {
    const plan = createPlanner();
    const counts = Array(5).fill(0);
    for (let i = 0; i < 4000; i++) counts[plan(runners(5)).win.no - 1]++;
    counts.forEach((n) => expect(Math.abs(n - 800)).toBeLessThan(135));
  });
  it.each([2, 3, 9, 27])('the planned winner of %i crosses the line first', (n) => {
    const plan = createPlanner();
    for (let i = 0; i < 25; i++) {
      const run = runners(n);
      const { win, order } = plan(run);
      expect(order[0]).toBe(win);
      expect(new Set(order).size).toBe(n);
      expect(posAt(win, win.T)).toBe(1);
      for (const r of run) if (r !== win) expect(posAt(r, win.T)).toBeLessThan(1);
    }
  });
  it('nobody stands still or runs back', () => {
    const run = runners(12);
    createPlanner()(run);
    for (const r of run)
      for (let t = 0.1; t < r.T; t += 0.1) expect(posAt(r, t)).toBeGreaterThan(posAt(r, t - 0.1));
  });
});

describe('fire and odd happenings', () => {
  it('never more than two races in a row with or without fire', () => {
    const plan = createPlanner();
    let streak = 0;
    let fires = 0;
    for (let i = 0; i < 1500; i++) {
      const fire = plan(runners(8)).tale !== 'plain';
      streak = nextStreak(streak, fire);
      fires += fire;
      expect(Math.abs(streak)).toBeLessThanOrEqual(2);
    }
    expect(fires / 1500).toBeGreaterThan(0.45);
    expect(fires / 1500).toBeLessThan(0.62);
  });
  it('forces a change after two alike', () => {
    expect(fireLuck(2, 0)).toBe(1);
    expect(fireLuck(-2, 0.999)).toBeLessThan(0.55);
    expect(fireLuck(0, 0.7)).toBe(0.7);
  });
  it('odd happenings do not come back before the rest, and respect the sport', () => {
    const next = createOddDeck();
    const seen = Array.from({ length: 11 }, () => next(false));
    expect(new Set(seen).size).toBe(11);
    for (let i = 0; i < 100; i++) expect(next(false, (k) => k !== 'hens')).not.toBe('hens');
  });
  it('no odd happenings in the first races', () => {
    const plan = createPlanner();
    for (let i = 0; i < 200; i++) expect(plan(runners(6), 0).odd).toBeNull();
  });
});

describe('the series of races', () => {
  const start = () => ({
    faces: Array.from({ length: 27 }, (_, i) => ({ id: `p${i}`, name: `P${i}` })),
    winners: [],
    sports: [],
    sportRound: 0,
  });
  it('27 people race 26 times, then one is left for the finale', () => {
    let s = start();
    const used = [];
    while (!lastOneLeft(s)) {
      s = { ...s, ...dealSports(s) };
      s = { ...s, ...spendSport(s) };
      used.push(s.lastSport);
      s = { ...s, ...addWinner(s, stillRacing(s)[0], '') };
    }
    expect(used).toHaveLength(26);
    expect(new Set(used).size).toBe(26);
    expect(used.slice(0, 2)).toEqual(['run', 'swim']);
  });
  it('knows every sport in its order', () => {
    expect([...STEPS.flat()].sort()).toEqual(Object.keys(SPORTS).sort());
  });
});
