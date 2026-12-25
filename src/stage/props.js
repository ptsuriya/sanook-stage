/* Things the hostesses hold, and the marks around them, as SVG text. u is the size of one stage unit. */
const BLADE =
  '<path transform="rotate(DEG)" d="M0 0C-16-8-17-26-4-31 10-32 11-12 0 0z" fill="#0fb5ae" opacity="ALPHA"/>';
export function fanSvg({ d, X, Y, u, s, shown, blowing }) {
  const on = blowing ? 1 : 0;
  const turn = ((s * (on ? 1500 : 200)) % 360).toFixed(0);
  const gust = (y, n) => {
    const k = (s * 2.6 + n * 0.31) % 1;
    return `<path d="M${-d * (34 + k * 70)} ${y}q${-d * 16} ${n % 2 ? 6 : -6} ${-d * 34} 0" stroke="#fff" stroke-width="4" fill="none" opacity="${(0.9 * (1 - k)).toFixed(2)}"/>`;
  };
  const wind = on ? [-30, -12, 8, 28].map(gust).join('') : '';
  const blades = [0, 120, 240].map((q) => BLADE.replace('DEG', q).replace('ALPHA', on ? 0.6 : 1)).join('');
  const handle = `M${d * 4} 30L${d * 18} 62`;
  return `<g opacity="${Math.min(1, shown * 1.5)}" transform="translate(${X + Math.sin(s * 60) * on * 1.2 * u} ${Y}) scale(${u * 1.15})" stroke-linecap="round">${wind}
    <path d="${handle}" stroke="#2b0610" stroke-width="13"/><path d="${handle}" stroke="#ff8a1c" stroke-width="9"/>
    <g transform="scale(.72 1)"><circle r="37" fill="#dff3ffb0" stroke="#2b0610" stroke-width="7"/><circle r="37" fill="none" stroke="#ffd91a" stroke-width="4"/>
    <g transform="rotate(${turn})">${blades}</g><path d="M-37 0H37M0-37V37M-26-26 26 26M-26 26 26-26" stroke="#5b6066" stroke-width="1.6" opacity=".7"/>
    <circle r="7" fill="#e8344f" stroke="#2b0610" stroke-width="2"/></g></g>`;
}
/** A squeegee on a pole: its blade at X, Y, its pole towards [px, py]. */
export function squeegeeSvg({ X, Y, px, py, cw, u, shown, tilt }) {
  const wave = `q${cw * 0.035} ${9 * u} ${cw * 0.07} 0` + `t${cw * 0.07} 0`.repeat(3);
  return `<g opacity="${Math.min(1, shown * 1.5)}" stroke-linecap="round"><path d="M${X} ${Y + 8 * u}L${px} ${py}" stroke="#7a4a22" stroke-width="${7 * u}"/>
    <g transform="translate(${X} ${Y}) rotate(${tilt})"><rect x="${-cw * 0.14}" y="${-3 * u}" width="${cw * 0.28}" height="${8 * u}" rx="${3 * u}" fill="#2b0610"/>
    <rect x="${-cw * 0.03}" y="${2 * u}" width="${cw * 0.06}" height="${10 * u}" rx="${3 * u}" fill="#0a8f8b"/><path d="M${-cw * 0.14} ${7 * u}${wave}" fill="#fff" opacity=".9"/></g></g>`;
}
/** A powder brush in one hand, its compact in the other, and powder in the air while rubbing. */
export function brushSvg({ d, near, far, u, s, shown, sway, rubbing }) {
  const puff = (n) => {
    const q = (s * 2.4 + n * 0.25) % 1;
    return `<circle cx="${near[0] - d * (26 + n * 9) * u + Math.sin(n * 4 + s * 9) * 14 * u}" cy="${near[1] - (18 + q * 46) * u}" r="${(6 + q * 13) * u}" fill="#ffc4dc" opacity="${(0.75 * (1 - q)).toFixed(2)}"/>`;
  };
  return `<g transform="translate(${far[0]} ${far[1] - 14 * u}) scale(${u * 1.1 * shown})"><ellipse rx="25" ry="21" fill="#2b0610"/><ellipse rx="21" ry="17" fill="#ff8fc0"/><ellipse rx="13" ry="10" fill="#ffd0e2"/></g>${rubbing ? [0, 1, 2, 3].map(puff).join('') : ''}
    <g transform="translate(${near[0]} ${near[1]}) rotate(${-d * (58 + sway * 22)}) scale(${u * 1.5})"><path d="M-4 30L-3-8H3L4 30Q0 36-4 30z" fill="#d3213c" stroke="#2b0610" stroke-width="2"/><path d="M-5-8H5V-18H-5z" fill="#ffd91a" stroke="#2b0610" stroke-width="2"/>
    <path d="M-5-18C-16-30-14-44 0-50 14-44 16-30 5-18z" fill="#8a4a68" stroke="#2b0610" stroke-width="2"/><path d="M-11-36C-9-45-4-48 0-50 4-48 9-45 11-36 4-32-4-32-11-36z" fill="#ff9dc4"/></g>`;
}
export const clothSvg = ({ d, near, u, sway }) =>
  `<g transform="translate(${near[0]} ${near[1]}) rotate(${sway * 16 * d}) scale(${u * 1.45})"><path d="M${-20 - sway * 3}-12q10-8 21-3t21 0q5 11-1 22-10 7-20 2t-21 2q-6-12 0-23z" fill="#ffd91a" stroke="#dba90a" stroke-width="2"/><path d="M-12-6q7 6 3 14M4-7q6 7 2 15" fill="none" stroke="#dba90a" stroke-width="2" stroke-linecap="round"/></g>`;
