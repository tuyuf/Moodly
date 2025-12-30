// FILE: src/api/moods.ts
import { apiClient } from './client';
import type { ApiMoodEntry, MoodEntryRequest } from '../types/api';

interface MoodsListResponse {
    data: ApiMoodEntry[];
}

export async function saveMoodApi(
    mood_id: number,
    reflection: string | null,
    reasons: number[]
): Promise<ApiMoodEntry> {
    const payload: MoodEntryRequest = { mood_id, reflection, reasons };
    const response = await apiClient.post<ApiMoodEntry>('/api/moods', payload);
    return response.data;
}

export async function fetchMoodsApi(): Promise<ApiMoodEntry[]> {
    const response = await apiClient.get<MoodsListResponse>('/api/moods');
    return response.data.data || response.data;
}

export async function fetchMoodsByDateApi(date: string): Promise<ApiMoodEntry[]> {
    // date should be in YYYY-MM-DD format
    const response = await apiClient.get<MoodsListResponse>('/api/moods/by-date', {
        params: { date },
    });
    return response.data.data || response.data;
}

export async function deleteMoodApi(id: number): Promise<void> {
    await apiClient.delete(`/api/moods/${id}`);
}
