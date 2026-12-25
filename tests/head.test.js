import { describe, expect, it } from 'vitest';
import { findHead, LABEL, placeHead, squareAround } from '../src/cutout/headShape.js';

const W = 60;
const H = 60;
/** Paints boxes [label, left, top, right, bottom] on an empty picture. */
const picture = (...boxes) => {
  const labels = new Uint8Array(W * H);
  for (const [label, left, top, right, bottom] of boxes)
    for (let y = top; y <= bottom; y++) labels.fill(LABEL[label], y * W + left, y * W + right + 1);
  return labels;
};
const person = [
  ['hair', 18, 8, 42, 20],
  ['face', 20, 18, 40, 38],
  ['body', 26, 39, 34, 44],
  ['clothes', 10, 45, 50, 59],
];

describe('finding a head', () => {
  it('takes hair and face, and leaves out neck and clothes', () => {
    const { face, head, inHead } = findHead(picture(...person), W, H);
    expect(face).toEqual({ left: 20, right: 40, top: 18, bottom: 38 });
    expect(head).toEqual({ left: 18, right: 42, top: 8, bottom: 38 });
    expect(inHead[41 * W + 30]).toBe(0);
    expect(inHead[10 * W + 30]).toBe(1);
  });
  it('chooses the largest face when there are several people', () => {
    const { face } = findHead(picture(...person, ['face', 2, 2, 8, 9]), W, H);
    expect(face.left).toBe(20);
  });
  it('keeps glasses, and leaves out things held elsewhere', () => {
    const { inHead } = findHead(picture(...person, ['other', 24, 24, 36, 26], ['other', 0, 50, 6, 58]), W, H);
    expect(inHead[25 * W + 30]).toBe(1);
    expect(inHead[54 * W + 3]).toBe(0);
  });
  it('finds nothing in a picture without a face', () => {
    expect(findHead(picture(['clothes', 5, 5, 50, 50]), W, H)).toBeNull();
    expect(findHead(picture(['face', 5, 5, 6, 6]), W, H)).toBeNull();
  });
});

describe('placing a head', () => {
  it('puts the chin near the bottom, in the middle, inside the picture', () => {
    const found = findHead(picture(...person), W, H);
    const { scale, x, y } = placeHead(found, 464, 480);
    expect(found.face.bottom * scale + y).toBeCloseTo(480 * 0.97);
    expect(30 * scale + x).toBeCloseTo(232);
    expect(found.head.top * scale + y).toBeGreaterThanOrEqual(0);
    expect(found.head.left * scale + x).toBeGreaterThanOrEqual(0);
  });
  it('looks at a square around the whole head', () => {
    const { x, y, size } = squareAround(findHead(picture(...person), W, H));
    expect(x).toBeLessThan(18);
    expect(y).toBeLessThan(8);
    expect(x + size).toBeGreaterThan(42);
    expect(y + size).toBeGreaterThan(38);
  });
});
