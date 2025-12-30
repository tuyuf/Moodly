// FILE: src/components/insights/WeeklyMoodChart.tsx
import { useMoodEntriesStore } from "../../store/useMoodEntriesStore";
import type { MoodEntry } from "../../store/useMoodEntriesStore";

// Darker mood colors for better contrast
const MOOD_COLORS: Record<string, string> = {
    heavy: "#C4A5CC",   // Darker purple
    low: "#98B5C9",     // Darker blue
    neutral: "#D4C0A8", // Darker tan
    warm: "#A5CBA5",    // Darker green
    good: "#E5D090",    // Darker yellow
};

const MOOD_LEVELS: Record<string, number> = {
    heavy: 1,
    low: 2,
    neutral: 3,
    warm: 4,
    good: 5,
};

interface Props {
    compact?: boolean;
}

export function WeeklyMoodChart({ compact = false }: Props) {
    const getEntriesForDate = useMoodEntriesStore((s) => s.getEntriesForDate);

    // Generate last 7 days
    const lastSevenDays = Array.from({ length: 7 }).map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        d.setHours(0, 0, 0, 0);
        return d;
    });

    // Increased chart height (+40%)
    const chartHeight = compact ? "h-24" : "h-40";

    // Calculate average mood level for a list of entries
    const getAverageMoodLevel = (entries: MoodEntry[]) => {
        if (entries.length === 0) return 0;
        const sum = entries.reduce((acc, e) => acc + (MOOD_LEVELS[e.moodId] || 3), 0);
        return sum / entries.length;
    };

    return (
        <div className={compact ? "" : "glass-panel p-5"}>
            {!compact && (
                <p className="text-xs uppercase tracking-[0.15em] text-muted/70 mb-4 font-medium">
                    This Week
                </p>
            )}

            {/* Chart container - increased height + better background */}
            <div className={`flex items-end justify-between gap-2 ${chartHeight} bg-white/20 rounded-xl p-3`}>
                {lastSevenDays.map((date, i) => {
                    const entries = getEntriesForDate(date);
                    const dayName = date.toLocaleDateString('en-US', { weekday: 'narrow' });
                    const hasEntries = entries.length > 0;
                    const avgLevel = getAverageMoodLevel(entries);
                    const height = hasEntries ? `${(avgLevel / 5) * 100}%` : "8px";

                    return (
                        <div key={i} className="flex flex-col items-center gap-2 flex-1">
                            {/* Bar - stacked segments for multiple entries */}
                            <div className="w-full flex-1 flex items-end justify-center">
                                <div
                                    className={`w-full max-w-[24px] rounded-full transition-all duration-500 overflow-hidden flex flex-col-reverse shadow-sm ${!hasEntries ? "border-2 border-dashed border-muted/30" : ""}`}
                                    style={{
                                        height: height,
                                        minHeight: "8px"
                                    }}
                                >
                                    {/* Stacked mood segments */}
                                    {entries.map((entry, idx) => (
                                        <div
                                            key={idx}
                                            className="w-full flex-1"
                                            style={{
                                                backgroundColor: MOOD_COLORS[entry.moodId] || "#D4C0A8",
                                                minHeight: entries.length > 1 ? "6px" : undefined
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                            {/* Day label with entry count indicator */}
                            <div className="flex flex-col items-center">
                                <span className="text-xs text-secondary font-medium">{dayName}</span>
                                {entries.length > 1 && (
                                    <span className="text-[9px] text-muted">{entries.length}</span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
