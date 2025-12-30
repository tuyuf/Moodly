// FILE: src/components/insights/MoodCount.tsx
import { useEntriesStore } from "../../store/useEntriesStore";

const MOOD_COLORS: Record<string, string> = {
    heavy: "#D4C5D9",
    low: "#B8C9D9",
    neutral: "#E5D5C5",
    warm: "#C5DBC5",
    good: "#F5E5B5",
};

const MOOD_LABELS: Record<string, string> = {
    heavy: "Heavy",
    low: "Low",
    neutral: "Neutral",
    warm: "Warm",
    good: "Good",
};

export function MoodCount() {
    const entries = useEntriesStore((s) => s.entries);

    // Get entries from this week
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);
    weekAgo.setHours(0, 0, 0, 0);

    const weekEntries = entries.filter((e) => e.createdAt >= weekAgo.getTime());

    // Count moods
    const moodCounts: Record<string, number> = {};
    weekEntries.forEach((e) => {
        moodCounts[e.moodId] = (moodCounts[e.moodId] || 0) + 1;
    });

    // Sort by count descending
    const sortedMoods = Object.entries(moodCounts).sort((a, b) => b[1] - a[1]);

    if (sortedMoods.length === 0) {
        return (
            <div className="glass-panel p-5">
                <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-3">
                    Mood Count
                </p>
                <p className="text-sm text-muted/40 italic">No entries this week yet.</p>
            </div>
        );
    }

    return (
        <div className="glass-panel p-5">
            <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-4">
                Mood Count
            </p>

            <div className="space-y-3">
                {sortedMoods.map(([moodId, count]) => (
                    <div key={moodId} className="flex items-center gap-3">
                        {/* Mood dot */}
                        <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: MOOD_COLORS[moodId] || "#E5D5C5" }}
                        />
                        {/* Label and count */}
                        <span className="text-sm text-ink/70 flex-1">{MOOD_LABELS[moodId] || moodId}</span>
                        <span className="text-sm font-medium text-ink">{count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
