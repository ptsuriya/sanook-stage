/* The closing group photo: everybody lines up in the snow and dances until the picture is taken. */
import { champion } from '../draw/people/champion.js';
import { poly, twinkle } from '../draw/primitives.js';
import { SCENERY } from '../draw/scenery/index.js';
import { any } from '../lib/math.js';

const LEADER_HATS = [
  ['#e8344f', '#7d0820'],
  ['#2f9a4f', '#0c5433'],
];
const POSES_TO_PICK = ['wave', 'wave', 'clap', 'flex', 'dance'];
/** One to three rows, the front one first. Leaders stand in the middle of the front row. */
export function arrangeRows(people) {
  const leaders = people.filter((f) => f.leader);
  const others = people.filter((f) => !f.leader);
  const count = people.length <= 8 ? 1 : people.length <= 16 ? 2 : 3;
  if (count === 1) return [centred(leaders, others)];
  // the front row is a little shorter, so that the rows behind show between the heads
  const front = Math.max(0, Math.floor(people.length / count) - (count - 1) - leaders.length);
  const behind = others.slice(front);
  const rest = Math.ceil(behind.length / (count - 1));
  const rows = [centred(leaders, others.slice(0, front)), behind.slice(0, rest), behind.slice(rest)];
  return rows.filter((row) => row.length);
}
const centred = (leaders, others) => {
  const half = Math.floor(others.length / 2);
  return [...others.slice(0, half), ...leaders, ...others.slice(half)];
};
export function makeGroup(people) {
  const leaders = people.filter((f) => f.leader);
  let no = 0;
  const member = (f) => ({
    f,
    no: ++no,
    ph: 0,
    festive: true,
    leader: !!f.leader,
    hat: f.leader ? LEADER_HATS[f === leaders[0] ? 0 : 1] : null,
    o: Math.random() * 6,
    flip: Math.random() < 0.5,
    pose: f.leader ? 'wave' : any(POSES_TO_PICK),
  });
  return { t0: performance.now(), rows: arrangeRows(people).map((row) => row.map(member)) };
}
/* z.count and z.countAt show the countdown; z.shot is the moment of the picture, when everybody holds still */
export function drawGroup(x, W, H, now, z, sign) {
  const top = H * 0.4,
    cap = W < H * 1.15 ? 7 : 14,
    rows = [...z.rows].reverse().flatMap((L) => {
      const k = Math.ceil(L.length / cap);
      return Array.from({ length: k }, (_, q) =>
        L.slice(Math.floor((L.length * q) / k), Math.floor((L.length * (q + 1)) / k)),
      );
    }),
    plan = rows.map((L) => ({ L, gap: (W * 0.95) / (L.length + 0.25) })),
    layout = (max) => {
      plan.forEach((p) => (p.s = Math.min(max, p.gap / 0.5)));
      let y = H * 0.985;
      for (let q = plan.length - 1; q >= 0; q--) {
        plan[q].y = y;
        if (q) y -= 1.13 * plan[q].s - 0.5 * plan[q - 1].s;
      }
      return H * 0.985 - y + 1.2 * plan[0].s;
    },
    t = (now - z.t0) / 1000,
    held = !!z.shot;
  let max = H * 0.4;
  while (layout(max) > H * 0.8 && max > 20) max *= 0.97;
  let g = x.createLinearGradient(0, 0, 0, top);
  g.addColorStop(0, '#0c1c4a');
  g.addColorStop(1, '#6f93cf');
  x.fillStyle = g;
  x.fillRect(0, 0, W, top + 2);
  SCENERY.snow(x, W, top, 0, now);
  x.fillStyle = '#e8f1fa';
  x.fillRect(0, top * 0.94, W, H);
  for (let i = 0; i < 5; i++) {
    x.fillStyle = i % 2 ? '#ffffff' : '#d6e5f3';
    x.beginPath();
    x.ellipse(W * (0.1 + 0.22 * i), H * (0.52 + 0.1 * i), W * 0.34, H * 0.06, 0, 0, 7);
    x.fill();
  }
  for (const d of [-1, 1])
    for (let i = 1; i >= 0; i--) {
      const h = H * (0.5 - 0.12 * i),
        X = W / 2 + d * (W * 0.475 - i * W * 0.09),
        y = H * (0.72 - i * 0.1);
      for (let k = 0; k < 3; k++) {
        const w = h * (0.3 - k * 0.065),
          Y = y - h * (0.1 + k * 0.24);
        poly(
          x,
          [
            [X - w, Y],
            [X, Y - h * 0.4],
            [X + w, Y],
          ],
          '#16764a',
          3,
        );
        poly(
          x,
          [
            [X - w * 0.42, Y - h * 0.232],
            [X, Y - h * 0.4],
            [X + w * 0.42, Y - h * 0.232],
            [X, Y - h * 0.19],
          ],
          '#fff',
        );
      }
      twinkle(x, X, y - h * 1.0, h * 0.07, '#ffd91a');
    }
  const SIGN = sign,
    m = Math.min(W * 0.029, H * 0.075);
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = `700 ${m * 1.5}px Mitr,sans-serif`;
  x.lineJoin = 'round';
  x.lineWidth = m * 0.34;
  x.strokeStyle = '#7d0820';
  x.strokeText(SIGN, W / 2, H * 0.085);
  x.fillStyle = '#ffd91a';
  x.fillText(SIGN, W / 2, H * 0.085);
  for (const { L, gap: g0, s, y } of plan) {
    const gap = Math.min(g0, s * 0.62);
    L.forEach((r, i) => {
      const X = W / 2 + (i - (L.length - 1) / 2) * gap,
        T = held ? (z.shot - z.t0) / 1000 + r.o : t + r.o;
      x.fillStyle = '#2b061030';
      x.beginPath();
      x.ellipse(X, y, s * 0.17, s * 0.03, 0, 0, 7);
      x.fill();
      x.save();
      x.translate(X, y);
      champion(x, r, s, T, r.pose);
      x.restore();
    });
  }
  if (z.count) {
    const k = (now - z.countAt) / 800;
    x.globalAlpha = Math.max(0, 1 - k * k * 0.7);
    const q = H * 0.36 * (1.25 - Math.min(1, k * 4) * 0.25);
    x.font = `700 ${q}px Mitr,sans-serif`;
    x.lineWidth = q * 0.12;
    x.strokeStyle = '#7d0820';
    x.strokeText(z.count, W / 2, H * 0.44);
    x.fillStyle = '#fff';
    x.fillText(z.count, W / 2, H * 0.44);
    x.globalAlpha = 1;
  }
  if (z.shot) {
    const k = (now - z.shot) / 520;
    if (k < 1) {
      x.fillStyle = `rgba(255,255,255,${(1 - k).toFixed(2)})`;
      x.fillRect(0, 0, W, H);
    }
  }
}
