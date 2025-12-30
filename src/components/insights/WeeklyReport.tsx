// FILE: src/components/insights/WeeklyReport.tsx
import { useInsightsStore } from "../../store/useInsightsStore";

const MOOD_INSIGHTS: Record<string, string> = {
    heavy: "This week had some heavy moments. Remember to be gentle with yourself.",
    low: "Some quieter days this week. Rest is part of the journey.",
    neutral: "A steady week. Balance is its own kind of progress.",
    warm: "Warmth found its way into your week. Hold onto that.",
    good: "Bright moments this week. You're doing well.",
};

export function WeeklyReport() {
    const weeklyData = useInsightsStore((s) => s.weeklyData);
    const totalEntries = useInsightsStore((s) => s.totalEntries);

    // Only show empty state when total_entries === 0
    if (totalEntries === 0 || weeklyData.length === 0) {
        return (
            <div className="glass-panel p-5">
                <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-3">
                    Weekly Insight
                </p>
                <p className="text-sm text-muted/40 italic">Start journaling to see your weekly insights.</p>
            </div>
        );
    }

    // Find dominant mood from weekly data
    const sortedMoods = [...weeklyData].sort((a, b) => b.count - a.count);
    const dominantMood = sortedMoods[0];
    const insight = MOOD_INSIGHTS[dominantMood.moodId] || "Keep noting your feelings.";

    return (
        <div className="glass-panel p-5">
            <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-3">
                Weekly Insight
            </p>

            <p className="text-sm text-ink/80 leading-relaxed mb-3">
                You checked in <span className="font-medium">{totalEntries} {totalEntries === 1 ? "day" : "days"}</span> this week.
                Most often feeling <span className="font-medium">{dominantMood.moodName}</span>.
            </p>

            <p className="text-sm text-muted/70 italic">
                {insight}
            </p>
        </div>
    );
}
