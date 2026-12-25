/* Cartoon faces and fruit, as SVG text. The number picks the look. */
const SKIN = ['#f6c79b', '#d99a66', '#ffd9b5', '#b87545'];

const SHADE = ['#e0a674', '#bd7d4b', '#efbb8e', '#985a30'];

const HAIR = ['#2a1a1a', '#5a2d16', '#1d2a44', '#8c3b1d', '#d9d4cc'];

const SHIRT = ['#ffd91a', '#e8344f', '#ffffff', '#ff8a3c'];

const BACK = ['#0a8f8b', '#e8748a', '#2f6fc4', '#f29a2e'];

const HAIRS = [
  '<path d="M42 98C30 40 70 22 104 24c44 0 64 30 54 76-6-22-16-32-30-38-24 12-56 8-70 10-8 6-12 14-16 26z"/>',
  '<path d="M36 150C20 60 50 20 100 20s80 40 64 130c-8 6-16 4-20 0V84c-20-6-32-14-40-24-12 16-28 24-48 28v62c-6 4-14 4-20 0z"/>',
  '<g><circle cx="52" cy="66" r="20"/><circle cx="72" cy="42" r="22"/><circle cx="102" cy="34" r="24"/><circle cx="132" cy="44" r="22"/><circle cx="150" cy="68" r="19"/></g>',
  '<path d="M44 90 46 44l18 12 10-30 20 20 18-26 10 28 24-14-4 28 18 0-6 30c-30-26-80-28-110-2z"/>',
  '<g><circle cx="100" cy="20" r="18"/><path d="M42 96C38 44 66 30 100 30s62 16 58 66c-14-30-34-38-58-38s-46 12-58 38z"/></g>',
];

const MOUTH = [
  '<path d="M76 134q24 30 48 0z" fill="#7d0820"/><path d="M82 135h36l-4 7H86z" fill="#fff"/>',
  '<path d="M80 136q20 18 40 0" fill="none" stroke="#7d0820" stroke-width="6" stroke-linecap="round"/>',
  '<ellipse cx="100" cy="140" rx="12" ry="15" fill="#7d0820"/><ellipse cx="100" cy="148" rx="7" ry="5" fill="#ff7a8c"/>',
];

const EXTRA = [
  '',
  '<g fill="none" stroke="#2b0610" stroke-width="5"><circle cx="77" cy="98" r="17"/><circle cx="123" cy="98" r="17"/><path d="M94 98h12"/></g>',
  '<path d="M70 128q15-14 30-3 15-11 30 3-16 8-30 1-14 7-30-1z" fill="#2a1a1a"/>',
  '<g fill="#ff8a94" opacity=".7"><circle cx="64" cy="120" r="10"/><circle cx="136" cy="120" r="10"/></g>',
];

export const drawFace = (i) =>
  `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="200" fill="${BACK[i % 4]}"/><circle cx="100" cy="100" r="84" fill="#fff" opacity=".16"/><path d="M20 210c0-44 40-46 80-46s80 2 80 46z" fill="${SHIRT[(i * 3 + 1) % 4]}"/><path d="M82 140h36v30q-18 16-36 0z" fill="${SHADE[i % 4]}"/><circle cx="43" cy="104" r="12" fill="${SHADE[i % 4]}"/><circle cx="157" cy="104" r="12" fill="${SKIN[i % 4]}"/><path d="M44 90c0-70 112-70 112 0 0 46-20 78-56 78S44 136 44 90z" fill="${SKIN[i % 4]}"/><path d="M44 90c0 46 20 78 56 78-26-14-40-40-40-84z" fill="${SHADE[i % 4]}" opacity=".55"/><g fill="${HAIR[i % 5]}">${HAIRS[i % 5]}</g><g fill="#2b0610"><circle cx="77" cy="99" r="7"/><circle cx="123" cy="99" r="7"/></g><g fill="#fff"><circle cx="79" cy="96" r="2.4"/><circle cx="125" cy="96" r="2.4"/></g><path d="M66 82q11-8 22 0M112 82q11-8 22 0" stroke="#2b0610" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M100 102q9 14-2 16" stroke="${SHADE[i % 4]}" stroke-width="5" fill="none" stroke-linecap="round"/>${MOUTH[i % 3]}${EXTRA[(i * 3) % 4]}</svg>`;

