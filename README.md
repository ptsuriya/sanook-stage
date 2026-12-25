# Sanook Stage: เกมปาร์ตี้บนจอใหญ่

เกมภาษาไทยสำหรับงานเลี้ยง เปิดบนจอใหญ่ให้พิธีกรกด มี 3 เกม

| เกม                | เล่นอย่างไร                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------- |
| **แลกของขวัญ**      | สุ่มคนแรก แล้วเลือกกล่อง ใครออกมาจากกล่องได้จับต่อ คนแรกจะออกมาเป็นคนสุดท้ายเสมอ มีกงล้อ เซียมซี และลูกเต๋าช่วยเลือกหมายเลข |
| **เปิดป้ายลุ้นของขวัญ** | เลือกแผ่นป้าย แล้วลุ้นว่าได้ของรางวัลอะไร ถ้าของน้อยกว่าป้าย จะมีป้ายเปล่า                                              |
| **รางวัลพิเศษ**      | แข่งกีฬา 27 แบบ สุ่มทุกรอบ ผู้ชนะรับรางวัลแล้วออกจากสนาม                                                          |

จบแลกของขวัญหรือจบการแข่งแล้ว ถ่ายภาพหมู่ได้

## เริ่มใช้

ต้องมี Node.js 22 ขึ้นไป

```bash
npm install
npm run dev
```

สร้างไฟล์สำหรับวางบนเว็บเซิร์ฟเวอร์ ได้ในโฟลเดอร์ `dist` วางไว้ในโฟลเดอร์ไหนก็ได้

```bash
npm run build
```

## ใส่คนและของรางวัล

- กดปุ่มแก้ไขในแต่ละเกม แล้วใส่รูปหรือชื่อ รายชื่อตัวอย่างจะหายไปเอง
- เกมตัดหัวจากรูปไปใส่ตัวการ์ตูนให้อัตโนมัติ ถ้าตัดไม่สวย กดรูปหัวเล็กๆ บนการ์ดเพื่อใช้รูปวงกลมแทน
- กดมงกุฎให้หัวหน้า จะได้หมวกและยืนกลางแถวหน้าในภาพหมู่
- แก้ข้อความบนป้ายได้

**ความเป็นส่วนตัว:** รูป ชื่อ และผลเก็บในเบราว์เซอร์เครื่องนั้นเท่านั้น การตัดหัวทำในเบราว์เซอร์ หน้าเว็บถูกจำกัดให้ติดต่อได้แค่เซิร์ฟเวอร์ของตัวเอง

## ความยุติธรรม

ผู้ชนะ คนในกล่อง และของหลังป้าย มาจากการสับด้วยตัวสุ่มเข้ารหัสของเบราว์เซอร์ (`crypto.getRandomValues`) ทุกคนมีโอกาสเท่ากัน ภาพและเหตุการณ์ระหว่างทางไม่มีผลต่อผลลัพธ์ มี test ตรวจเรื่องนี้

## For developers

React 19 and Vite, no backend and no state library.

| Folder                                     | What is in it                                                                     |
| ------------------------------------------ | --------------------------------------------------------------------------------- |
| `src/game`                                 | Rules as pure functions from state to state, the store, and saving in IndexedDB   |
| `src/race`                                 | The race: sports, the plan of who wins and what happens, the scene and its layers |
| `src/stage`                                | The reveal of a box: pulls, endings, and the scene that moves everything          |
| `src/gala`                                 | Picking a person, lucky numbers, and the group photo                              |
| `src/draw`                                 | All drawings as plain functions, `x` being the 2D context and `s` the body height |
| `src/cutout`                               | Finding and cutting out heads                                                     |
| `src/audio`                                | Synthesised and recorded sounds                                                   |
| `src/games`, `src/components`, `src/setup` | React: one component per game, shared parts, and the settings page                |

Scenes are plain modules that React components start and stop. A scene owns its timers (`lib/timeline.js`), so that leaving a page stops everything it began.

```bash
npm test
npm run lint
```

`@mediapipe/tasks-vision` is pinned on purpose: version 1.5.0, for one, reports usage metrics to Google. Check for that before updating it.

## Licence

Code and drawings: [MIT](LICENSE). Sounds, model and font: see [CREDITS.md](CREDITS.md).
