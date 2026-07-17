"use client";

import { useEffect, useState } from "react";

/**
 * Server and the very first client render both show `initialValue` (so
 * hydration always matches). Real data is read from localStorage in an
 * effect right after mount. The `hydrated` guard on the save-effect stops
 * it from writing the default value back over real stored data during
 * that one-render gap.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // Corrupt or inaccessible storage — fall back to the initial value.
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable (e.g. private browsing) — data just
      // won't persist across reloads; the app still works for this session.
    }
  }, [key, value, hydrated]);

  return [value, setValue, hydrated] as const;
}
