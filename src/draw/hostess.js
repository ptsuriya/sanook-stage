/* the two hostesses, waist up; arms are drawn live (stage/arms.js) so the elbows can bend */
export const drawGirl = (j, js, k, h, hl, long) => `<svg viewBox="0 0 200 330" aria-hidden="true">
<g class="hair">${`<path d="${long ? 'M42 70c0-64 92-64 92 0 0 40 14 80 10 112-32 14-80 14-112 0-4-32 10-72 10-112z' : 'M38 72c0-68 100-68 100 0 0 26 6 46-4 60-28 8-64 8-92 0-10-14-4-34-4-60z'}" fill="${h}"/>`}</g>
<path d="M52 236h72l12 94H40z" fill="${k}"/><path d="M76 104h24v32H76z" fill="#e0a674"/>
<path d="M42 154q8-22 38-26l8 14 8-14q30 4 38 26l-10 90q-36 12-72 0z" fill="${j}"/><path d="M42 154q4-14 18-20l-2 114-6-4z" fill="${js}"/>
<path d="M76 128l12 54 12-54-12 12z" fill="#fff"/><path d="M76 126l-12 16 24 46zM100 126l12 16-24 46z" fill="${js}"/><g fill="#ffd91a"><circle cx="88" cy="206" r="4"/><circle cx="88" cy="226" r="4"/></g>
<g class="head"><path d="M53 66c0-48 70-48 70 0 0 34-15 52-35 52S53 100 53 66z" fill="#f6c79b"/><path d="M53 66c0 34 15 52 35 52-16-10-24-28-24-54z" fill="#e0a674" opacity=".45"/>
<path d="M47 80C40 18 78 14 94 18c32 2 42 28 36 62-4-20-12-30-26-34-14 12-36 12-44 14-7 4-10 12-13 20z" fill="${h}"/><path d="M64 32q18-10 40-4" stroke="${hl}" stroke-width="5" fill="none" stroke-linecap="round"/>
<g class="eyes"><g fill="#2b0610"><ellipse cx="75" cy="75" rx="5" ry="6.5"/><ellipse cx="102" cy="75" rx="5" ry="6.5"/></g><g fill="#fff"><circle cx="77" cy="72.5" r="2"/><circle cx="104" cy="72.5" r="2"/></g><path d="M68 72l-6-4M109 72l6-4" stroke="#2b0610" stroke-width="3" stroke-linecap="round"/></g>
<g fill="#ff8a94" opacity=".6"><circle cx="66" cy="89" r="6.5"/><circle cx="111" cy="89" r="6.5"/></g>
<g fill="none" stroke="#2b0610" stroke-width="3" stroke-linecap="round"><path class="mood smile" d="M66 63q8-6 16-1M95 62q8-5 16 1"/><path class="mood shock" d="M65 52q9-8 18-2M94 50q9-6 18 2"/><path class="mood effort" d="M66 64l16-8M95 56l16 8"/><path class="mood sad" d="M66 65l16-6M95 59l16 6"/><path class="mood happy" d="M66 58q8-7 16-1M95 57q8-6 16 1M68 77q7-10 14 0M95 77q7-10 14 0"/></g>
<g class="mood shock"><ellipse cx="88" cy="101" rx="10" ry="13" fill="#7d0820"/><ellipse cx="88" cy="108" rx="6" ry="5" fill="#ff7a8c"/></g>
<g class="mood smile"><path d="M76 94q12 16 25 0z" fill="#c4122f"/><path d="M80 95h17l-3 4H83z" fill="#fff"/></g>
<g class="mood effort"><rect x="77" y="94" width="23" height="11" rx="5" fill="#fff" stroke="#c4122f" stroke-width="3"/><path d="M85 95v9M92 95v9M78 99.5h21" stroke="#d9b0b6" stroke-width="1.5"/></g>
<g class="mood happy"><path d="M73 91q15 28 31 0z" fill="#a50d26"/><path d="M77 92h23l-3 5H80z" fill="#fff"/><ellipse cx="88" cy="104" rx="7" ry="3" fill="#ff7a8c"/></g>
<path class="mood sad" d="M79 104q9-10 19 0" fill="none" stroke="#c4122f" stroke-width="4" stroke-linecap="round"/><path d="M50 34C54-4 82-32 108-24c20 6 30 22 32 42-12-12-22-14-30-12 12 8 16 18 16 28z" fill="#e8344f" stroke="#7d0820" stroke-width="2.500"/><rect x="42" y="24" width="94" height="20" rx="10" fill="#fff" stroke="#d5dfe6" stroke-width="1.5"/><circle cx="140" cy="20" r="10" fill="#fff" stroke="#d5dfe6" stroke-width="1.500"/></g></svg>`;

export const GIRLS = [
  ['#f7b7c3', '#e08a9c', '#2b0610', '#2a1a1a', '#6b4a4a', true],
  ['#0fb5ae', '#0a8f8b', '#ffffff', '#5a2d16', '#9a5a34', false],
];

export const COAT = [
  ['#f7b7c3', '#e08a9c'],
  ['#0fb5ae', '#0a8f8b'],
];

const girlPics = {};

export const girlPic = (i, mood) =>
  (girlPics[i + mood] ??= (() => {
    const im = new Image();
    im.src =
      'data:image/svg+xml,' +
      encodeURIComponent(
        drawGirl(...GIRLS[i])
          .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="1110" ')
          .replace('0 0 200 330', '0 -40 200 370')
          .replace(
            '>',
            `><style>.mood{display:none}.${mood}{display:inline}${mood === 'happy' ? '.eyes{display:none}' : ''}</style>`,
          ),
      );
    return im;
  })());
