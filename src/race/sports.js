/* Names, looks and order of the sports. THEME: g ground, sky, line lane marks, dust, back scenery (none = stadium), spd speed lines. */
export const SPORTS = {
  run: 'วิ่ง',
  hurdles: 'วิ่งกระโดดรั้ว',
  swim: 'ว่ายน้ำ',
  bike: 'ปั่นจักรยาน',
  sack: 'กระโดดกระสอบ',
  buffalo: 'วิ่งควาย',
  boat: 'แข่งเรือหางยาว',
  tuktuk: 'ซิ่งตุ๊กตุ๊ก',
  ski: 'สกีหิมะ',
  rocket: 'ขี่จรวด',
  elephant: 'ขี่ช้าง',
  horse: 'ขี่ม้า',
  jetski: 'เจ็ตสกี',
  carpet: 'พรมวิเศษ',
  skate: 'สเก็ตบอร์ด',
  snail: 'ขี่หอยทาก',
  duck: 'ขี่เป็ดยาง',
  cart: 'รถเข็นซูเปอร์',
  broom: 'ไม้กวาดแม่มด',
  dino: 'ขี่ไดโนเสาร์',
  banana: 'ขี่ม้าก้านกล้วย',
  catwalk: 'เดินแบบ',
  chair: 'ซิ่งเก้าอี้ออฟฟิศ',
  krathong: 'ลอยกระทง',
  naga: 'ขี่พญานาค',
  crawl: 'ทารกแข่งคลาน',
  reindeer: 'กวางเรนเดียร์',
};

/* g ground, sky, line lane marks, dust, back scenery (none = stadium), spd speed lines */
export const THEME = {
  run: { g: '#c65a3a', dust: '#f3cdb580' },
  hurdles: { g: '#2f7fb8', dust: '#f3cdb580' },
  swim: { g: '#2b9fd8', wet: 1 },
  bike: { g: '#5b6066', dust: '#ffffff50', dash: 1 },
  sack: { g: '#5fae45', dust: '#e9dca0a0' },
  buffalo: { g: '#9a6b3f', line: '#7a512cc0', dust: '#5e3c1ec0', back: 'field', sky: ['#5fb7e0', '#fdeebb'] },
  boat: { g: '#2f8f86', wet: 1, back: 'river', sky: ['#ff9a5a', '#ffe2a8'] },
  tuktuk: {
    g: '#343747',
    line: '#ffd91ad0',
    dust: '#c9cbd890',
    dash: 1,
    back: 'city',
    sky: ['#0d1038', '#6b2f7a'],
  },
  ski: {
    g: '#e4eff8',
    line: '#a3c3dcd0',
    dust: '#ffffff',
    back: 'snow',
    sky: ['#6fb4e4', '#e6f4fc'],
    spd: '#4f9fd2c0',
  },
  rocket: {
    g: '#21164f',
    line: '#7f6be080',
    dash: 1,
    back: 'space',
    sky: ['#080520', '#3a1a6e'],
    space: 1,
    noSh: 1,
  },
  elephant: {
    g: '#7f9a4a',
    line: '#64803acc',
    dust: '#c9b98a90',
    back: 'jungle',
    sky: ['#7fd0c8', '#e9f7c8'],
  },
  horse: { g: '#d99a55', line: '#b97a3ccc', dust: '#f3d6a4c0', back: 'desert', sky: ['#f28a4a', '#ffe0a0'] },
  jetski: { g: '#1f8fd0', wet: 1, back: 'sea', sky: ['#3fb0ea', '#d8f4fb'] },
  carpet: { g: '#c98a5e', line: '#a86c44cc', dust: '#ffe9a0c0', back: 'arabia', sky: ['#4b2a7a', '#ff9a76'] },
  skate: {
    g: '#a9b0b8',
    line: '#ffffffd0',
    dust: '#ffffff80',
    dash: 1,
    back: 'park',
    sky: ['#58bdf0', '#dff5fb'],
  },
  snail: { g: '#8fc25a', line: '#74a645cc', dust: '#e6ffd0b0', back: 'garden', sky: ['#8ed8f5', '#f3fbd8'] },
  duck: { g: '#58c7e0', wet: 1, back: 'slides', sky: ['#7fd4f2', '#eefbff'] },
  cart: {
    g: '#e9e2d4',
    line: '#c9bda6d0',
    dust: '#ffffff90',
    back: 'shop',
    sky: ['#f7f1e3', '#f7f1e3'],
    spd: '#e8344f90',
  },
  broom: { g: '#33274f', line: '#5b4a86c0', dust: '#a98be090', back: 'haunted', sky: ['#140c2e', '#5a3a7e'] },
  dino: { g: '#7d5a3c', line: '#5f4129c0', dust: '#d9b48aa0', back: 'volcano', sky: ['#8a2f3a', '#ffb067'] },
  catwalk: {
    g: '#2b1a38',
    line: '#ff6fae90',
    dust: '#ffffff00',
    back: 'runway',
    sky: ['#120817', '#5a1f5c'],
    press: 1,
  },
  reindeer: {
    g: '#e3edf8',
    line: '#a9c2dfd0',
    dust: '#ffffff',
    back: 'snow',
    sky: ['#0c1c4a', '#6f93cf'],
    spd: '#5f8fd0b0',
  },
  crawl: {
    g: '#ffe3c2',
    line: '#ffb8a0c0',
    dust: '#ffffffb0',
    back: 'nursery',
    sky: ['#d6f0fb', '#fdeef6'],
    spd: '#ff6fae90',
  },
  chair: {
    g: '#8fa0b0',
    line: '#76889ac0',
    dust: '#ffffffa0',
    back: 'office',
    sky: ['#eef3f6', '#dfe8ee'],
    spd: '#e8344f80',
  },
  krathong: { g: '#173a66', wet: 1, back: 'lanterns', sky: ['#070b26', '#2b3a7a'] },
  naga: { g: '#3a2f5e', wet: 1, back: 'mekong', sky: ['#1a1240', '#e0705a'] },
  banana: {
    g: '#b98a4e',
    line: '#99703acc',
    dust: '#ecd6a6b0',
    back: 'plantain',
    sky: ['#6cc4ee', '#eefbdc'],
  },
};

