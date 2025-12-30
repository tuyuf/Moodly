// FILE: src/components/insights/TopReasons.tsx
import { useMoodEntriesStore } from "../../store/useMoodEntriesStore";
import { REASON_OPTIONS } from "../../types/entry";

export function TopReasons() {
    const entries = useMoodEntriesStore((s) => s.entries);

    // Count reasons
    const reasonCounts: Record<string, number> = {};
    entries.forEach((e) => {
        e.reasons?.forEach((r) => {
            reasonCounts[r] = (reasonCounts[r] || 0) + 1;
        });
    });

    const sortedReasons = Object.entries(reasonCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    if (sortedReasons.length === 0) {
        return (
            <div className="glass-panel p-5">
                <p className="section-heading mb-2">Top Reasons</p>
                <p className="text-sm text-muted">Select reasons when logging to see trends.</p>
            </div>
        );
    }

    const maxCount = sortedReasons[0][1];

    return (
        <div className="glass-panel p-5">
            <p className="section-heading mb-4">Top Reasons</p>
            <div className="space-y-3">
                {sortedReasons.map(([reasonId, count]) => {
                    const reason = REASON_OPTIONS.find((r) => r.id === reasonId);
                    const widthPercent = Math.max((count / maxCount) * 100, 20);

                    return (
                        <div key={reasonId} className="flex items-center gap-3">
                            <span className="text-lg w-8">{reason?.emoji || "✨"}</span>
                            <div className="flex-1">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-primary">{reason?.label || reasonId}</span>
                                    <span className="text-muted">{count}</span>
                                </div>
                                <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary/30 rounded-full transition-all duration-500"
                                        style={{ width: `${widthPercent}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
