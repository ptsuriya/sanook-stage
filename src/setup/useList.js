import { useToast } from '../components/Toast.jsx';

/** Edits one list in the store. Adding something of your own takes the samples away; removing can be undone. */
export function useList(store, key) {
  const toast = useToast();
  const edit = (change) => store.set((s) => ({ [key]: change(s[key]) }));
  return {
    add: (items) => edit((list) => [...list.filter((o) => !o.sample), ...items]),
    update: (id, patch) =>
      edit((list) => list.map((o) => (o.id === id ? { ...o, ...patch, sample: false } : o))),
    remove(item) {
      const at = store.get()[key].findIndex((o) => o.id === item.id);
      edit((list) => list.filter((o) => o.id !== item.id));
      toast(`ลบ ${item.name || 'รายการ'} แล้ว`, () => edit((list) => list.toSpliced(at, 0, item)));
    },
  };
}
export const linesOf = (text) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
