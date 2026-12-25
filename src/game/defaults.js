/* What a new game starts with. Everything here can be edited on the settings page. */
import { uid } from '../lib/random.js';

export const SAMPLE_PEOPLE = 28;
export const NO_NAME = 'คนที่ไม่ได้ใส่ชื่อ';
const samplePeople = () =>
  Array.from({ length: SAMPLE_PEOPLE }, (_, i) => ({
    id: uid(),
    name: `ผู้เล่น ${i + 1}`,
    art: i,
    sample: true,
  }));
const samplePrizes = () =>
  [
    ['หม้อทอดไร้น้ำมัน', 1],
    ['ลำโพงบลูทูธ', 1],
    ['บัตรกำนัล 500 บาท', 2],
    ['ตุ๊กตาหมีตัวใหญ่', 1],
    ['กระติกน้ำเก็บเย็น', 2],
    ['ขนมปี๊บ', 1],
  ].map(([name, qty]) => ({ id: uid(), name, qty, sample: true }));
export const newPerson = (person) => ({ id: uid(), name: '', ...person });
export const newGame = (mode) => ({
  faces: samplePeople(),
  prizes: mode === 'prize' ? samplePrizes() : [],
  dud: 'แป้ก! ป้ายเปล่า',
  repeat: false,
  texts: { sign: 'ขอบคุณที่มาสนุกด้วยกัน', banner: 'สนุกกันให้เต็มที่' },
  sound: true,
  volume: 1,
  plates: [],
  turn: {},
  show: {},
  split: false,
  winners: [],
  pickPrize: false,
  sports: [],
  sportRound: 0,
});
