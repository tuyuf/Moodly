// FILE: src/components/insights/StreakCounter.tsx
import { useEntriesStore } from "../../store/useEntriesStore";

export function StreakCounter() {
    const getStreak = useEntriesStore((s) => s.getStreak);
    const streak = getStreak();

    return (
        <div className="glass-panel p-5 text-center">
            <p className="section-heading mb-2">Current Streak</p>
            <div className="flex items-baseline justify-center gap-1">
                <span className="font-serif-display text-4xl text-primary">{streak}</span>
                <span className="text-secondary text-sm">{streak === 1 ? "day" : "days"}</span>
            </div>
            {streak > 0 && (
                <p className="text-sm text-muted mt-2">
                    {streak >= 7 ? "Amazing consistency!" : "Keep it going!"}
                </p>
            )}
        </div>
    );
}
