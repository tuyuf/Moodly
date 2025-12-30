// FILE: src/store/useInsightsStore.ts
import { create } from 'zustand';
import { fetchWeeklyInsightsApi, fetchStreakApi, fetchCalendarApi } from '../api/insights';
import { parseApiError } from '../api/client';
import { MOOD_ID_REVERSE_MAP, REASON_ID_REVERSE_MAP } from '../types/api';
import type { ApiMoodEntry } from '../types/api';

// Converted types for frontend use
export interface WeeklyMoodData {
    moodId: string;
    moodName: string;
    count: number;
}

export interface CalendarDayData {
    date: string;
    entries: {
        id: number;
        moodId: string;
        reasons: string[];
        reflection: string;
        createdAt: number;
    }[];
}

interface InsightsState {
    weeklyData: WeeklyMoodData[];
    totalEntries: number; // Total entries count from backend
    streak: number;
    longestStreak: number;
    calendarData: CalendarDayData[];
    isLoading: boolean;
    error: string | null;

    // Actions
    fetchWeekly: () => Promise<void>;
    fetchStreak: () => Promise<void>;
    fetchCalendar: () => Promise<void>;
    refreshAll: () => Promise<void>;
}

function convertCalendarEntry(apiEntry: ApiMoodEntry) {
    return {
        id: apiEntry.id,
        moodId: apiEntry.mood?.key ?? MOOD_ID_REVERSE_MAP[apiEntry.mood_id] ?? 'neutral',
        reasons: apiEntry.reasons?.map(r => REASON_ID_REVERSE_MAP[r.id]).filter(Boolean) as string[] ?? [],
        reflection: apiEntry.reflection || '',
        createdAt: new Date(apiEntry.created_at).getTime(),
    };
}

export const useInsightsStore = create<InsightsState>((set, get) => ({
    weeklyData: [],
    totalEntries: 0,
    streak: 0,
    longestStreak: 0,
    calendarData: [],
    isLoading: false,
    error: null,

    fetchWeekly: async () => {
        try {
            const response = await fetchWeeklyInsightsApi();
            const weeklyData = response.data.map(item => ({
                moodId: MOOD_ID_REVERSE_MAP[item.mood_id] || 'neutral',
                moodName: item.mood_name,
                count: item.count,
            }));
            set({
                weeklyData,
                totalEntries: response.total_entries || 0,
            });
        } catch (err) {
            const apiError = parseApiError(err);
            set({ error: apiError.message });
        }
    },

    fetchStreak: async () => {
        try {
            const response = await fetchStreakApi();
            set({
                streak: response.current_streak ?? 0,
                longestStreak: response.longest_streak ?? 0,
            });
        } catch (err) {
            const apiError = parseApiError(err);
            set({ error: apiError.message });
        }
    },

    fetchCalendar: async () => {
        try {
            const response = await fetchCalendarApi();
            const calendarData = response.data.map(day => ({
                date: day.date,
                entries: day.entries.map(convertCalendarEntry),
            }));
            set({ calendarData });
        } catch (err) {
            const apiError = parseApiError(err);
            set({ error: apiError.message });
        }
    },

    refreshAll: async () => {
        set({ isLoading: true, error: null });
        try {
            await Promise.all([
                get().fetchWeekly(),
                get().fetchStreak(),
                get().fetchCalendar(),
            ]);
        } finally {
            set({ isLoading: false });
        }
    },
}));
