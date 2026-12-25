/** The words on the pictures, for the event at hand. */
export function TextEditor({ store, texts, mode }) {
  const field = (key, label) => (
    <label className="lab">
      {label}
      <input
        maxLength={60}
        value={texts[key]}
        onChange={(e) => store.set({ texts: { ...texts, [key]: e.target.value } })}
      />
    </label>
  );
  return (
    <>
      <h2>ข้อความ</h2>
      {field('sign', 'ป้ายในภาพหมู่')}
      {mode === 'race' && field('banner', 'ป้ายข้างสนามแข่ง')}
    </>
  );
}
