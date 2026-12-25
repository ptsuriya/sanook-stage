/* the endless sheet: distances are in screen widths. It hangs from the covering's right edge and hides the picture until its tail has gone by */
import { wrapOf } from '../draw/boxes.js';
import { newCanvas } from '../draw/hats.js';

const SHEET = {
  len: 4.75,
  stops: [
    [0.62, 'ยังไม่หมด'],
    [2, 'ยาวไปไหน'],
    [4.4, 'ใกล้แล้วมั้ง'],
  ],
};

export const sheetStep = (z, W, w, h, bs, jit, s, away) => {
  const lw = Math.ceil(W / 2 / bs + w / 2 + 30),
    q = bs * Math.min(1.5, devicePixelRatio || 1),
    c = z.c,
    x = c.getContext('2d'),
    bw = Math.round(lw * q),
    bh = Math.round(h * q);
  if (c.width !== bw || c.height !== bh) {
    c.width = bw;
    c.height = bh;
    c.style.cssText = `position:absolute;right:0;top:0;width:${lw}px;height:${h}px`;
  }
  c.style.transform = `translateY(${Math.sin(s * 47) * 2 * jit}px)`;
  x.setTransform(q, 0, 0, q, 0, 0);
  x.clearRect(0, 0, lw, h);
  const D = (away * W) / bs,
    L = lw - D,
    R = L + (SHEET.len * W) / bs,
    st = w * 0.62,
    [, a, b, c1, d, e] = z.wrap,
    end = Math.min(lw, R);
  if (D < 1 || R < -20) return;
  x.save();
  x.beginPath();
  x.moveTo(L - w * 0.1, 0);
  if (R < lw) for (let k = 0; k <= 12; k++) x.lineTo(R + (k % 2 ? -w * 0.05 : 0), (h * k) / 12);
  else {
    x.lineTo(end, 0);
    x.lineTo(end, h);
  }
  x.lineTo(L - w * 0.1, h);
  x.closePath();
  x.clip();
  x.fillStyle = a;
  x.fillRect(L - w * 0.1, 0, end - L + w * 0.1, h);
  x.fillStyle = b;
  x.fillRect(0, 0, lw, h * 0.05);
  x.fillRect(0, h * 0.95, lw, h * 0.05);
  x.fillStyle = d;
  x.fillRect(0, h * 0.36, lw, h * 0.28);
  x.fillStyle = e;
  x.fillRect(0, h * 0.36, lw, h * 0.03);
  x.fillRect(0, h * 0.61, lw, h * 0.03);
  const says = SHEET.stops.map(([v, t]) => [Math.round(((v * W) / bs - lw * 0.55) / st), t]),
    last = Math.floor((R - L) / st) - 1;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.lineJoin = 'round';
  for (let n = Math.max(1, Math.floor(-L / st)); n * st + L < end + st && n <= last + 1; n++) {
    const X = L + n * st,
      t = n === last ? 'หมดแล้วจ้า' : says.find((v) => v[0] === n)?.[1];
    const g = x.createLinearGradient(X - st * 0.5, 0, X - st * 0.3, 0);
    g.addColorStop(0, '#2b061055');
    g.addColorStop(1, '#2b061000');
    x.fillStyle = g;
    x.fillRect(X - st * 0.5, 0, st * 0.2, h);
    x.fillStyle = '#ffffff90';
    for (const y of [0.14, 0.26, 0.74, 0.86])
      for (const k of [-0.25, 0.25]) {
        x.beginPath();
        x.arc(X + st * (k + (y === 0.26 || y === 0.74 ? 0.25 : 0)), h * y, w * 0.028, 0, 7);
        x.fill();
      }
    if (n > last) continue;
    x.font = `700 ${t ? w * 0.105 : w * 0.17}px Mitr,sans-serif`;
    x.lineWidth = w * 0.035;
    x.strokeStyle = '#2b0610';
    x.strokeText(t || n + ' ม.', X, h * 0.505);
    x.fillStyle = t ? '#ffd91a' : d === '#fff' ? c1 : '#fff';
    x.fillText(t || n + ' ม.', X, h * 0.505);
  }
  x.restore();
};
export const makeSheet = (skin) => ({ c: newCanvas(1, 1), wrap: wrapOf(skin) });
