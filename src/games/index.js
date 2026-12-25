import { ExchangeGame } from './ExchangeGame.jsx';
import { PrizeGame } from './PrizeGame.jsx';
import { RaceGame } from './RaceGame.jsx';

/** The games on the menu. Each has its own address (#exchange) and its own saved state. */
export const GAMES = {
  exchange: {
    title: 'แลกของขวัญ',
    hint: 'สุ่มคนแรก แล้วจับต่อกันเป็นทอดๆ',
    editLabel: 'แก้รายชื่อ',
    component: ExchangeGame,
  },
  prize: {
    title: 'เปิดป้ายลุ้นของขวัญ',
    hint: 'เลือกแผ่นป้าย แล้วดูว่าได้ของรางวัลอะไร',
    editLabel: 'แก้รูปและของ',
    component: PrizeGame,
  },
  race: {
    title: 'รางวัลพิเศษ',
    hint: 'แข่งกีฬา สุ่มทุกรอบ ใครชนะแล้วคัดออก',
    editLabel: 'แก้คนแข่ง',
    component: RaceGame,
  },
};
