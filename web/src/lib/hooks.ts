import { useEffect, useState } from 'react';
import { api, type City, type Person, type SessionRecord, type SessionSummary, type Work } from './api';

// `loading` separates "on its way" from "came back empty": a record that is
// gone and a record that has not arrived both have data === null.
type State<T> = { data: T | null; error: string | null; loading: boolean };

function useFetch<T>(load: () => Promise<T>, deps: unknown[] = []): State<T> {
  const [s, setS] = useState<State<T>>({ data: null, error: null, loading: true });
  useEffect(() => {
    let live = true;
    setS({ data: null, error: null, loading: true });
    load().then(
      (data) => live && setS({ data, error: null, loading: false }),
      (e: unknown) => live && setS({ data: null, error: e instanceof Error ? e.message : String(e), loading: false }),
    );
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return s;
}

export const useHealth = () => useFetch(() => api.health());
export const usePeople = () => useFetch<Person[]>(() => api.people(2));
export const useCities = () => useFetch<City[]>(() => api.cities());
// An empty seat has no works to show; asking the API for one would 404.
export const useWorks = (personId: string) =>
  useFetch<Work[]>(() => personId ? api.works(personId) : Promise.resolve([]), [personId]);

// A table reads one shelf: every work belonging to anyone seated. Merged by
// work id, since a person can appear twice in a thread that moved rooms.
export const useExcerpts = (workId: string, from = 0) =>
  useFetch<{ passages: string[]; from?: number; total?: number }>(
    () => workId ? api.excerpts(workId, from) : Promise.resolve({ passages: [] }),
    [workId, from],
  );

// One book, by id. The table cannot rely on the shelf list: a book uploaded a
// moment ago is on the table before any shelf has refetched.
export const useWork = (workId: string) =>
  useFetch<Work | null>(() => workId ? api.work(workId).catch(() => null) : Promise.resolve(null), [workId]);

export const useShelf = (personIds: string[]) => {
  const key = personIds.join(',');
  return useFetch<Work[]>(async () => {
    const all = await api.allWorks();
    // The guests' own books stand nearest the front of the shelf; everything
    // else is still there, because a table may read a book nobody wrote at it.
    const seated = new Set(personIds);
    // Books the reader brought stand at the far end: they are not anyone's, so
    // they cannot belong to a guest's row.
    const bought = all.filter((w) => w.source === 'upload');
    const theirs = all.filter((w) => w.source !== 'upload');
    return [
      ...theirs.filter((w) => w.personId && seated.has(w.personId)),
      ...theirs.filter((w) => !w.personId || !seated.has(w.personId)),
      ...bought,
    ];
  }, [key]);
};

// Everything that has been said, newest first. An empty person id means the
// whole record: every room, every table.
export const useSessions = (personId = '') =>
  useFetch<SessionSummary[]>(() => api.sessions(personId), [personId]);

export const useSessionRecord = (id: string) =>
  useFetch<SessionRecord | null>(() => id ? api.session(id).catch(() => null) : Promise.resolve(null), [id]);
