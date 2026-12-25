/* Gift boxes, as SVG text: 28 different looks. */
const WRAP = [
  ['#f7b7c3', '#c4122f', '#8d0a25', '#e8344f', '#ffd91a', '#dba90a'],
  ['#ffd91a', '#0a8f8b', '#056260', '#0fb5ae', '#fff', '#cfe9e7'],
  ['#0fb5ae', '#ffd91a', '#dba90a', '#ffe768', '#c4122f', '#8d0a25'],
  ['#bfe3f2', '#2f6fc4', '#1f4f92', '#4a8be0', '#fff', '#cfdcf0'],
  ['#f2c84b', '#7a2a6b', '#541a49', '#9c3f8a', '#ffd91a', '#dba90a'],
  ['#e8748a', '#fff', '#dcd3d6', '#fff', '#0a8f8b', '#056260'],
  ['#d5f0dc', '#ff7eb6', '#d94f8e', '#ff9dc8', '#fff', '#f3d3e2'],
  ['#ffd9b0', '#1d2f5e', '#121e40', '#2e4684', '#ff8a1c', '#c96208'],
  ['#f6e3b4', '#16764a', '#0c5433', '#23955f', '#e8344f', '#a11a33'],
  ['#e3d5f5', '#8d6cc2', '#6a4d99', '#a98bdb', '#fff', '#e2d8f2'],
  ['#d9c7ae', '#b98a5a', '#93683c', '#d0a272', '#c4122f', '#8d0a25'],
  ['#f7cf5a', '#2b2a33', '#17161c', '#43414e', '#ffd91a', '#dba90a'],
  ['#c9f0e4', '#ff7f5c', '#d95a38', '#ff9c80', '#0a8f8b', '#056260'],
  ['#ffd0dc', '#39b7c9', '#2490a1', '#5fd0df', '#fff36b', '#d9c62c'],
];

/* 28 looks: every wrapping colour comes twice, never with the same print; some are plain */
const LOOKS = 28;

const PRINTS = [
  '',
  'dots',
  '',
  'stars',
  'zig',
  '',
  'snow',
  'stripe',
  '',
  'trees',
  'dots',
  '',
  'check',
  '',
  'dots',
  'stars',
  'stripe',
  'snow',
  '',
  'hearts',
  'dots',
  '',
  'trees',
  'zig',
  'check',
  'zig',
  'stars',
  'snow',
];

const print = (k, light) => {
  if (!k) return '';
  const f = light ? '#c4122f' : '#ffffff',
    o = light ? 0.55 : 0.62,
    at = [
      [58, 118],
      [130, 112],
      [74, 140],
      [148, 136],
      [56, 164],
      [128, 158],
      [78, 170],
      [146, 172],
      [122, 134],
    ],
    lid = [
      [50, 82],
      [74, 78],
      [126, 82],
      [152, 78],
    ],
    put = (m, z) =>
      [...at.map((p) => [...p, 1]), ...lid.map((p) => [...p, 0.72])]
        .map(([x, y, q]) => `<g transform="translate(${x} ${y}) scale(${q * z})">${m}</g>`)
        .join('');
  const g = {
    dots: () => put('<circle r="6"/>', 1),
    stars: () =>
      put('<path d="M0-9 2.6-3 9-2.6 4 1.600 5.600 8 0 4.400-5.600 8-4 1.600-9-2.600-2.600-3z"/>', 1),
    hearts: () => put('<path d="M0 8C-14-2-8-11 0-4 8-11 14-2 0 8z"/>', 1),
    trees: () => put('<path d="M0-11 8 0H4L10 9H-10L-4 0H-8z"/>', 1),
    snow: () =>
      put(
        `<path d="M0-9V9M-7.800-4.500 7.800 4.500M-7.800 4.500 7.800-4.500M-3-8 0-5 3-8M-3 8 0 5 3 8" stroke="${f}" stroke-width="2.200" stroke-linecap="round" fill="none"/>`,
        1,
      ),
    stripe: () =>
      [47, 63, 79, 115, 131, 147].map((x) => `<path d="M${x} 100h7v82h-7zM${x} 70h7v24h-7z"/>`).join(''),
    zig: () =>
      [116, 138, 160]
        .map(
          (y) =>
            `<path d="M42 ${y}${'l9.670-9 9.670 9'.repeat(6)}" fill="none" stroke="${f}" stroke-width="5"/>`,
        )
        .join('') + '<path d="M34 80h132v5H34z"/>',
    check: () =>
      Array.from({ length: 32 }, (_, n) => [n % 8, Math.floor(n / 8)])
        .filter(([x, y]) => (x + y) % 2)
        .map(([x, y]) => `<path d="M${42 + x * 14.5} ${100 + y * 20.5}h14.500v20.500h-14.500z"/>`)
        .join(''),
  };
  return `<g fill="${f}" opacity="${o}">${g[k]()}</g>`;
};

export const drawBox = (i) => {
  i %= LOOKS;
  const w = i < 14 ? i : (i * 5 + 3) % 14,
    [bg, a, b, c, d, e] = WRAP[w];
  return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-40-40h280v280H-40z" fill="${bg}"/><circle cx="100" cy="104" r="88" fill="#fff" opacity=".25"/><ellipse cx="100" cy="184" rx="68" ry="7" fill="#2b0610" opacity=".25"/><path d="M42 94h116v88H42z" fill="${a}"/><path d="M42 94h34v88H42z" fill="${b}"/><path d="M34 70h132v30H34z" fill="${c}"/><path d="M34 94h132v6H34z" fill="${b}"/>${print(PRINTS[i], w === 5)}<path d="M88 70h24v112H88z" fill="${d}"/><path d="M88 70h8v112h-8z" fill="${e}"/><path d="M100 68C64 72 46 56 54 40s40-4 46 28c6-32 38-44 46-28s-10 32-46 28z" fill="${d}"/><path d="M96 62c-18 0-32-7-28-14s22 0 28 14zM104 62c18 0 32-7 28-14s-22 0-28 14z" fill="${e}"/><circle cx="100" cy="66" r="10" fill="${d}" stroke="${e}" stroke-width="3"/></svg>`;
};
export const wrapOf = (i) => {
  i %= LOOKS;
  return WRAP[i < 14 ? i : (i * 5 + 3) % 14];
};