/** Stars around a dizzy head. */
export const starsSvg = ([X, Y], u, s) =>
  [0, 1, 2]
    .map((n) => {
      const a = s * 5 + n * 2.09;
      return `<path transform="translate(${X + Math.cos(a) * 46 * u} ${Y + Math.sin(a) * 12 * u}) scale(${u * 0.9})" d="M0-9 2.6-3 9-2.6 4 1.6 5.6 8 0 4.4-5.6 8-4 1.6-9-2.6-2.6-3z" fill="#ffd91a" stroke="#b08c00"/>`;
    })
    .join('');
export const gaspSvg = ([X, Y], u, s, d, gasp) =>
  `<g transform="translate(${X} ${Y}) rotate(${d * 8 + Math.sin(s * 40) * 4 * gasp}) scale(${u * gasp})"><text text-anchor="middle" font-size="54" font-weight="700" fill="#ffd91a" stroke="#7d0820" stroke-width="9" paint-order="stroke">!</text></g>`;
/** The comic crash where somebody fell; t runs 0..1. */
export function crashSvg(X, Y, u, d, t) {
  const z = (t < 0.12 ? 0.5 + t * 5 : 1.1 - Math.min(0.1, t - 0.12)) * u * 1.15;
  const points = Array.from({ length: 22 }, (_, n) => {
    const a = n * 0.2856;
    const q = n % 2 ? 52 : 84;
    return `${(Math.cos(a) * q * 1.25).toFixed(0)},${(Math.sin(a) * q * 0.8).toFixed(0)}`;
  }).join(' ');
  return `<g opacity="${t > 0.72 ? ((1 - t) / 0.28).toFixed(2) : 1}" transform="translate(${X} ${Y}) rotate(${d * -7}) scale(${z})"><polygon points="${points}" fill="#fff"/><polygon points="${points}" fill="#ffd91a" transform="scale(.86)"/><text text-anchor="middle" y="14" font-size="44" font-weight="700" fill="#c4122f" stroke="#fff" stroke-width="7" paint-order="stroke">โครม!</text></g>`;
}
