import { useEffect, useState } from 'react';

/** A button for steps that lose something: it asks first, and acts on the second press. */
export function ConfirmButton({ ask, when = true, onConfirm, children, className = '', ...props }) {
  const [asking, setAsking] = useState(false);
  useEffect(() => {
    if (!asking) return;
    const timer = setTimeout(() => setAsking(false), 3500);
    return () => clearTimeout(timer);
  }, [asking]);
  const press = () => {
    if (when && !asking) return setAsking(true);
    setAsking(false);
    onConfirm();
  };
  return (
    <button className={asking ? `${className} main` : className} onClick={press} {...props}>
      {asking ? ask : children}
    </button>
  );
}
