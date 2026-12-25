import { describe, expect, it } from 'vitest';
import { arrangeRows } from '../src/gala/group.js';
import { dealEndings, pickEnding, planGags } from '../src/stage/endings.js';

describe('endings', () => {
  it('deals 14 plain cards and 3 specials, never two specials together', () => {
    for (let i = 0; i < 100; i++) {
      const cards = dealEndings();
      expect(cards.filter((c) => c === 'clear')).toHaveLength(14);
      cards.forEach((c, k) => k && expect(c !== 'clear' && cards[k - 1] !== 'clear').toBe(false));
    }
  });
  it('plans the four gags apart from each other', () => {
    const gags = planGags(0, 28);
    expect(gags.map(([, name]) => name).sort()).toEqual(['brush', 'long', 'santa', 'snow']);
  });
  it('every round of 28 has the endless sheet once, and at most 4 fogged pictures', () => {
    for (let round = 0; round < 50; round++) {
      let show = {};
      const seen = [];
      for (let opened = 0; opened < 28; opened++) {
        const [ending, next] = pickEnding(show, { opened, total: 28, exchange: true });
        seen.push(ending);
        show = next;
      }
      expect(seen.filter((e) => e === 'long')).toHaveLength(1);
      expect(
        seen.filter((e) => ['cloth', 'squeegee', 'dust', 'smoke'].includes(e)).length,
      ).toBeLessThanOrEqual(4);
    }
  });
});

describe('the group photo', () => {
  it('has everybody once, with leaders in the middle of the front row', () => {
    const people = Array.from({ length: 28 }, (_, i) => ({ id: i, leader: i === 5 || i === 20 }));
    const rows = arrangeRows(people);
    expect(rows.flat()).toHaveLength(28);
    const at = rows[0].findIndex((p) => p.leader);
    expect(Math.abs(at + 0.5 - (rows[0].length - 1) / 2)).toBeLessThanOrEqual(1);
    expect(
      rows
        .slice(1)
        .flat()
        .some((p) => p.leader),
    ).toBe(false);
  });
});
