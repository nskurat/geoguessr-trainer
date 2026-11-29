import { useEffect, useState } from 'react';

/** How long a zoom or pan must rest before things placed from the view (the shields) are placed again. */
export const SETTLE_MS = 120;

/** `value` once it has stayed the same for `ms`; until then the last settled value. */
export function useSettled<T>(value: T, ms = SETTLE_MS): T {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setSettled(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return settled;
}
