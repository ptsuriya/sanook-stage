import { describe, expect, it } from 'vitest';
import { dice, shuffle } from '../src/lib/random.js';

/** Chi-square of counts against equal chances. */
const chiSquare = (counts) => {
  const expected = counts.reduce((a, b) => a + b, 0) / counts.length;
  return counts.reduce((sum, n) => sum + (n - expected) ** 2 / expected, 0);
};

describe('dice', () => {
  it('gives whole numbers from 0 to n - 1', () => {
    for (let i = 0; i < 2000; i++) {
      const n = dice(7);
      expect(Number.isInteger(n) && n >= 0 && n < 7).toBe(true);
    }
    expect(dice(1)).toBe(0);
  });
  it('gives every number the same chance', () => {
    const counts = Array(6).fill(0);
    for (let i = 0; i < 60000; i++) counts[dice(6)]++;
    expect(chiSquare(counts)).toBeLessThan(35); // 5 degrees of freedom, p < 0.00001
  });
});

describe('shuffle', () => {
  it('keeps every item exactly once', () => {
    const items = Array.from({ length: 28 }, (_, i) => i);
    expect(shuffle([...items]).sort((a, b) => a - b)).toEqual(items);
  });
  it('makes every order equally likely', () => {
    const counts = {};
    for (let i = 0; i < 48000; i++) {
      const order = shuffle(['a', 'b', 'c', 'd']).join('');
      counts[order] = (counts[order] || 0) + 1;
    }
    expect(Object.keys(counts)).toHaveLength(24);
    expect(chiSquare(Object.values(counts))).toBeLessThan(70); // 23 degrees of freedom, p < 0.00001
  });
});
