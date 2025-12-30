// FILE: src/store/useAuthStore.ts
import { create } from 'zustand';
import { loginApi, registerApi, fetchMeApi, logoutApi } from '../api/auth';
import { getStoredToken, setStoredToken, clearStoredToken, setOnUnauthorized, parseApiError } from '../api/client';

interface User {
    id: number;
    name: string;
    email: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isInitialized: boolean;
    error: string | null;
    validationErrors: Record<string, string[]>;
    login: (email: string, password: string) => Promise<boolean>;
    register: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => Promise<void>;
    fetchMe: () => Promise<void>;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => {
    // Set up 401 handler
    setOnUnauthorized(() => {
        set({ user: null, isAuthenticated: false });
        // Navigate will be handled by ProtectedRoute
    });

    return {
        user: null,
        isAuthenticated: false,
        isLoading: false,
        isInitialized: false,
        error: null,
        validationErrors: {},

        login: async (email, password) => {
            set({ isLoading: true, error: null, validationErrors: {} });
            try {
                const response = await loginApi(email, password);
                setStoredToken(response.token);
                set({
                    user: response.user,
                    isAuthenticated: true,
                    isLoading: false,
                });
                return true;
            } catch (err) {
                const apiError = parseApiError(err);
                set({
                    isLoading: false,
                    error: apiError.message,
                    validationErrors: apiError.errors || {},
                });
                return false;
            }
        },

        register: async (name, email, password) => {
            set({ isLoading: true, error: null, validationErrors: {} });
            try {
                const response = await registerApi(name, email, password);
                setStoredToken(response.token);
                set({
                    user: response.user,
                    isAuthenticated: true,
                    isLoading: false,
                });
                return true;
            } catch (err) {
                const apiError = parseApiError(err);
                set({
                    isLoading: false,
                    error: apiError.message,
                    validationErrors: apiError.errors || {},
                });
                return false;
            }
        },

        logout: async () => {
            set({ isLoading: true });
            await logoutApi();
            clearStoredToken();
            set({
                user: null,
                isAuthenticated: false,
                isLoading: false,
                error: null,
                validationErrors: {},
            });
        },

        fetchMe: async () => {
            const token = getStoredToken();
            if (!token) {
                set({ isInitialized: true });
                return;
            }

            set({ isLoading: true });
            try {
                const user = await fetchMeApi();
                set({
                    user,
                    isAuthenticated: true,
                    isLoading: false,
                    isInitialized: true,
                });
            } catch {
                clearStoredToken();
                set({
                    user: null,
                    isAuthenticated: false,
                    isLoading: false,
                    isInitialized: true,
                });
            }
        },

        clearError: () => set({ error: null, validationErrors: {} }),
    };
});
