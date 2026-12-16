import { useSyncExternalStore } from 'react';

/* A line lifted out of a book and carried to the table. It lives between the
   reader and the composer — the reader sets it and shuts, the composer shows it
   above the field and puts it in front of whatever the reader then says — so it
   belongs to neither component and is kept here, small and plain. */
export type Quote = { text: string; workId: string; at: number };

let current: Quote | null = null;
const listeners = new Set<() => void>();

export function setQuote(next: Quote | null) {
  current = next;
  listeners.forEach(fn => fn());
}

export function useQuote(): Quote | null {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => { listeners.delete(fn); }; },
    () => current,
    () => null,
  );
}