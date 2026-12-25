/* What is written over the race: the sport, shouts, the top three, the countdown and the winner. */
import { MOUNT } from '../../draw/athlete.js';
import { headOf } from '../../draw/heads.js';
import { champion, queen } from '../../draw/people/champion.js';
import { EASE } from '../../lib/math.js';
import { SPORTS } from '../sports.js';

export function drawOverlay(v) {
  const { x, W, H, top, R, run, n, lead, now, sport, swim, cBar, cInk, od } = v;
  const smoky = v.oon && od.smoke > 0.45;
  if ((R.state === 'ready' || R.state === 'count') && n > 1) {
    const z = Math.min(H * 0.085, W * 0.062),
      t = 'รอบนี้: ' + SPORTS[sport];
    x.font = `700 ${z}px Mitr,sans-serif`;
    const tw = x.measureText(t).width + z * 1.6,
      Y = top * 0.55;
    x.fillStyle = cBar;
    x.beginPath();
    x.roundRect(W / 2 - tw / 2, Y - z * 0.9, tw, z * 1.8, z * 0.9);
    x.fill();
    x.strokeStyle = '#fff';
    x.lineWidth = z * 0.09;
    x.stroke();
    x.fillStyle = cInk;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(t, W / 2, Y + z * 0.06);
  }
  if (R.state === 'run' && R.t > 0.8 && lead.x != null && !smoky) {
    x.fillStyle = '#ffd91a';
    x.strokeStyle = '#2b0610';
    x.lineWidth = 3;
    const a = lead.x + lead.s * 0.07,
      y =
        lead.y -
        lead.s * (/broom|elephant|catwalk/.test(sport) ? 1.3 : MOUNT[sport] && !swim ? 1.18 : 1.1) +
        Math.sin(now / 110) * 4;
    x.beginPath();
    x.moveTo(a - 13, y - 18);
    x.lineTo(a + 13, y - 18);
    x.lineTo(a, y);
    x.closePath();
    x.stroke();
    x.fill();
  }
  {
    const q = R.pass && R.state === 'run' && now - R.pass.at < 1000 && R.pass.r;
    if (q && q.x != null && !(smoky && !R.pass.hot)) {
      const k = (now - R.pass.at) / 1000,
        z = Math.max(22, H * 0.06) * (k < 0.15 ? 0.6 + k * 3.6 : 1.14 - Math.min(0.14, k - 0.15)),
        a = q.x + q.s * 0.07,
        y = q.y - q.s * 1.2 - k * 14;
      x.globalAlpha = k > 0.75 ? (1 - k) * 4 : 1;
      x.font = `700 ${z}px Mitr,sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.lineJoin = 'round';
      x.lineWidth = z * 0.28;
      x.strokeStyle = R.pass.hot ? '#7d0820' : '#c4122f';
      x.fillStyle = R.pass.hot ? '#ffd91a' : '#fff';
      x.strokeText(R.pass.say, a, y);
      x.fillText(R.pass.say, a, y);
      x.globalAlpha = 1;
    }
  }
  if (R.state === 'run') {
    const o = [...run].sort((a, b) => b.p - a.p).slice(0, 3),
      u = Math.max(34, Math.min(58, W * 0.05));
    o.forEach((r, i) => {
      const a = W - (3 - i) * (u * 1.35) - 6,
        y = 10;
      x.fillStyle = i ? '#fff' : '#ffd91a';
      x.beginPath();
      x.roundRect(a, y, u * 1.25, u * 1.5, 10);
      x.fill();
      const h = headOf(r.f);
      if (smoky) {
        x.fillStyle = '#7d0820';
        x.font = `700 ${u * 0.8}px Mitr,sans-serif`;
        x.textAlign = 'center';
        x.fillText('?', a + u * 0.625, y + u * 0.62);
      } else if (h) x.drawImage(h.im, a + u * 0.12, y + 4, u, u);
      x.fillStyle = '#2b0610';
      x.font = `700 ${u * 0.32}px Mitr,sans-serif`;
      x.textAlign = 'center';
      x.fillText(`${i + 1}`, a + u * 0.625, y + u * 1.28);
    });
    x.fillStyle = '#2b061080';
    x.beginPath();
    x.roundRect(14, 14, W * 0.4, 12, 6);
    x.fill();
    x.fillStyle = '#ffd91a';
    x.beginPath();
    x.roundRect(14, 14, Math.max(12, W * 0.4 * Math.min(1, lead.p)), 12, 6);
    x.fill();
  }
  if (R.big) {
    x.font = `700 ${H * 0.34}px Mitr,sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineWidth = H * 0.03;
    x.strokeStyle = '#7d0820';
    x.fillStyle = '#ffd91a';
    x.lineJoin = 'round';
    x.strokeText(R.big, W / 2, H * 0.45);
    x.fillText(R.big, W / 2, H * 0.45);
  }
}
/* the winner alone: nobody else gets a prize, so nobody else is shown */
export function drawWinner(v) {
  const { x, W, H, R, now } = v;
  if (R.state === 'done') {
    const k = EASE.back(Math.min(1, (now - R.doneAt) / 500));
    x.fillStyle = '#2b0610b8';
    x.fillRect(0, 0, W, H);
    const slim = W < 700,
      step = Math.min(H * (slim ? 0.19 : 0.27), W * (slim ? 0.3 : 0.155)),
      cx = slim ? W * 0.5 : W * 0.27,
      by = slim ? H * 0.6 : H * 0.9,
      s = step * (slim ? 2.1 : 2.35);
    x.save();
    x.translate(cx, by);
    x.scale(k, k);
    x.fillStyle = '#ffd91a30';
    for (let i = 0; i < 14; i++) {
      x.save();
      x.translate(0, -s * 0.62);
      x.rotate(i * 0.4488 + now / 2600);
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(-s * 0.09, -s);
      x.lineTo(s * 0.09, -s);
      x.fill();
      x.restore();
    }
    /* the winner alone: nobody else gets a prize, so nobody else is shown */
    x.fillStyle = '#ffd91a45';
    x.beginPath();
    x.ellipse(0, 0, s * 0.42, s * 0.06, 0, 0, 7);
    x.fill();
    (R.sport === 'catwalk' ? queen : champion)(x, R.win, s, (now - R.doneAt) / 1000);
    x.restore();
    const tx = slim ? W / 2 : W * 0.745,
      ty = slim ? H * 0.79 : H * 0.42,
      fit = (t, y, m, c) => {
        let f = m;
        x.font = `700 ${f}px Mitr,sans-serif`;
        const mw = slim ? W * 0.9 : W * 0.45;
        f = Math.min(f, (f * mw) / x.measureText(t).width);
        x.font = `700 ${f}px Mitr,sans-serif`;
        x.fillStyle = c;
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText(t, tx, y);
      };
    fit(
      R.solo ? 'คนสุดท้าย คนที่ ' + R.place : 'ที่ 1 ' + SPORTS[R.sport],
      ty - H * (slim ? 0.11 : 0.17),
      H * (slim ? 0.045 : 0.08),
      '#fff',
    );
    fit(R.win.label, ty - H * (slim ? 0.02 : 0.03), H * (slim ? 0.09 : 0.15), '#ffd91a');
    if (R.prize) fit('ได้ ' + R.prize, ty + H * (slim ? 0.065 : 0.13), H * (slim ? 0.06 : 0.12), '#fff');
  }
}
