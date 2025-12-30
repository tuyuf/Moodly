// FILE: src/components/insights/WeeklyMoodChart.tsx
import { useEntriesStore } from "../../store/useEntriesStore";
import type { Entry } from "../../types/entry";

const MOOD_COLORS: Record<string, string> = {
    heavy: "#D4C5D9",
    low: "#B8C9D9",
    neutral: "#E5D5C5",
    warm: "#C5DBC5",
    good: "#F5E5B5",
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
    const getEntriesForDate = useEntriesStore((s) => s.getEntriesForDate);

    // Generate last 7 days
    const lastSevenDays = Array.from({ length: 7 }).map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        d.setHours(0, 0, 0, 0);
        return d;
    });

    const chartHeight = compact ? "h-16" : "h-28";

    // Calculate average mood level for a list of entries
    const getAverageMoodLevel = (entries: Entry[]) => {
        if (entries.length === 0) return 0;
        const sum = entries.reduce((acc, e) => acc + (MOOD_LEVELS[e.moodId] || 3), 0);
        return sum / entries.length;
    };

    return (
        <div className={compact ? "" : "glass-panel p-5"}>
            {!compact && (
                <p className="text-xs uppercase tracking-[0.15em] text-muted/50 mb-4">
                    This Week
                </p>
            )}

            {/* Chart container */}
            <div className={`flex items-end justify-between gap-2 ${chartHeight}`}>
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
                                    className={`w-full max-w-[20px] rounded-full transition-all duration-500 overflow-hidden flex flex-col-reverse ${!hasEntries ? "border border-dashed border-muted/20" : ""}`}
                                    style={{
                                        height: height,
                                        minHeight: "6px"
                                    }}
                                >
                                    {/* Stacked mood segments */}
                                    {entries.map((entry, idx) => (
                                        <div
                                            key={idx}
                                            className="w-full flex-1"
                                            style={{
                                                backgroundColor: MOOD_COLORS[entry.moodId] || "#E5D5C5",
                                                minHeight: entries.length > 1 ? "4px" : undefined
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                            {/* Day label with entry count indicator */}
                            <div className="flex flex-col items-center">
                                <span className="text-[10px] text-muted/50">{dayName}</span>
                                {entries.length > 1 && (
                                    <span className="text-[8px] text-muted/40">{entries.length}</span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

