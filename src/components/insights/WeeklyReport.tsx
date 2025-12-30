// FILE: src/components/insights/WeeklyReport.tsx
import { useEntriesStore } from "../../store/useEntriesStore";

const MOOD_LABELS: Record<string, string> = {
    heavy: "heavy",
    low: "low",
    neutral: "neutral",
    warm: "warm",
    good: "good",
};

const MOOD_INSIGHTS: Record<string, string> = {
    heavy: "This week had some heavy moments. Remember to be gentle with yourself.",
    low: "Some quieter days this week. Rest is part of the journey.",
    neutral: "A steady week. Balance is its own kind of progress.",
    warm: "Warmth found its way into your week. Hold onto that.",
    good: "Bright moments this week. You're doing well.",
};

export function WeeklyReport() {
    const entries = useEntriesStore((s) => s.entries);

    // Get entries from this week
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);
    weekAgo.setHours(0, 0, 0, 0);

    const weekEntries = entries.filter((e) => e.createdAt >= weekAgo.getTime());

    if (weekEntries.length === 0) {
        return (
            <div className="glass-panel p-5">
                <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-3">
                    Weekly Insight
                </p>
                <p className="text-sm text-muted/40 italic">Start journaling to see your weekly insights.</p>
            </div>
        );
    }

    // Find most common mood
    const moodCounts: Record<string, number> = {};
    weekEntries.forEach((e) => {
        moodCounts[e.moodId] = (moodCounts[e.moodId] || 0) + 1;
    });

    const dominantMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0][0];
    const totalDays = weekEntries.length;
    const insight = MOOD_INSIGHTS[dominantMood] || "Keep noting your feelings.";

    return (
        <div className="glass-panel p-5">
            <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-3">
                Weekly Insight
            </p>

            <p className="text-sm text-ink/80 leading-relaxed mb-3">
                You checked in <span className="font-medium">{totalDays} {totalDays === 1 ? "day" : "days"}</span> this week.
                Most often feeling <span className="font-medium">{MOOD_LABELS[dominantMood]}</span>.
            </p>

            <p className="text-sm text-muted/70 italic">
                {insight}
            </p>
        </div>
    );
}
