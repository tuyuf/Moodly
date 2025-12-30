// FILE: src/components/insights/StreakCounter.tsx
import { useInsightsStore } from "../../store/useInsightsStore";

export function StreakCounter() {
    const streak = useInsightsStore((s) => s.streak);

    return (
        <div className="glass-panel p-5 text-center">
            <p className="section-heading mb-2">Current Streak</p>
            <div className="flex items-baseline justify-center gap-1">
                <span className="font-serif-display text-4xl text-primary">{streak}</span>
                <span className="text-secondary text-sm">{streak === 1 ? "day" : "days"}</span>
            </div>
            <p className="text-sm text-muted mt-2">
                {streak === 0
                    ? "Start your streak today!"
                    : streak >= 7
                        ? "Amazing consistency!"
                        : "Keep it going!"}
            </p>
        </div>
    );
}
