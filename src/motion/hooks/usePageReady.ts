"use client";

import { useSyncExternalStore } from "react";

let pageReadyState = true;
const listeners = new Set<() => void>();

export function setPageReady(nextReady: boolean): void {
  if (pageReadyState === nextReady) return;
  pageReadyState = nextReady;
  for (const listener of listeners) {
    listener();
  }
}

export function getPageReady(): boolean {
  return pageReadyState;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePageReady(): boolean {
  return useSyncExternalStore(subscribe, getPageReady, () => true);
}
