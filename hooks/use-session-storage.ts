"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_EVENT = "session-storage-change";

function subscribe(callback: () => void) {
  window.addEventListener(STORAGE_EVENT, callback);
  return () => window.removeEventListener(STORAGE_EVENT, callback);
}

const noopSubscribe = () => () => {};

export function useSessionStorage<T>(key: string, defaultValue: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return sessionStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null
  );

  const isLoaded = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const parsed = useMemo(() => {
    if (raw == null) return undefined;
    try {
      return JSON.parse(raw) as T;
    } catch {
      console.error(`Failed to parse SessionStorage value. Key: [${key}]`);
      return undefined;
    }
  }, [raw, key]);

  const value = parsed === undefined ? defaultValue : parsed;

  const setCachedValue = useCallback((newVal: T) => {
      try {
        sessionStorage.setItem(key, JSON.stringify(newVal));
        window.dispatchEvent(new Event(STORAGE_EVENT));
      } catch {
        console.error(`Failed to write to SessionStorage. Key: [${key}]`);
      }
    },
    [key]
  );

  const removeCachedValue = useCallback(() => {
    try {
      sessionStorage.removeItem(key);
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      console.error(`Failed to remove from SessionStorage. Key: [${key}]`);
    }
  }, [key]);

  const clearSessionStorage = useCallback((preserveKeys: string[] = []) => {
    try {
      if (preserveKeys.length === 0) {
        sessionStorage.clear();
      } else {
        // Keep saved replacement data in place rather than clearing and rewriting it.
        for (const storedKey of Object.keys(sessionStorage)) {
          if (!preserveKeys.includes(storedKey)) {
            sessionStorage.removeItem(storedKey);
          }
        }
      }
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      console.error("Failed to clear SessionStorage.");
    }
  }, []);

  return {
    value,
    setValue: setCachedValue,
    removeCachedValue,
    clearSessionStorage,
    isLoaded,
  };
}
