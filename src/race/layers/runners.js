/* The athletes: where each one is, what happens to them, and how they are drawn. */
import { hit, tone } from '../../audio/engine.js';
import { MOUNT, athlete } from '../../draw/athlete.js';
import { flame } from '../../draw/effects.js';
import { mix } from '../../lib/math.js';
import { RAILS } from '../sports.js';

const running = (v) => v.live || v.R.state === 'finish';
/** Sets x, y and the height s on screen; false when out of sight. */
function place(v, r) {
  const { R, W, H, top, size, sx } = v;
  const depth = Math.pow(r.lane, 1.1);
  const y = top + (H - top) * (0.24 + 0.7 * depth);
  const s = size * (0.72 + 0.28 * depth);
  const grid = R.state === 'done' ? 0 : r.col * Math.min(s * 0.46, W * 0.1) * (1 - Math.min(1, R.t / 3));
  r.x = sx(r.p) - (30 * (y - top)) / (H - top) - s * 0.1 - grid;
  r.y = y;
  r.s = s;
  return r.x >= -s && r.x <= W + s;
}
/** What is happening to this runner right now. */
function condition(v, r) {
  const { R, now, live, od, oon, prog } = v;
  const hu = (now - r.hitAt) / 950;
  const fu = r.fly && live ? (prog(r) - r.fly[0]) / (r.fly[1] - r.fly[0]) : -1;
  const hurt = hu < 1 && R.state !== 'done';
  const flying = fu > 0 && fu < 1;
  const me = oon && od.who === r ? od.k : '';
  return { hu, fu, hurt, flying, me, busy: r.hot || hurt || flying || now - (r.tripAt || 0) < 1500 };
}
function jumpHurdles(v, r, busy) {
  const { R, W, H, top, sx, now, live, later } = v;
  const { x: a, y, s } = r;
  r.rail ??= 0;
  const hp = RAILS[r.rail];
  if (hp == null || a <= sx(hp) + 40 - (62 * (y - top)) / (H - top) - s * 0.24 || !W) return;
  const i = r.rail++;
  if (busy || !live || hp >= 0.88 || Math.random() >= 0.02) {
    r.jumpAt = now;
    return;
  }
  r.tripAt = now + 90;
  const part = Math.max(0, Math.min(6, Math.floor(((y - top) / (H - top)) * 7)));
  (R.down ??= {})[i * 7 + part] = now + 90;
  later(90, () => hit(0.7, 260, 0.16));
  if (!R.pass?.hot && now - (R.pass?.at || 0) > 900) R.pass = { r, at: now, say: 'สะดุด!' };
}
function meetOddity(v, r, { busy, me }) {
  const { R, W, H, top, size, now, od, oe, twx, hen, touch } = v;
  const { x: a, y, s } = r;
  if (
    od.k === 'giant' &&
    me !== 'giant' &&
    oe > 0.2 &&
    oe < 0.85 &&
    !busy &&
    now - r.hitAt > 2600 &&
    touch(od.who, r, 0.5, 0.2)
  ) {
    r.hitAt = now;
    hit(0.9, 170, 0.2);
  }
  if (busy) return;
  if (od.k === 'peel') {
    const peel = od.peels.find(
      (b) => !b.hit && Math.abs(b.lane - r.lane) < 0.05 && Math.abs(r.p - b.p) < 0.006,
    );
    if (peel) {
      peel.hit = r.tripAt = now;
      tone(900, 0, 0.35, 0.12, 'sine', 240);
      if (now - (R.pass?.at || 0) > 700) R.pass = { r, at: now, say: 'ลื่น!' };
    }
  }
  if (od.k === 'hens' && now - (r.jumpAt || 0) > 700) {
    const i = Array.from({ length: 10 }, (_, k) => hen(k)).findIndex(
      ([hx, hy]) => Math.abs(a - hx) < s * 0.3 && Math.abs(y - hy) < H * 0.05,
    );
    if (i % 8 === 1 && !od.fell?.includes(i)) {
      (od.fell ??= []).push(i);
      r.tripAt = now;
      hit(0.6, 300, 0.14);
    } else if (i >= 0) r.jumpAt = now;
  }
  if (od.k === 'twister' && r.no % 5 < 3 && Math.abs(a - twx) < s * 0.35 && now - r.hitAt > 2600) {
    r.hitAt = now;
    if (now - (R.bump || 0) > 120) {
      R.bump = now;
      hit(0.6, 300, 0.14);
    }
  }
  const justHit = od.k === 'meteor' && od.hit && now - od.hit < 120;
  if (justHit && Math.hypot(a - W * 0.5, (y - top - (H - top) * 0.62) * 1.6) < size * 0.8) r.hitAt = now;
}
/** People on foot tumble head over heels; vehicles and big animals only skid round (yaw). */
function poseOf(v, r, { hu, fu, hurt, flying, me }) {
  const { now, on, soft, oon, od, oe } = v;
  const { s } = r;
  const jump = (now - (r.jumpAt || -9e9)) / 470;
  const air = jump < 1 && running(v) ? 4 * jump * (1 - jump) : 0;
  const trip = (now - (r.tripAt || -9e9)) / 1050;
  const tk = trip < 0 || trip > 1 || hurt || flying || !on ? 0 : trip;
  const env = me ? Math.max(0, Math.min(1, oe / 0.22, (1 - oe) / 0.16)) : 0;
  const ev = env * env * (3 - 2 * env);
  const pose = {
    tk,
    ev,
    air: tk ? 0 : air,
    lift: air * s * (soft ? 0.27 : 0.09),
    yaw: 0,
    spin: -air * 0.08,
    down: 0,
  };
  if (flying) {
    pose.lift = Math.sin(Math.PI * fu) * s * (soft ? 1.05 : 0.2);
    pose.spin = soft ? fu * 12.57 : -Math.sin(Math.PI * fu) * 0.3;
  } else if (hurt) {
    pose.lift = Math.sin(Math.PI * hu) * s * (soft ? 0.85 : oon && od.k === 'twister' ? 0.45 : 0.08);
    pose.spin = soft ? -hu * 6.283 : 0;
    if (!soft) pose.yaw = hu;
  } else if (tk && !soft) Object.assign(pose, { yaw: tk, spin: 0 });
  else if (tk) {
    pose.spin =
      6.283 * (tk < 0.25 ? tk * 1.1 : tk < 0.8 ? 0.275 + (tk - 0.25) * 1.25 : 0.9625 + (tk - 0.8) * 0.1875);
    pose.down = s * (0.22 * Math.sin(pose.spin) ** 2 - 0.06 * (1 - Math.cos(pose.spin)));
  } else if (me === 'ufo') Object.assign(pose, { lift: ev * s * 0.8, spin: ev * Math.sin(now / 260) * 0.5 });
  else if (me === 'sleep') pose.spin = ev * 0.16;
  else if (me === 'bolt' && oe > 0.4 && oe < 0.65) pose.spin = Math.sin(now / 18) * 0.09;
  return pose;
}
function drawGroundEffects(v, r, { lift, tk, yaw }) {
  const { x, now, R, th, wet, swim, sport, on, dt } = v;
  const { x: a, y, s } = r;
  r.up = lift > s * 0.12;
  if (!th.noSh && (!wet || lift > s * 0.3)) {
    x.fillStyle = '#2b061045';
    x.beginPath();
    x.ellipse(a, y + s * 0.02, s * 0.16 * (1 - Math.min(0.6, (lift / s) * 0.5)), s * 0.03, 0, 0, 7);
    x.fill();
  }
  if (tk > 0.12 || yaw > 0.05) {
    x.fillStyle = '#ffffffb0';
    for (let i = 0; i < 6; i++) {
      const k = ((yaw || tk) * 1.6 + i / 6) % 1;
      x.beginPath();
      x.arc(a - s * (0.35 - i * 0.13) - k * s * 0.12, y - k * s * 0.16, s * 0.05 * (1 - k) + 1, 0, 7);
      x.fill();
    }
  }
  r.fast = mix(r.fast || 0, on && dt ? Math.max(0, ((r.p - (r.pp ?? r.p)) / dt) * r.T - 1.25) : 0, 0.12);
  r.pp = r.p;
  if (r.fast > 0.12 && R.state === 'run') {
    x.strokeStyle = th.spd || '#ffffffc0';
    x.lineWidth = s * 0.022;
    x.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const l = s * Math.min(0.6, 0.25 + r.fast * 0.5),
        o = (((now * 0.9 + i * 61) % 90) / 90) * s * 0.12;
      x.beginPath();
      const Y = y - s * (swim ? 0.04 + i * 0.07 : 0.2 + i * 0.17);
      x.moveTo(a - s * (MOUNT[sport] ? 0.45 : 0.2) - o, Y);
      x.lineTo(a - s * (MOUNT[sport] ? 0.45 : 0.2) - o - l, Y);
      x.stroke();
    }
  }
  if (r.sp && th.dust && !lift) {
    x.fillStyle = th.dust;
    const big = th.back ? 3 : 2;
    for (let i = 0; i < big; i++) {
      const k = (r.ph * 0.32 + i / big) % 1;
      x.beginPath();
      x.arc(
        a - s * ((th.back ? 0.24 : 0.1) + k * 0.3),
        y - s * 0.02 - k * s * 0.05,
        s * 0.028 * (1 - k) + 1,
        0,
        7,
      );
      x.fill();
    }
  }
}
function drawBody(v, r, { hu, hurt, me }, { ev, lift, tk, yaw, spin, down }) {
  const { x, R, now, live, wet, sport, soft, oe } = v;
  const { x: a, y, s } = r;
  const cheer = R.state !== 'run' && R.state !== 'count' && R.state !== 'ready' && r === R.win;
  x.save();
  x.translate(
    a - (hurt ? Math.sin(Math.PI * hu) * s * (soft ? 0.45 : 0.2) : tk ? Math.sin(Math.PI * tk) * s * 0.3 : 0),
    y - lift + down,
  );
  if (spin) {
    x.translate(0, -s * 0.45);
    x.rotate(spin);
    x.translate(0, s * 0.45);
  }
  if (yaw) x.scale(Math.cos(6.2832 * yaw * yaw * (3 - 2 * yaw)) || 0.01, 1);
  if (me === 'giant') x.scale(1 + ev * 0.85, 1 + ev * 0.85);
  if (me === 'wrong') x.scale(1 - 2 * ev, 1);
  if (me === 'bolt' && oe > 0.4 && oe < 0.72)
    x.filter = Math.floor(now / 70) % 2 ? 'brightness(0.12)' : 'invert(1)';
  if (r.hot && live) flame(x, s, now);
  athlete(x, r, s, me === 'sleep' ? 0.5 : r.sp, cheer && !wet, sport);
  x.filter = 'none';
  if (r.hot && live) {
    x.globalAlpha = 0.8;
    flame(x, s * 0.6, now + 400, true);
    x.globalAlpha = 1;
  }
  x.restore();
}
export function drawRunners(v) {
  for (const r of v.sorted) {
    if (!place(v, r)) continue;
    const { R, now, live, sport, soft, oon } = v;
    const c = condition(v, r);
    r.nap = c.me === 'sleep';
    if (c.flying && !r.sent) {
      r.sent = true;
      R.pass = { r, at: now, say: soft ? 'กระเด็น!' : 'โดนชนพุ่ง!', hot: true };
      hit(1.2, 160, 0.3);
      tone(300, 0, 0.9, 0.12, 'sine', 1500);
    }
    if (sport === 'hurdles' && (live || R.state === 'finish')) jumpHurdles(v, r, c.busy);
    if (oon) meetOddity(v, r, c);
    const pose = poseOf(v, r, c);
    r.air = pose.air;
    drawGroundEffects(v, r, pose);
    drawBody(v, r, c, pose);
  }
}
