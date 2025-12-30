// FILE: src/types/api.ts

// Auth API types
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export interface AuthResponse {
    user: ApiUser;
    token: string;
}

export interface ApiUser {
    id: number;
    name: string;
    email: string;
    created_at: string;
    updated_at: string;
}

// Mood entry API types
export interface MoodEntryRequest {
    mood_id: number;
    reflection: string | null;
    reasons: number[];
}

export interface ApiMoodEntry {
    id: number;
    user_id: number;
    mood_id: number;
    reflection: string | null;
    reasons: ApiReason[];
    created_at: string;
    updated_at: string;
    mood?: ApiMood;
}

export interface ApiMood {
    id: number;
    key: 'heavy' | 'low' | 'neutral' | 'warm' | 'good';
    label: string;
    emoji?: string;
}


export interface ApiReason {
    id: number;
    key: string; // work, family, health, etc
    label: string;
    emoji?: string;
}


// Insights API types
export interface WeeklyInsightsResponse {
    total_entries: number;
    data: {
        mood_id: number;
        mood_name: string;
        count: number;
    }[];
}

export interface StreakResponse {
    current_streak: number;
    longest_streak: number;
}

export interface CalendarResponse {
    data: {
        date: string;
        entries: ApiMoodEntry[];
    }[];
}

// Mood ID mapping (frontend string → backend number) - CONFIRMED
export const MOOD_ID_MAP: Record<string, number> = {
    heavy: 1,
    low: 2,
    neutral: 3,
    warm: 4,
    good: 5,
};

export const MOOD_ID_REVERSE_MAP: Record<number, string> = {
    1: 'heavy',
    2: 'low',
    3: 'neutral',
    4: 'warm',
    5: 'good',
};

// Reason ID mapping (frontend string → backend number) - CONFIRMED from mood_reasons table
export const REASON_ID_MAP: Record<string, number> = {
    work: 1,
    family: 2,
    health: 3,
    weather: 4,
    social: 5,
    exercise: 6,
    sleep: 7,
    food: 8,
    finance: 9,
    relationship: 10,
    achievement: 11,
    travel: 12,
    hobby: 13,
    music: 14,
    nature: 15,
};

export const REASON_ID_REVERSE_MAP: Record<number, string> = {
    1: 'work',
    2: 'family',
    3: 'health',
    4: 'weather',
    5: 'social',
    6: 'exercise',
    7: 'sleep',
    8: 'food',
    9: 'finance',
    10: 'relationship',
    11: 'achievement',
    12: 'travel',
    13: 'hobby',
    14: 'music',
    15: 'nature',
};
