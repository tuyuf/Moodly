// FILE: src/store/useMoodEntriesStore.ts

import { create } from 'zustand';
import {
    saveMoodApi,
    fetchMoodsApi,
    fetchMoodsByDateApi,
    deleteMoodApi,
} from '../api/moods';
import { parseApiError } from '../api/client';
import type { ApiMoodEntry } from '../types/api';
import {
    MOOD_ID_MAP,
    MOOD_ID_REVERSE_MAP,
    REASON_ID_MAP,
    REASON_ID_REVERSE_MAP,
} from '../types/api';

// =======================
// Types
// =======================

export interface MoodEntry {
    id: number;
    moodId: string;        // 'heavy' | 'low' | 'neutral' | 'warm' | 'good'
    reasons: string[];     // reason keys
    reflection: string;
    createdAt: number;     // timestamp (ms)
}

interface MoodEntriesState {
    entries: MoodEntry[];
    isLoading: boolean;
    isSaving: boolean;
    error: string | null;
    validationErrors: Record<string, string[]>;

    // Actions
    saveMood: (moodId: string, reflection: string, reasons: string[]) => Promise<boolean>;
    fetchEntries: () => Promise<void>;
    fetchEntriesByDate: (date: Date) => Promise<MoodEntry[]>;
    deleteEntry: (id: number) => Promise<boolean>;
    clearError: () => void;

    // Helpers
    getEntriesForDate: (day: Date) => MoodEntry[];
    getEntriesThisWeek: () => MoodEntry[];
    getRecentEntries: (count: number) => MoodEntry[];
}

// =======================
// Helpers
// =======================

function convertApiEntry(apiEntry: ApiMoodEntry): MoodEntry {
    return {
        id: apiEntry.id,
        moodId: apiEntry.mood?.key ?? MOOD_ID_REVERSE_MAP[apiEntry.mood_id] ?? 'neutral',
        reasons: apiEntry.reasons?.map(r => REASON_ID_REVERSE_MAP[r.id]).filter(Boolean) as string[] ?? [],
        reflection: apiEntry.reflection || '',
        createdAt: new Date(apiEntry.created_at).getTime(),
    };
}


// =======================
// Store
// =======================

export const useMoodEntriesStore = create<MoodEntriesState>((set, get) => ({
    entries: [],
    isLoading: false,
    isSaving: false,
    error: null,
    validationErrors: {},

    // -----------------------
    // Save Mood
    // -----------------------
    saveMood: async (moodId, reflection, reasons) => {
        console.log('[saveMood] Received moodId:', moodId);

        if (!moodId) {
            set({ error: 'No mood selected' });
            return false;
        }

        const numericMoodId = MOOD_ID_MAP[moodId];
        console.log('[saveMood] Mapped to numericMoodId:', numericMoodId);

        if (!numericMoodId) {
            console.error('[saveMood] Invalid mood mapping for:', moodId);
            set({ error: 'Invalid mood selection' });
            return false;
        }

        set({ isSaving: true, error: null, validationErrors: {} });

        try {
            const numericReasons = reasons
                .map(r => REASON_ID_MAP[r])
                .filter(Boolean);

            console.log('[saveMood] Sending to API:', {
                mood_id: numericMoodId,
                reflection,
                reasons: numericReasons,
            });

            await saveMoodApi(
                numericMoodId,
                reflection || null,
                numericReasons
            );

            // Refresh all entries after save
            await get().fetchEntries();

            set({ isSaving: false });
            return true;
        } catch (err) {
            const apiError = parseApiError(err);
            set({
                isSaving: false,
                error: apiError.message,
                validationErrors: apiError.errors || {},
            });
            return false;
        }
    },

    // -----------------------
    // Fetch All Entries
    // -----------------------
    fetchEntries: async () => {
        set({ isLoading: true, error: null });

        try {
            const apiEntries = await fetchMoodsApi();
            const entries = apiEntries
                .map(convertApiEntry)
                .sort((a, b) => b.createdAt - a.createdAt);

            set({ entries, isLoading: false });
        } catch (err) {
            const apiError = parseApiError(err);
            set({ isLoading: false, error: apiError.message });
        }
    },

    // -----------------------
    // Fetch Entries by Date
    // -----------------------
    fetchEntriesByDate: async (date) => {
        // Use local date format (YYYY-MM-DD) to avoid UTC offset issues
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const dateStr = `${year}-${month}-${day}`;

        try {
            const apiEntries = await fetchMoodsByDateApi(dateStr);
            return apiEntries.map(convertApiEntry);
        } catch {
            return [];
        }
    },

    // -----------------------
    // Delete Entry
    // -----------------------
    deleteEntry: async (id) => {
        try {
            await deleteMoodApi(id);
            set(state => ({
                entries: state.entries.filter(e => e.id !== id),
            }));
            return true;
        } catch (err) {
            const apiError = parseApiError(err);
            set({ error: apiError.message });
            return false;
        }
    },

    clearError: () => set({ error: null, validationErrors: {} }),

    // -----------------------
    // Helpers
    // -----------------------
    getEntriesForDate: (day) => {
        const d = new Date(day);
        d.setHours(0, 0, 0, 0);
        const start = d.getTime();
        const end = start + 24 * 60 * 60 * 1000;

        return get().entries.filter(
            e => e.createdAt >= start && e.createdAt < end
        );
    },

    getEntriesThisWeek: () => {
        const now = new Date();
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);
        weekAgo.setHours(0, 0, 0, 0);

        return get().entries.filter(
            e => e.createdAt >= weekAgo.getTime()
        );
    },

    getRecentEntries: (count) => {
        return get().entries.slice(0, count);
    },
}));
