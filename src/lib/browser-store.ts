"use client";

import { useSyncExternalStore } from "react";
import { recordStorageRecovery, setStorageFailure } from "./storage-feedback";

export function createBrowserStore<T>(
  key: string,
  sample: readonly T[],
  decode: (value: unknown) => value is T[],
) {
  let observed: string | null | undefined;
  let snapshot = sample;
  let readFailed = false;
  const change = key + ":changed";

  function read() {
    let stored: string | null;
    try {
      stored = window.localStorage.getItem(key);
    } catch {
      observed = undefined;
      readFailed = true;
      setStorageFailure(key, "read", true);
      return sample;
    }
    readFailed = false;
    setStorageFailure(key, "read", false);
    if (stored === observed) return snapshot;
    observed = stored;
    snapshot = sample;
    if (stored !== null) {
      try {
        const parsed: unknown = JSON.parse(stored);
        if (decode(parsed)) {
          snapshot = parsed;
          return snapshot;
        }
      } catch {
        // Unreadable data uses the same fallback as an invalid record shape.
      }
      recordStorageRecovery();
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
      const records = read();
      // If the existing value cannot be checked, avoid writing over it.
      if (readFailed) return false;

      let next: readonly T[];
      try {
        next = changeRecords(records);
      } catch {
        return false;
      }
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        setStorageFailure(key, "write", true);
        return false;
      }
      setStorageFailure(key, "write", false);
      window.dispatchEvent(new Event(change));
      return true;
    },
  };
}
