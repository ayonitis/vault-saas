"use client";

import { useSyncExternalStore } from "react";

const recoveryKey = "vault.storage-recovery.v1";
const readFailures = new Set<string>();
const writeFailures = new Set<string>();
const listeners = new Set<() => void>();
const empty = { recovery: false, readFailed: false, writeFailed: false };
let snapshot = empty;
let recovery = false;
let recoveryRecorded = false;
let queued = false;

function publish() {
  if (queued) return;
  queued = true;
  // Reads can occur during React rendering. Notify subscribers after the read finishes.
  queueMicrotask(() => {
    queued = false;
    const next = { recovery, readFailed: readFailures.size > 0, writeFailed: writeFailures.size > 0 };
    if (next.recovery === snapshot.recovery && next.readFailed === snapshot.readFailed &&
        next.writeFailed === snapshot.writeFailed) return;
    snapshot = next;
    listeners.forEach((listener) => listener());
  });
}

export function recordStorageRecovery() {
  if (recoveryRecorded) return;
  recoveryRecorded = true;
  try {
    if (window.sessionStorage.getItem(recoveryKey)) return;
    window.sessionStorage.setItem(recoveryKey, "seen");
  } catch {
    // Deduplicate in memory if session storage is also unavailable.
  }
  recovery = true;
  publish();
}

export function dismissStorageRecovery() {
  recovery = false;
  publish();
}

export function setStorageFailure(key: string, operation: "read" | "write", failed: boolean) {
  const failures = operation === "read" ? readFailures : writeFailures;
  if (failed ? failures.has(key) : !failures.has(key)) return;
  if (failed) failures.add(key);
  else failures.delete(key);
  publish();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useStorageFeedback() {
  return useSyncExternalStore(subscribe, () => snapshot, () => empty);
}
