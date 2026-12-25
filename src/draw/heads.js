/* The head on a cartoon body: a drawn face cut out, an added picture in a circle, or the first letters of a name. */
import { drawFace, drawHead } from './faces.js';
import { imageOf, svgUrl } from './svg.js';

/** [source, cut out or not] for a person; null when there is only a name. */
export const headSource = (f) => {
  if (f.head && !f.round) return [f.head, true];
  if (f.img) return [f.img, false];
  if (f.text) return null;
  return ['data:image/svg+xml,' + encodeURIComponent(drawHead(f.art || 0)), true];
};
export const headOf = (f) => {
  const source = headSource(f);
  const im = source && imageOf(source[0]);
  return im ? { im, cut: source[1] } : null;
};
/** The whole square picture of a person, for the photo reel. */
export const portraitOf = (f) => (f.text ? null : imageOf(f.img || svgUrl(drawFace(f.art || 0), 640, 640)));
/* the photo (or drawn) head, neck at the origin */
export const drawHd = (x, r, hs, rot, c1) => {
  const h = headOf(r.f);
  x.save();
  x.rotate(rot);
  if (h && h.cut) x.drawImage(h.im, -hs * 0.483, -hs * 0.97, hs * 0.967, hs);
  else {
    x.beginPath();
    x.arc(0, -hs * 0.45, hs * 0.45, 0, 7);
    x.fillStyle = c1;
    x.fill();
    if (h) {
      x.save();
      x.clip();
      x.drawImage(h.im, -hs * 0.45, -hs * 0.9, hs * 0.9, hs * 0.9);
      x.restore();
    } else {
      x.fillStyle = '#2b0610';
      x.font = `700 ${hs * 0.34}px Mitr,sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText((r.f.name || '?').slice(0, 3), 0, -hs * 0.45);
    }
    x.strokeStyle = '#fff';
    x.lineWidth = hs * 0.05;
    x.beginPath();
    x.arc(0, -hs * 0.45, hs * 0.45, 0, 7);
    x.stroke();
  }
  x.restore();
};
