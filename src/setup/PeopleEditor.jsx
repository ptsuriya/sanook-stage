import { useState } from 'react';
import { Icon } from '../components/Icon.jsx';
import { Picture } from '../components/Picture.jsx';
import { useToast } from '../components/Toast.jsx';
import { newPerson } from '../game/defaults.js';
import { useAddPictures } from './useAddPictures.js';
import { linesOf, useList } from './useList.js';

export function PeopleEditor({ store, faces, heading, withLeaders }) {
  const people = useList(store, 'faces');
  const { addPictures, waiting } = useAddPictures(people);
  const toast = useToast();
  const [names, setNames] = useState('');
  const [over, setOver] = useState(false);

  const addNames = () => {
    const added = linesOf(names).map((name) => newPerson({ name: name.slice(0, 30), text: true }));
    if (!added.length) return;
    people.add(added);
    setNames('');
    toast(`เพิ่มแล้ว ${added.length} ชื่อ`);
  };
  const drop = (e) => {
    e.preventDefault();
    setOver(false);
    addPictures([...e.dataTransfer.files]);
  };
  const dragOver = (e) => {
    e.preventDefault();
    setOver(true);
  };
  return (
    <section onDrop={drop} onDragOver={dragOver} onDragLeave={() => setOver(false)}>
      <h2>{heading}</h2>
      <p>1 รูป = 1 คน เลือกทีเดียวหลายรูปได้{withLeaders && ' ระบบตัดหัวไปใส่ตัวการ์ตูนให้เอง'}</p>
      <label className={over ? 'drop over' : 'drop'}>
        <span>กดเลือกรูป หรือลากรูปมาวางตรงนี้</span>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => {
            addPictures([...e.target.files]);
            e.target.value = '';
          }}
        />
      </label>
      {waiting > 0 && <p role="status">กำลังตัดหัวอีก {waiting} รูป</p>}
      <label className="lab">
        ไม่มีรูป ใส่แค่ชื่อก็ได้ บรรทัดละคน
        <textarea rows="2" value={names} onChange={(e) => setNames(e.target.value)} onBlur={addNames} />
      </label>
      <button className="add" onClick={addNames}>
        เพิ่มชื่อ
      </button>
      {withLeaders && faces.length > 0 && <p>กดมงกุฎให้หัวหน้า จะได้หมวกและยืนกลางแถวหน้าในภาพหมู่</p>}
      <div className="faces">
        {faces.map((face, i) => (
          <PersonCard key={face.id} {...{ face, people, withLeaders }} number={i + 1} />
        ))}
      </div>
    </section>
  );
}

function PersonCard({ face, number, people, withLeaders }) {
  const who = face.name || number;
  return (
    <div className="person-card">
      <div className="pic">
        <Picture face={face} />
      </div>
      {withLeaders && face.head && (
        <button
          className="cut-head"
          aria-pressed={!face.round}
          title="สลับระหว่างหัวที่ตัดแล้วกับรูปในวงกลม"
          aria-label={`ใช้หัวที่ตัดแล้วของ ${who}`}
          onClick={() => people.update(face.id, { round: !face.round })}
        >
          <img src={face.head} alt="" />
        </button>
      )}
      <input
        value={face.name}
        placeholder="ใส่ชื่อ"
        maxLength={30}
        aria-label={`ชื่อคนที่ ${number}`}
        onChange={(e) => people.update(face.id, { name: e.target.value })}
      />
      {withLeaders && (
        <button
          className="crown"
          aria-pressed={!!face.leader}
          aria-label={`${who} เป็นหัวหน้า`}
          onClick={() => people.update(face.id, { leader: !face.leader })}
        >
          <Icon name="leader" />
        </button>
      )}
      <button className="x" aria-label={`ลบ ${who}`} onClick={() => people.remove(face)}>
        ×
      </button>
    </div>
  );
}
