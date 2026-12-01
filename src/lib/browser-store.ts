"use client";

import { useSyncExternalStore } from "react";

export function createBrowserStore<T>(
  key: string,
  sample: readonly T[],
  decode: (value: unknown) => value is T[],
) {
  let observed: string | null | undefined;
  let snapshot = sample;
  const change = key + ":changed";

  function read() {
    let stored: string | null;
    try {
      stored = window.localStorage.getItem(key);
    } catch {
      observed = undefined;
      return sample;
    }
    if (stored === observed) return snapshot;
    observed = stored;
    snapshot = sample;
    if (stored !== null) {
      try {
        const parsed: unknown = JSON.parse(stored);
        if (decode(parsed)) snapshot = parsed;
      } catch {
        // Malformed storage falls back to the seeded workspace.
      }
    }
    return snapshot;
  }

  function subscribe(listener: () => void) {
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) listener();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(change, listener);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(change, listener);
    };
  }

  return {
    read,
    useRecords: () => useSyncExternalStore(subscribe, read, () => sample),
    update(changeRecords: (records: readonly T[]) => readonly T[]) {
      try {
        window.localStorage.setItem(key, JSON.stringify(changeRecords(read())));
      } catch {
        return false;
      }
      window.dispatchEvent(new Event(change));
      return true;
    },
  };
}
