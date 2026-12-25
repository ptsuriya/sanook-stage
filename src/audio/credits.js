const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const CC = 'https://creativecommons.org/licenses/';

const BY3 = { name: 'CC BY 3.0', url: `${CC}by/3.0/` };
const BY4 = { name: 'CC BY 4.0', url: `${CC}by/4.0/` };
const SA3 = { name: 'CC BY-SA 3.0', url: `${CC}by-sa/3.0/` };
const SA4 = { name: 'CC BY-SA 4.0', url: `${CC}by-sa/4.0/` };
const CC0 = { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' };
const PD = { name: 'สาธารณสมบัติ' };

const credit = (file, what, page, author, licence) => ({ file, what, url: COMMONS + page, author, licence });

/** Where every file in public/snd comes from. All were trimmed or looped for the games. CREDITS.md says the same. */
export const SOUND_CREDITS = [
  credit('roll.wav', 'รัวกลอง', 'Kevin_MacLeod_assorted_rimshots_-_13-second_roll.wav', 'Kevin MacLeod', BY3),
  credit('runway.mp3', 'เพลงเดินแบบ', 'UltraCat_-_01_-_Disco_High.ogg', 'UltraCat, Disco High', BY3),
  credit('step.mp3', 'ฝีเท้า', 'Footstep_on_Gravel_(Gravity_Sound).mp3', 'Gravity Sound', BY4),
  credit('moo.mp3', 'วัว', 'Mudchute_cow_1.ogg', 'Secretlondon', SA3),
  credit('bark.mp3', 'หมา', 'Barking_of_a_dog.ogg', 'Amada44', SA3),
  credit('oud.mp3', 'อูด', 'OUD.ogg', 'Houssem bettaibi', SA3),
  credit('squeak.mp3', 'เป็ดยาง', 'Rubber_Duck_Squeaker.ogg', 'Dragonhawk12', SA4),
  credit('thunder.mp3', 'ฟ้าผ่า', 'Thunder_01.ogg', 'Amuzujoe', SA4),
  credit('skate.mp3', 'สเก็ตบอร์ด', 'Patineta_en_la_Universidad_de_las_Artes.wav', 'Luis Alvaz', SA4),
  credit('whistle.mp3', 'นกหวีด', '218318_splicesound_referee-whistle-blow-gymnasium.wav', 'SpliceSound', CC0),
  credit('bell.mp3', 'กระดิ่ง', 'Bicycle-bell-1.wav', 'Soundscape_Leuphana', CC0),
  credit('trumpet.mp3', 'ช้าง', 'Elephant_voice_-_trumpeting.ogg', 'தகவலுழவன்', CC0),
  credit('horn.mp3', 'แตร', 'Car_Horn.wav', '15HPanska_Ruttner_Jan', CC0),
  credit('neigh.mp3', 'ม้าร้อง', 'Wiehern.ogg', 'Hü.', PD),
  credit('putt.mp3', 'เครื่องตุ๊กตุ๊ก', 'USSR_bicycle_2T_engine_D-4.wav', 'Віктор Ходєєв', PD),
  credit('engine.mp3', 'เจ็ตสกี', 'Jawa250_motorbike_exhaust_sound.ogg', 'Віктор Ходєєв', PD),
  credit('water.mp3', 'น้ำ', 'Bathtub_water_splashes.ogg', 'gradha', PD),
  credit('roar.mp3', 'คำราม', 'Lion_raring-sound1TamilNadu178.ogg', 'த*உழவன்', PD),
  credit('hens.mp3', 'ไก่', 'Hens_leaving_coop.ogg', 'alys', PD),
];
