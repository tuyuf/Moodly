// FILE: src/api/client.ts
import axios, { AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
const TOKEN_KEY = 'moodly.auth.token';

// Create axios instance
export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Token management
export function getStoredToken(): string | null {
    try {
        return localStorage.getItem(TOKEN_KEY);
    } catch {
        return null;
    }
}

export function setStoredToken(token: string): void {
    try {
        localStorage.setItem(TOKEN_KEY, token);
    } catch {
        // Silent fail
    }
}

export function clearStoredToken(): void {
    try {
        localStorage.removeItem(TOKEN_KEY);
    } catch {
        // Silent fail
    }
}

// Request interceptor - attach auth token
apiClient.interceptors.request.use(
    (config) => {
        const token = getStoredToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor - handle 401 globally
let onUnauthorized: (() => void) | null = null;

export function setOnUnauthorized(callback: () => void): void {
    onUnauthorized = callback;
}

apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        if (error.response?.status === 401) {
            clearStoredToken();
            if (onUnauthorized) {
                onUnauthorized();
            }
        }
        return Promise.reject(error);
    }
);

// Error helper
export interface ApiError {
    message: string;
    errors?: Record<string, string[]>;
}

export function parseApiError(error: unknown): ApiError {
    if (axios.isAxiosError(error)) {
        const data = error.response?.data;
        if (data?.message) {
            return {
                message: data.message,
                errors: data.errors,
            };
        }
        if (error.response?.status === 500) {
            return { message: 'Something went wrong. Please try again.' };
        }
    }
    return { message: 'An unexpected error occurred.' };
}
