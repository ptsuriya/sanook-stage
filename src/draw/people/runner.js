/* one runner; origin at the feet, s = body height */
import { headOf } from '../heads.js';
import { KIT } from '../kit.js';

export const runner = (x, r, s, sp, cheer) => {
  const [c1, c2] = KIT[(r.no - 1) % KIT.length],
    q = r.ph,
    skin = '#f0bd92',
    seg = (x0, y0, a1, l1, a2, l2, w, c, foot) => {
      const x1 = x0 + Math.sin(a1) * l1,
        y1 = y0 + Math.cos(a1) * l1,
        x2 = x1 + Math.sin(a2) * l2,
        y2 = y1 + Math.cos(a2) * l2;
      x.beginPath();
      x.moveTo(x0, y0);
      x.lineTo(x1, y1);
      x.lineTo(x2, y2);
      if (!foot) {
        x.strokeStyle = '#2b061066';
        x.lineWidth = w * 1.28;
        x.stroke();
      }
      x.strokeStyle = c;
      x.lineWidth = w;
      x.stroke();
      if (foot) {
        x.strokeStyle = '#fff';
        x.lineWidth = w * 0.95;
        x.beginPath();
        x.moveTo(x2 - s * 0.02, y2);
        x.lineTo(x2 + s * 0.075, y2 - s * 0.012);
        x.stroke();
      } else {
        x.fillStyle = skin;
        x.beginPath();
        x.arc(x2, y2, w * 0.62, 0, 7);
        x.fill();
      }
    };
  const bob = cheer ? -Math.abs(Math.sin(q)) * s * 0.16 : -Math.abs(Math.cos(q)) * s * 0.05 * sp,
    L = 0.13 * s,
    hy = -0.27 * s + bob,
    sy = -0.5 * s + bob,
    lean = 0.16 * sp;
  x.lineCap = x.lineJoin = 'round';
  const idle = 1 - sp; /* standing: limbs hang at the sides; running: they swing from the middle */
  const leg = (o, c) => {
    const d = o ? -1 : 1,
      a = cheer ? d * 0.22 : Math.sin(q + o) * 0.95 * sp,
      k = cheer ? 0 : Math.max(0, Math.cos(q + o)) * 1.5 * sp;
    if (r.air > 0.15 && !cheer) {
      o ? seg(0, hy, -0.95, L, -1.9, L, s * 0.07, c, true) : seg(0, hy, 1.25, L, 1.05, L, s * 0.07, c, true);
      return;
    }
    seg(d * s * 0.045 * idle, hy, a, L, a - k, L, s * 0.07, c, true);
  };
  const arm = (o, c) => {
    const d = o ? 1 : -1;
    if (cheer) {
      const v = Math.sin(q * 1.5 + o) * 0.14;
      seg(
        d * s * 0.085,
        sy + s * 0.05,
        Math.PI - d * (1.25 + v),
        s * 0.17,
        Math.PI - d * (0.12 + v),
        s * 0.2,
        s * 0.06,
        c,
      );
      return;
    }
    const a = Math.sin(q + o) * 1.05 * sp + d * 0.42 * idle;
    seg(
      lean * s * 0.22 + d * s * 0.095 * idle,
      sy + s * 0.03,
      a,
      s * 0.115,
      a + 1.45 * sp - d * 0.3 * idle,
      s * 0.115,
      s * 0.058,
      c,
    );
  };
  if (!cheer) arm(0, sp ? c2 : c1);
  leg(Math.PI, '#d99a66');
  x.fillStyle = c1;
  x.save();
  x.translate(0, hy);
  x.rotate(lean);
  x.beginPath();
  x.roundRect(-s * 0.095, -s * 0.27, s * 0.19, s * 0.27, s * 0.06);
  x.fill();
  x.fillStyle = c2;
  x.beginPath();
  x.roundRect(-s * 0.1, -s * 0.06, s * 0.2, s * 0.09, s * 0.03);
  x.fill();
  x.fillStyle = '#fff';
  x.beginPath();
  x.roundRect(-s * 0.065, -s * 0.2, s * 0.13, s * 0.1, s * 0.015);
  x.fill();
  x.fillStyle = '#2b0610';
  x.font = `700 ${s * 0.085}px Mitr,sans-serif`;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(r.no, 0, -s * 0.148);
  x.restore();
  leg(0, skin);
  if (!cheer) arm(Math.PI, c1);
  const h = headOf(r.f),
    hs = s * 0.5;
  x.save();
  x.translate(lean * s * 0.42, sy - s * 0.04);
  x.rotate(cheer ? Math.sin(q) * 0.14 : Math.sin(q * 2) * 0.05 * sp + lean * 0.35);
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
      x.fillStyle = c1 === '#ffffff' || c1 === '#ffd91a' ? '#2b0610' : '#fff';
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
  if (cheer) {
    arm(0, c1);
    arm(Math.PI, c1);
  }
};
