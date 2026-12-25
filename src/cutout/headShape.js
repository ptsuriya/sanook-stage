/* Finds the head in a segmented picture. Kept apart from the model, so that it can be tested on its own. */

/** What the model sees in each pixel. */
export const LABEL = { background: 0, hair: 1, body: 2, face: 3, clothes: 4, other: 5 };

/** Groups of touching pixels for which is(i) holds, each as { size, pixels, box }. */
function groupsOf(width, height, is) {
  const seen = new Uint8Array(width * height);
  const groups = [];
  for (let start = 0; start < seen.length; start++) {
    if (seen[start] || !is(start)) continue;
    const pixels = [start];
    const box = { left: width, right: 0, top: height, bottom: 0 };
    seen[start] = 1;
    for (let k = 0; k < pixels.length; k++) {
      const i = pixels[k];
      const x = i % width;
      const y = (i - x) / width;
      box.left = Math.min(box.left, x);
      box.right = Math.max(box.right, x);
      box.top = Math.min(box.top, y);
      box.bottom = Math.max(box.bottom, y);
      for (const [near, inside] of [
        [i - 1, x > 0],
        [i + 1, x < width - 1],
        [i - width, y > 0],
        [i + width, y < height - 1],
      ])
        if (inside && !seen[near] && is(near)) {
          seen[near] = 1;
          pixels.push(near);
        }
    }
    groups.push({ size: pixels.length, pixels, box });
  }
  return groups;
}

/**
 * The most prominent head in a picture: the largest face, with the hair, glasses and hat that touch it.
 * Returns { face, head, inHead } with boxes in pixels, or null when there is no face of a useful size.
 */
export function findHead(labels, width, height) {
  const faces = groupsOf(width, height, (i) => labels[i] === LABEL.face);
  const face = faces.reduce((a, b) => (b.size > (a?.size ?? 0) ? b : a), null);
  if (!face || face.size < width * height * 0.002) return null;
  const { box } = face;
  const tall = box.bottom - box.top + 1;
  const wide = box.right - box.left + 1;
  // things labelled "other" count only around the face, so that a bag or a cup stays out
  const nearFace = (i) => {
    const x = i % width;
    const y = (i - x) / width;
    return x > box.left - wide * 0.4 && x < box.right + wide * 0.4 && y > box.top - tall && y < box.bottom;
  };
  const partOfHead = (i) =>
    labels[i] === LABEL.face || labels[i] === LABEL.hair || (labels[i] === LABEL.other && nearFace(i));
  const head = groupsOf(width, height, partOfHead).find((g) => g.pixels.includes(face.pixels[0]));
  const inHead = new Uint8Array(width * height);
  for (const i of head.pixels) inHead[i] = 1;
  return { face: box, head: head.box, inHead };
}

/** A square around the head with some room, inside the picture as far as it goes. */
export function squareAround({ head }, room = 0.35) {
  const size = Math.max(head.right - head.left, head.bottom - head.top) * (1 + room * 2);
  return { x: (head.left + head.right - size) / 2, y: (head.top + head.bottom - size) / 2, size };
}

/**
 * How to draw the head on a width x height picture whose chin is near the bottom edge, as the cartoon bodies
 * expect it: { scale, x, y } for drawImage. Long hair may hang below the chin and is cut off there.
 */
export function placeHead({ face, head }, width, height) {
  const top = Math.min(head.top, face.top);
  const scale = Math.min((height * 0.95) / (face.bottom - top), (width * 0.98) / (head.right - head.left));
  const middle = (head.left + head.right) / 2;
  return { scale, x: width / 2 - middle * scale, y: height * 0.97 - face.bottom * scale };
}
