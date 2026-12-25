import { createContext, use, useCallback, useEffect, useState } from 'react';

const ToastContext = createContext(() => {});
/** toast(message) shows a short message; toast(message, undo) adds a button that takes the step back. */
export const useToast = () => use(ToastContext);

export function ToastProvider({ children }) {
  const [message, setMessage] = useState(null);
  const toast = useCallback((text, undo) => setMessage({ text, undo }), []);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), message.undo ? 7000 : 4500);
    return () => clearTimeout(timer);
  }, [message]);
  const undo = () => {
    message.undo();
    setMessage(null);
  };
  return (
    <ToastContext value={toast}>
      {children}
      <div className="toast" role="status" hidden={!message}>
        {message?.text}
        {message?.undo && (
          <button className="main" onClick={undo}>
            เลิกทำ
          </button>
        )}
      </div>
    </ToastContext>
  );
}