/* The order of the sports, step by step: plain ones first, then stranger ones, and plainer ones at the end (see dealSports). */
export const STEPS = [
  ['run'],
  ['swim'],
  ['sack', 'tuktuk', 'boat', 'banana'],
  ['chair', 'duck', 'buffalo', 'krathong', 'elephant'],
  ['snail', 'rocket', 'broom', 'carpet', 'cart'],
  ['catwalk', 'naga', 'crawl', 'dino', 'reindeer'],
  ['hurdles', 'bike', 'ski', 'horse', 'jetski', 'skate'],
];

/* people on foot, on a bicycle or swimming can tumble; vehicles, boats and big animals skid round instead */
export const TUMBLE = [
  'reindeer',
  'crawl',
  'catwalk',
  'banana',
  'run',
  'hurdles',
  'swim',
  'bike',
  'sack',
  'skate',
  'ski',
];

const PEEL = ['reindeer', 'crawl', 'catwalk', 'banana', 'run', 'hurdles', 'bike', 'sack', 'skate'];

const OFFLAND = ['krathong', 'naga', 'swim', 'boat', 'jetski', 'duck', 'rocket', 'carpet', 'broom'];

export const fits = (k, sport) =>
  k === 'peel'
    ? PEEL.includes(sport)
    : k === 'dog' || k === 'hens'
      ? !OFFLAND.includes(sport)
      : k === 'volcano'
        ? !['rocket', 'cart', 'catwalk', 'chair', 'crawl'].includes(sport)
        : true;

export const RAILS = Array.from({ length: 10 }, (_, i) => 0.09 + i * 0.09);
