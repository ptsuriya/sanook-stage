/* Everything the athletes run past and on. v is the view of one frame, made in scene.js. */
import { SCENERY } from '../../draw/scenery/index.js';
import { chance } from '../../lib/math.js';
import { RAILS } from '../sports.js';

export function drawStadium(v) {
  const { x, W, top, scroll, now, R, th, cBar, cInk, banner } = v;
  let g = x.createLinearGradient(0, 0, 0, top);
  g.addColorStop(0, th.sky?.[0] || '#2f9fd8');
  g.addColorStop(1, th.sky?.[1] || '#bfe8f7');
  x.fillStyle = g;
  x.fillRect(0, 0, W, top);
  const sy = top * 0.42,
    bw = top * 0.1;
  if (th.back) SCENERY[th.back](x, W, top, scroll, now);
  else {
    x.fillStyle = '#7d0820';
    x.fillRect(0, sy, W, top - sy);
  }
  for (let row = th.press ? 4 : th.back ? 3 : 0; row < 4; row++) {
    const o = (((scroll * 0.45 + row * bw * 0.5) % (bw * 14)) + bw * 14) % (bw * 14);
    for (let i = -1; i * bw - o < W + bw * 14; i++) {
      const cx = i * bw - o;
      if (cx < -bw || cx > W + bw) continue;
      const k = ((i % 14) + 14) % 14,
        cyy =
          sy +
          bw * (0.75 + row * 1.12) -
          Math.abs(Math.sin(now / 220 + k * 1.7 + row)) *
            bw *
            (R.state === 'run' || R.state === 'finish' ? 0.28 : 0.07);
      x.fillStyle = ['#ffd91a', '#fff', '#0fb5ae', '#ff8a3c', '#f7b7c3', '#7cc653', '#4a8be0'][
        (k * 3 + row) % 7
      ];
      x.fillRect(cx - bw * 0.3, cyy + bw * 0.18, bw * 0.6, bw * 0.75);
      x.fillStyle = (th.space ? ['#8ee06a', '#6fd3c4', '#b9f08a'] : ['#f0bd92', '#d99a66', '#ffd9b5'])[
        (k + row) % 3
      ];
      x.beginPath();
      x.arc(cx, cyy, bw * 0.24, 0, 7);
      x.fill();
      if ((k + row) % 2) {
        x.fillStyle = '#e8344f';
        x.beginPath();
        x.moveTo(cx - bw * 0.24, cyy - bw * 0.08);
        x.lineTo(cx + bw * 0.1, cyy - bw * 0.52);
        x.lineTo(cx + bw * 0.24, cyy - bw * 0.08);
        x.fill();
        x.fillStyle = '#fff';
        x.fillRect(cx - bw * 0.26, cyy - bw * 0.14, bw * 0.52, bw * 0.1);
        x.fillRect(cx + bw * 0.04, cyy - bw * 0.58, bw * 0.13, bw * 0.13);
      }
    }
  }
  x.fillStyle = cBar;
  x.fillRect(0, top - top * 0.13, W, top * 0.13);
  x.fillStyle = cInk;
  x.font = `700 ${top * 0.085}px Mitr,sans-serif`;
  x.textAlign = 'left';
  x.textBaseline = 'middle';
  for (let i = -1, u = top * 1.6, o = (((scroll * 0.8) % u) + u) % u; i * u - o < W; i++)
    x.fillText((i + Math.floor((scroll * 0.8) / u)) % 2 ? banner : 'สู้ๆ ไปให้สุด', i * u - o, top - top * 0.06);
}
export function drawTrack(v) {
  const { x, W, H, top, scroll, span, now, th, wet, swim } = v;
  x.fillStyle = th.g;
  x.fillRect(0, top, W, H - top);
  if (th.space)
    for (let i = 0; i < 60; i++) {
      const X =
        (((chance(i + 200) * W * 1.1 - scroll * (0.5 + 0.5 * chance(i + 20))) % (W * 1.1)) + W * 1.1) %
        (W * 1.1);
      x.fillStyle = '#ffffff80';
      x.fillRect(X, top + chance(i + 300) * (H - top), 2 + chance(i) * 5, 2);
    }
  if (wet) {
    x.strokeStyle = '#ffffff38';
    x.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const y = top + ((H - top) * (i + 0.5)) / 9;
      x.beginPath();
      for (let X = 0; X <= W; X += 16) {
        const Y = y + Math.sin((X + scroll) * 0.022 + now / 420 + i * 1.7) * 5;
        X ? x.lineTo(X, Y) : x.moveTo(X, Y);
      }
      x.stroke();
    }
  }
  for (let i = 0; i <= 8; i++) {
    const y = top + 6 + (H - top - 12) * Math.pow(i / 8, 1.25);
    if (swim) {
      const u = 26,
        o = ((scroll % (u * 2)) + u * 2) % (u * 2);
      for (let k = -1; k * u - o < W + u; k++) {
        x.fillStyle = k % 2 ? '#e8344f' : '#fff';
        x.beginPath();
        x.roundRect(k * u - o, y - 3 + Math.sin(now / 300 + k * 0.6) * 1.5, u - 4, 6, 3);
        x.fill();
      }
    } else {
      if (wet && i % 8) continue;
      x.strokeStyle = th.line || '#ffffffb0';
      x.lineWidth = 2;
      x.setLineDash(th.dash && i % 8 ? [40, 34] : []);
      x.lineDashOffset = scroll % 74;
      x.beginPath();
      x.moveTo(0, y);
      x.lineTo(W, y);
      x.stroke();
      x.setLineDash([]);
    }
  }
  x.fillStyle = wet ? '#ffffff12' : '#ffffff30';
  for (let i = 0, u = span / 12, o = ((scroll % u) + u) % u; i * u - o < W + u; i++) {
    x.beginPath();
    const a = i * u - o;
    x.moveTo(a + 40, top);
    x.lineTo(a + 48, top);
    x.lineTo(a - 22, H);
    x.lineTo(a - 36, H);
    x.fill();
  }
}
export function drawLines(v) {
  const { x, W, H, top, sx, now, R, sport, cBar, cInk } = v;
  const line = (p, check) => {
    const a = sx(p);
    if (a < -150 || a > W + 150) return;
    const c = (H - top) / 14;
    for (let i = 0; i < 14; i++)
      for (let j = 0; j < (check ? 3 : 1); j++) {
        x.fillStyle = check && (i + j) % 2 ? '#2b0610' : '#fff';
        const y = top + i * c,
          k = (t) => a + 40 - 62 * ((t - top) / (H - top));
        x.beginPath();
        x.moveTo(k(y) + j * 14, y);
        x.lineTo(k(y) + j * 14 + 14, y);
        x.lineTo(k(y + c) + j * 14 + 14, y + c);
        x.lineTo(k(y + c) + j * 14, y + c);
        x.fill();
      }
    if (check) {
      x.fillStyle = '#2b0610';
      x.fillRect(a + 34, top - top * 0.5, 8, top * 0.5);
      x.fillStyle = cBar;
      x.fillRect(a - 30, top - top * 0.66, 136, top * 0.2);
      x.fillStyle = cInk;
      x.font = `700 ${top * 0.12}px Mitr,sans-serif`;
      x.textAlign = 'center';
      x.fillText('เส้นชัย', a + 38, top - top * 0.555);
    }
  };
  line(0);
  if (sport === 'hurdles')
    RAILS.forEach((hp, h) => {
      const a = sx(hp);
      if (a < -200 || a > W + 160) return;
      const n = 7;
      for (let i = 0; i < n; i++) {
        const t0 = (i + 0.12) / n,
          t1 = (i + 0.88) / n,
          y0 = top + (H - top) * t0,
          y1 = top + (H - top) * t1,
          x0 = a + 40 - 62 * t0,
          x1 = a + 40 - 62 * t1,
          z = (H - top) * (0.1 + 0.05 * t1),
          f = Math.max(0, Math.min(1, (now - (R.down?.[h * 7 + i] ?? 9e15)) / 260)) * 1.5,
          dx = Math.sin(f) * z,
          dy = Math.cos(f) * z;
        x.strokeStyle = '#2b061055';
        x.lineWidth = 4;
        x.beginPath();
        x.moveTo(x0, y0);
        x.lineTo(x0 + dx, y0 - dy);
        x.moveTo(x1, y1);
        x.lineTo(x1 + dx, y1 - dy);
        x.stroke();
        x.lineWidth = 9;
        x.strokeStyle = '#fff';
        x.beginPath();
        x.moveTo(x0 + dx, y0 - dy);
        x.lineTo(x1 + dx, y1 - dy);
        x.stroke();
        x.strokeStyle = '#e8344f';
        x.setLineDash([9, 9]);
        x.beginPath();
        x.moveTo(x0 + dx, y0 - dy);
        x.lineTo(x1 + dx, y1 - dy);
        x.stroke();
        x.setLineDash([]);
      }
    });
  line(1, true);
}
