import { useState } from 'react';
import { useToast } from '../components/Toast.jsx';
import { newPerson } from '../game/defaults.js';
import { nameFromFile, openPicture, squarePicture } from '../lib/pictures.js';

const listed = (names) => names.join(', ');

/**
 * Adds people from picture files, then cuts out their heads one after another in the background.
 * Without a head a person still plays: the picture is shown in a circle.
 */
export function useAddPictures(people) {
  const toast = useToast();
  const [waiting, setWaiting] = useState(0); // pictures whose head is still to be cut out

  const cutHeads = async (added) => {
    const { cutHead } = await import('../cutout/cutHead.js');
    const missed = [];
    for (const { person, image, file } of added) {
      const head = await cutHead(image).catch(() => null);
      if (head) people.update(person.id, { head });
      else missed.push(person.name || file.name);
      setWaiting((n) => n - 1);
    }
    if (missed.length) toast(`ตัดหัวไม่ได้ จะใช้รูปในวงกลมแทน: ${listed(missed)}`);
  };
  const addPictures = async (files) => {
    const opened = await Promise.allSettled(files.map(openPicture));
    const failed = files.filter((_, i) => opened[i].status === 'rejected');
    const added = files.flatMap((file, i) => {
      const image = opened[i].value;
      if (!image) return [];
      return [
        { file, image, person: newPerson({ img: squarePicture(image), name: nameFromFile(file.name) }) },
      ];
    });
    if (failed.length) toast(`เปิดไฟล์นี้ไม่ได้: ${listed(failed.map((f) => f.name))} ลองแปลงเป็น JPG หรือ PNG`);
    if (!added.length) return;
    people.add(added.map((a) => a.person));
    setWaiting((n) => n + added.length);
    cutHeads(added);
  };
  return { addPictures, waiting };
}
