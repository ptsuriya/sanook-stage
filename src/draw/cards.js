/* The uninvited guest, and the pictures on the menu. */
import { drawFruit, drawHead } from './faces.js';

/* four gags, each once a round. santa: somebody who was not invited comes out first, and the hostesses throw that card away.
   brush: the picture comes out pale, and they powder the colour back into it.
   snow: a load of snow comes down on the picture and on them, and they rub it clear.
   long: the wrapping is one endless sheet, and the pink hostess has to walk off the screen with it */
export const drawSantaCard = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h200v240H0z" fill="#1d4f8f"/><circle cx="100" cy="118" r="92" fill="#fff" opacity=".14"/><g fill="#fff"><circle cx="24" cy="36" r="4"/><circle cx="60" cy="18" r="3"/><circle cx="176" cy="30" r="4"/><circle cx="184" cy="92" r="3"/><circle cx="16" cy="110" r="3"/><circle cx="150" cy="14" r="3"/><circle cx="30" cy="72" r="2.500"/></g><path d="M14 240c0-52 34-72 86-72s86 20 86 72z" fill="#d3213c" stroke="#7d0820" stroke-width="3"/><path d="M88 190h24v50H88z" fill="#fff"/><circle cx="100" cy="112" r="50" fill="#f6c79b"/><path d="M50 112c-6 56 20 88 50 92 30-4 56-36 50-92-8 14-24 20-50 20s-42-6-50-20z" fill="#fff" stroke="#d5dfe6" stroke-width="2"/><path d="M68 134c8-14 24-14 32-4 8-10 24-10 32 4-10 10-24 10-32 2-8 8-22 8-32-2z" fill="#fff" stroke="#d5dfe6" stroke-width="2"/><path d="M84 146q16 18 32 0z" fill="#8a2418"/><circle cx="100" cy="118" r="10" fill="#e8806f"/><g fill="#ff8a94" opacity=".7"><circle cx="66" cy="118" r="9"/><circle cx="134" cy="118" r="9"/></g><path d="M74 102q8-10 16 0M110 102q8-10 16 0" stroke="#2b0610" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M70 88q10-8 20-2M110 86q10-6 20 2" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 76C54 34 84 10 116 18c24 6 38 28 46 56-14-14-26-18-36-14 10 8 22 8 24 18z" fill="#e8344f" stroke="#7d0820" stroke-width="3"/><rect x="42" y="66" width="116" height="24" rx="12" fill="#fff" stroke="#d5dfe6" stroke-width="2"/><circle cx="164" cy="78" r="13" fill="#fff" stroke="#d5dfe6" stroke-width="2"/></svg>`;

/* menu pictures: the box pops open on a smiling head; the slip slides out from behind its plate */
export const menuGift = `<svg class="mg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-100-60h500v320h-500z" fill="#f7b7c3"/><circle cx="150" cy="112" r="96" fill="#fff" opacity=".3"/><ellipse cx="150" cy="190" rx="84" ry="7" fill="#2b0610" opacity=".2"/>
<g class="bits">${[
  [62, 60, '#ffd91a'],
  [92, 26, '#0fb5ae'],
  [122, 46, '#fff'],
  [182, 42, '#e8344f'],
  [210, 24, '#ffd91a'],
  [238, 58, '#2f6fc4'],
  [76, 92, '#e8344f'],
  [226, 92, '#0fb5ae'],
]
  .map(
    ([x, y, c], i) =>
      `<rect x="${x}" y="${y}" width="11" height="7" rx="1.5" fill="${c}" transform="rotate(${i * 37} ${x} ${y})"/>`,
  )
  .join('')}</g>
<g class="who1"><svg x="112" y="42" width="76" height="80" viewBox="20 3 160 165.5">${drawHead(3).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>
<g class="body"><path d="M88 108h124v80H88z" fill="#c4122f"/><path d="M88 108h36v80H88z" fill="#8d0a25"/><path d="M138 108h24v80h-24z" fill="#ffd91a"/><path d="M138 108h8v80h-8z" fill="#dba90a"/></g>
<g class="lid"><path d="M80 84h140v28H80z" fill="#e8344f"/><path d="M80 106h140v6H80z" fill="#8d0a25"/><path d="M138 84h24v28h-24z" fill="#ffd91a"/><path d="M150 82c-36 4-54-10-46-26s40-4 46 26c6-30 38-42 46-26s-10 30-46 26z" fill="#ffd91a"/><path d="M146 77c-18 0-32-7-28-14s22 0 28 14zM154 77c18 0 32-7 28-14s-22 0-28 14z" fill="#dba90a"/><circle cx="150" cy="81" r="9" fill="#ffd91a" stroke="#dba90a" stroke-width="3"/></g></svg>`;

export const menuPlate = `<svg class="mp" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-100-60h500v320h-500z" fill="#0fb5ae"/><circle cx="150" cy="100" r="110" fill="#fff" opacity=".18"/>
<g class="slip"><rect x="92" y="24" width="116" height="152" rx="12" fill="#ffd91a"/><rect x="99" y="31" width="102" height="138" rx="7" fill="#fff"/><text x="150" y="94" text-anchor="middle" font-size="36" font-weight="700" fill="#c4122f">ได้</text><text x="150" y="136" text-anchor="middle" font-size="30" font-weight="700" fill="#c4122f">รางวัล!</text></g>
<g class="plate"><rect x="88" y="20" width="124" height="160" rx="14" fill="#fff"/><svg x="95" y="27" width="110" height="146" viewBox="25 0 150 200">${drawFruit(0).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><circle cx="114" cy="46" r="19" fill="#ffd91a" stroke="#fff" stroke-width="2"/><text x="114" y="54" text-anchor="middle" font-size="23" font-weight="700" fill="#2b0610">7</text></g></svg>`;
