import { useToast } from './Toast.jsx';

/** The strip above the board: a message, and buttons once everything is open. */
export function Note({ message, results, onGroupPhoto }) {
  const toast = useToast();
  if (!message) return null;
  const copy = () =>
    navigator.clipboard.writeText(results).then(
      () => toast('คัดลอกผลแล้ว'),
      () => toast('คัดลอกไม่ได้ในเบราว์เซอร์นี้'),
    );
  return (
    <div className="note">
      <span>{message}</span>
      {onGroupPhoto && (
        <button className="main" onClick={onGroupPhoto}>
          ถ่ายภาพหมู่
        </button>
      )}
      {results && (
        <button className="add" onClick={copy}>
          คัดลอกผล
        </button>
      )}
    </div>
  );
}
