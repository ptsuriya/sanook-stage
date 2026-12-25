/* A person already drawn, seen again: warmed up in a numbered shirt and waiting for the races. */
import { champion } from './people/champion.js';
import { disc } from './primitives.js';
import { outlined } from './text.js';

const CROWD_COLORS = ['#ffd91a', '#fff', '#2f9a4f', '#ff8a3c', '#f7b7c3', '#8fd3ff'];
const drawStand = (x, W, H, top, now) => {
  const b = W * 0.075;
  const sky = x.createLinearGradient(0, 0, 0, top);
  sky.addColorStop(0, '#2f9fd8');
  sky.addColorStop(1, '#bfe8f7');
  x.fillStyle = sky;
  x.fillRect(0, 0, W, top);
  x.fillStyle = '#7d0820';
  x.fillRect(0, H * 0.24, W, top);
  for (let q = 0; q < 4; q++)
    for (let i = -1; i < 15; i++) {
      const X = (i + (q % 2) * 0.5) * b;
      const Y = H * 0.285 + q * b * 0.95 - Math.abs(Math.sin(now / 260 + i * 1.7 + q)) * b * 0.16;
      x.fillStyle = CROWD_COLORS[(i * 5 + q * 2 + 20) % 6];
      x.fillRect(X - b * 0.3, Y + b * 0.2, b * 0.6, b * 0.8);
      disc(x, X, Y, b * 0.25, ['#f0bd92', '#d99a66', '#ffd9b5'][(i + q + 3) % 3]);
    }
};
export function drawWaiting(x, W, H, t, now, runner) {
  const top = H * 0.5;
  drawStand(x, W, H, top, now);
  x.fillStyle = '#ffd91a';
  x.fillRect(0, top - H * 0.03, W, H * 0.055);
  x.fillStyle = '#c65a3a';
  x.fillRect(0, top + H * 0.025, W, H);
  x.fillStyle = '#ffffffb0';
  for (const y of [0.62, 0.74, 0.88]) x.fillRect(0, H * y, W, 2.5);
  const s = Math.min(H * 0.7, W * 0.95);
  const u = t % 7;
  x.fillStyle = '#2b061045';
  x.beginPath();
  x.ellipse(W * 0.47, H * 0.93, s * 0.2, s * 0.032, 0, 0, 7);
  x.fill();
  x.save();
  x.translate(W * 0.47, H * 0.93);
  champion(x, runner, s, t, u < 3 ? 'wave' : u < 5 ? 'flex' : 'clap');
  x.restore();
  outlined(x, 'พร้อมลงแข่ง!', W / 2, H * 0.075, W * 0.075, '#fff', '#7d0820');
}