/* a cartoon head alone: the drawn face without its backdrop and shirt */
export const drawHead = (i) =>
  drawFace(i)
    .replace(/<rect[^>]*\/>/, '')
    .replace(/<circle[^>]*opacity="\.16"\/>/, '')
    .replace(/<path d="M20 210[^>]*\/>/, '')
    .replace(
      'viewBox="0 0 200 200"',
      'xmlns="http://www.w3.org/2000/svg" width="464" height="480" viewBox="20 3 160 165.5"',
    );

const LEAF =
  '<path d="M102 50C104 24 130 16 152 24c-6 22-26 32-50 26z" fill="#2f9e44"/><path d="M102 50q18-18 50-26" stroke="#1d6b2c" stroke-width="3" fill="none"/>';

const STEM =
  '<path d="M100 60q-2-20 8-34" stroke="#6b3f1d" stroke-width="8" fill="none" stroke-linecap="round"/>';

const many = (a, f) => a.map(f).join('');

const FRUIT = [
  [
    'แตงโม',
    '#f7b7c3',
    '<path d="M18 78a82 82 0 0 0 164 0z" fill="#1d6b2c"/><path d="M27 78a73 73 0 0 0 146 0z" fill="#d9f2b4"/><path d="M36 78a64 64 0 0 0 128 0z" fill="#e8344f"/><path d="M36 78a64 64 0 0 0 40 59q-20-24-22-59z" fill="#c4122f"/><g fill="#2b0610">' +
      many(
        [
          [70, 94],
          [100, 92],
          [130, 94],
          [84, 114],
          [116, 114],
          [100, 130],
        ],
        ([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="7"/>`,
      ) +
      '</g>',
  ],
  [
    'กล้วย',
    '#6cc5e0',
    '<path d="M52 34c-14 70 30 128 112 124 10-2 10-14 2-18-50-8-80-46-88-106-4-8-24-8-26 0z" fill="#ffd91a"/><path d="M52 34c-14 70 30 128 112 124-70-14-104-60-112-124z" fill="#dba90a"/><path d="M50 36l4-18h16l8 18z" fill="#6b4a12"/><circle cx="166" cy="149" r="9" fill="#6b4a12"/>',
  ],
  [
    'ส้ม',
    '#0a8f8b',
    '<circle cx="100" cy="112" r="66" fill="#ff8a1c"/><path d="M52 66a66 66 0 1 0 98 88c-56 14-104-24-98-88z" fill="#e0660a"/><path d="M118 62q30 8 36 38" stroke="#ffc078" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      LEAF,
  ],
  [
    'มังคุด',
    '#f2c84b',
    '<circle cx="100" cy="116" r="64" fill="#5c1a4a"/><path d="M52 74a64 64 0 1 0 96 84c-54 12-100-22-96-84z" fill="#3b0d30"/><g fill="#5fae3a"><ellipse cx="72" cy="62" rx="30" ry="15" transform="rotate(-18 72 62)"/><ellipse cx="128" cy="62" rx="30" ry="15" transform="rotate(18 128 62)"/><ellipse cx="100" cy="72" rx="24" ry="14" fill="#7cc653"/></g><path d="M94 58V32h12v26z" fill="#3f7a26"/><path d="M130 94q18 12 16 34" stroke="#a5568c" stroke-width="8" fill="none" stroke-linecap="round"/>',
  ],
  [
    'ทุเรียน',
    '#e8748a',
    '<path d="M100 60V26" stroke="#6b4a12" stroke-width="13" stroke-linecap="round"/><ellipse cx="100" cy="116" rx="62" ry="62" fill="#8a9a2b"/><g fill="#a9b93c" stroke="#66731a" stroke-width="3" stroke-linejoin="round">' +
      many([0, 1, 2, 3, 4, 5, 6], (y) =>
        many([0, 1, 2, 3, 4, 5, 6], (x) => {
          const X = 34 + x * 22 + (y % 2) * 11,
            Y = 64 + y * 18;
          return (X - 100) ** 2 + (Y - 116) ** 2 < 3700
            ? `<path d="M${X - 12} ${Y + 9}L${X} ${Y - 13}L${X + 12} ${Y + 9}z"/>`
            : '';
        }),
      ) +
      '</g>',
  ],
  [
    'สตรอว์เบอร์รี',
    '#bfe3f2',
    '<path d="M100 180C50 150 28 104 44 74c14-22 40-16 56-8 16-8 42-14 56 8 16 30-6 76-56 106z" fill="#e8344f"/><path d="M100 180C50 150 28 104 44 74c0 50 24 84 56 106z" fill="#b81a35"/><g fill="#ffe27a">' +
      many(
        [
          [70, 96],
          [100, 92],
          [130, 96],
          [84, 118],
          [116, 118],
          [72, 130],
          [100, 142],
          [128, 132],
        ],
        ([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.5" ry="6"/>`,
      ) +
      '</g><path d="m100 42 12 16 26-8-10 20 14 14-30-4-12 16-12-16-30 4 14-14-10-20 26 8z" fill="#2f9e44"/>',
  ],
  [
    'สับปะรด',
    '#e8344f',
    '<g fill="#2f9e44"><path d="M100 78C70 66 56 44 54 20c22 8 38 28 46 58z"/><path d="M100 78c30-12 44-34 46-58-22 8-38 28-46 58z"/><path d="M100 80C82 52 86 26 100 8c14 18 18 44 0 72z" fill="#5fc26f"/></g><ellipse cx="100" cy="128" rx="48" ry="58" fill="#ffb01a"/><path d="M66 88c-26 36-14 90 34 98-24-24-36-56-34-98z" fill="#d98500"/><path d="M58 104l76 66M54 134l50 48M78 76l68 60M142 104l-76 66M146 134l-50 48M122 76l-68 60" stroke="#a85f00" stroke-width="4"/>',
  ],
  [
    'องุ่น',
    '#8fd6cc',
    STEM +
      '<g>' +
      many(
        [
          [64, 78],
          [100, 74],
          [136, 78],
          [82, 104],
          [118, 104],
          [66, 126],
          [100, 132],
          [134, 126],
          [84, 154],
          [116, 154],
          [100, 176],
        ],
        ([x, y]) =>
          `<circle cx="${x}" cy="${y}" r="20" fill="#6b2a7d"/><circle cx="${x + 6}" cy="${y - 7}" r="5" fill="#c79ad4"/>`,
      ) +
      '</g>' +
      LEAF,
  ],
  [
    'แอปเปิล',
    '#f29a2e',
    STEM +
      '<path d="M100 66c-60-28-84 22-64 72 14 36 40 48 64 36 24 12 50 0 64-36 20-50-4-100-64-72z" fill="#d3182f"/><path d="M52 66c-28 20-28 100 32 112-30-28-42-66-32-112z" fill="#980d20"/><path d="M138 78q16 10 14 34" stroke="#ff9aa6" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      LEAF,
  ],
  [
    'มะม่วง',
    '#2f6fc4',
    '<path d="M128 40c44 24 46 90 4 122-36 26-92 18-102-18-8-30 20-42 40-70 16-24 34-46 58-34z" fill="#ffb81c"/><path d="M30 144c10 36 66 44 102 18-40 4-76-10-84-46-14 10-22 18-18 28z" fill="#e58a00"/><path d="M134 62q22 24 16 58" stroke="#ffe08a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M122 42q2-14 12-22" stroke="#6b3f1d" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M126 34C110 14 88 14 72 24c12 18 34 22 54 10z" fill="#2f9e44"/>',
  ],
];

export const drawFruit = (i) =>
  `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="200" fill="${FRUIT[i][1]}"/><circle cx="100" cy="100" r="92" fill="#fff" opacity=".22"/>${FRUIT[i][2]}</svg>`;
