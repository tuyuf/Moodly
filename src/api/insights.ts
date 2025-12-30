// FILE: src/api/insights.ts
import { apiClient } from './client';
import type { WeeklyInsightsResponse, StreakResponse, CalendarResponse } from '../types/api';

export async function fetchWeeklyInsightsApi(): Promise<WeeklyInsightsResponse> {
    const response = await apiClient.get<WeeklyInsightsResponse>('/api/insights/week');
    return response.data;
}

export async function fetchStreakApi(): Promise<StreakResponse> {
    const response = await apiClient.get<StreakResponse>('/api/insights/streak');
    return response.data;
}

export async function fetchCalendarApi(): Promise<CalendarResponse> {
    const response = await apiClient.get<CalendarResponse>('/api/insights/calendar');
    return response.data;
}
