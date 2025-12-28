import { create } from 'zustand';
import type { Entry } from '../types/entry';

const STORAGE_KEY = 'moodly.entries.v1';

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function loadEntries(): Entry[] {
  const parsed = safeParse<Entry[]>(localStorage.getItem(STORAGE_KEY));
  if (!parsed) return [];
  return parsed
    .filter(Boolean)
    .map((e) => ({
      id: String(e.id),
      moodId: String(e.moodId),
      reflection: String(e.reflection ?? ''),
      createdAt: Number(e.createdAt),
    }))
    .filter((e) => Number.isFinite(e.createdAt));
}

function persist(entries: Entry[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // silent on purpose
  }
}

type EntriesState = {
  entries: Entry[];
  addEntry: (entry: Entry) => void;
  getEntryForDate: (day: Date) => Entry | undefined;
};

export const useEntriesStore = create<EntriesState>((set, get) => ({
  entries: typeof window === 'undefined' ? [] : loadEntries(),

  addEntry: (entry) =>
    set((state) => {
      const next = [...state.entries, entry].sort(
        (a, b) => a.createdAt - b.createdAt
      );
      persist(next);
      return { entries: next };
    }),

  getEntryForDate: (day) => {
    const d = new Date(day);
    d.setHours(0, 0, 0, 0);
    const start = d.getTime();
    const end = start + 24 * 60 * 60 * 1000;

    return get().entries.find((e) => e.createdAt >= start && e.createdAt < end);
  },
}));
