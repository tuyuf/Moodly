// FILE: src/api/auth.ts
import { apiClient } from './client';
import type { AuthResponse, ApiUser, LoginRequest, RegisterRequest } from '../types/api';

export async function loginApi(email: string, password: string): Promise<AuthResponse> {
    const payload: LoginRequest = { email, password };
    const response = await apiClient.post<AuthResponse>('/api/login', payload);
    return response.data;
}

export async function registerApi(
    name: string,
    email: string,
    password: string
): Promise<AuthResponse> {
    const payload: RegisterRequest = {
        name,
        email,
        password,
        password_confirmation: password,
    };
    const response = await apiClient.post<AuthResponse>('/api/register', payload);
    return response.data;
}

export async function fetchMeApi(): Promise<ApiUser> {
    const response = await apiClient.get<ApiUser>('/api/me');
    return response.data;
}

export async function logoutApi(): Promise<void> {
    try {
        await apiClient.post('/api/logout');
    } catch {
        // Silent fail - we'll clear the token locally anyway
    }
}
