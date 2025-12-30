// FILE: src/store/useAuthStore.ts
import { create } from 'zustand';

const STORAGE_KEY = 'moodly.auth.v1';

interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    provider: 'google' | 'apple' | 'email';
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (user: User) => void;
    logout: () => void;
}

// Load auth state from localStorage
function loadAuthState(): { user: User | null } {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            return { user: parsed.user || null };
        }
    } catch {
        // Silent fail
    }
    return { user: null };
}

// Persist auth state
function persistAuth(user: User | null) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ user }));
    } catch {
        // Silent fail
    }
}

export const useAuthStore = create<AuthState>((set) => {
    const initial = typeof window === 'undefined' ? { user: null } : loadAuthState();

    return {
        user: initial.user,
        isAuthenticated: !!initial.user,

        login: (user) => {
            persistAuth(user);
            set({ user, isAuthenticated: true });
        },

        logout: () => {
            persistAuth(null);
            set({ user: null, isAuthenticated: false });
        },
    };
});

