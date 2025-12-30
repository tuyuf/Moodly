import { create } from 'zustand';
import type { Entry } from '../types/entry';

const STORAGE_KEY = 'moodly.entries.v2';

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
      reasons: Array.isArray(e.reasons) ? e.reasons : [],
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
  deleteEntry: (id: string) => void;
  getEntryForDate: (day: Date) => Entry | undefined;
  getEntriesForDate: (day: Date) => Entry[];
  getRecentEntries: (count: number) => Entry[];
  getEntriesThisWeek: () => Entry[];
  getStreak: () => number;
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

  deleteEntry: (id) =>
    set((state) => {
      const next = state.entries.filter((e) => e.id !== id);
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

  getEntriesForDate: (day) => {
    const d = new Date(day);
    d.setHours(0, 0, 0, 0);
    const start = d.getTime();
    const end = start + 24 * 60 * 60 * 1000;

    return get().entries
      .filter((e) => e.createdAt >= start && e.createdAt < end)
      .sort((a, b) => a.createdAt - b.createdAt);
  },

  getRecentEntries: (count) => {
    const entries = get().entries;
    return entries.slice(-count).reverse();
  },

  getEntriesThisWeek: () => {
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);
    weekAgo.setHours(0, 0, 0, 0);

    return get().entries.filter((e) => e.createdAt >= weekAgo.getTime());
  },

  getStreak: () => {
    const entries = get().entries;
    if (entries.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      checkDate.setHours(0, 0, 0, 0);
      const start = checkDate.getTime();
      const end = start + 24 * 60 * 60 * 1000;

      const hasEntry = entries.some((e) => e.createdAt >= start && e.createdAt < end);
      if (hasEntry) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    return streak;
  },
}));
