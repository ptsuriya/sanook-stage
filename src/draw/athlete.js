/* Which drawing belongs to which sport. */
import { bananaHorse, buffalo, dino, elephant, horse, naga, reindeer, snail } from './mounts/animals.js';
import { baby, cyclist, model, sacker, skater, skier, swimmer } from './mounts/feet.js';
import {
  carpeteer,
  carter,
  chairman,
  ducker,
  jetski,
  krathong,
  longtail,
  rocketeer,
  tuktuk,
  witch,
} from './mounts/vehicles.js';
import { champion } from './people/champion.js';
import { runner } from './people/runner.js';

export const MOUNT = {
  swim: swimmer,
  bike: cyclist,
  sack: sacker,
  buffalo,
  boat: longtail,
  tuktuk,
  ski: skier,
  rocket: rocketeer,
  elephant,
  horse,
  jetski,
  carpet: carpeteer,
  skate: skater,
  snail,
  duck: ducker,
  cart: carter,
  broom: witch,
  dino,
  banana: bananaHorse,
  catwalk: model,
  crawl: baby,
  reindeer,
  chair: chairman,
  krathong,
  naga,
};

export const athlete = (x, r, s, sp, cheer, sport) =>
  MOUNT[sport]
    ? MOUNT[sport](x, r, s, sp)
    : cheer
      ? champion(x, r, s, performance.now() / 1000, 'jump')
      : runner(x, r, s, sp);
