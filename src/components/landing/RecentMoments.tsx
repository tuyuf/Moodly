// FILE: src/components/landing/RecentMoments.tsx
import { useMoodEntriesStore } from "../../store/useMoodEntriesStore";
import { Link } from "react-router-dom";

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

function formatTime(timestamp: number): string {
    const now = new Date();
    const diffMs = now.getTime() - timestamp;
    const diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000));

    if (diffDays === 0) {
        return "Today";
    } else if (diffDays === 1) {
        return "Yesterday";
    } else if (diffDays < 7) {
        return new Date(timestamp).toLocaleDateString(undefined, { weekday: "long" });
    } else {
        return new Date(timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" });
    }
}

export function RecentMoments() {
    const getRecentEntries = useMoodEntriesStore((s) => s.getRecentEntries);
    const recentEntries = getRecentEntries(3);

    if (recentEntries.length === 0) return null;

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-4">
                <p className="section-heading">Recent</p>
                <Link to="/moments" className="text-sm text-secondary hover:text-primary transition-colors">
                    See all →
                </Link>
            </div>

            <div className="space-y-3">
                {recentEntries.map((entry, i) => (
                    <div
                        key={entry.id}
                        className={`entry-card animate-fade-in stagger-${i + 1}`}
                    >
                        <div className="flex items-start gap-3">
                            {/* Mood indicator */}
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: MOOD_COLORS[entry.moodId] || "#E5D5C5" }}
                            >
                                <span className="text-xs font-medium text-primary/60">
                                    {MOOD_LABELS[entry.moodId]?.charAt(0) || "?"}
                                </span>
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-medium text-sm text-primary">
                                        {MOOD_LABELS[entry.moodId] || "Unknown"}
                                    </span>
                                    <span className="text-xs text-muted">
                                        {formatTime(entry.createdAt)}
                                    </span>
                                </div>

                                {entry.reflection && (
                                    <p className="text-sm text-secondary line-clamp-2">
                                        {entry.reflection}
                                    </p>
                                )}

                                {entry.reasons && entry.reasons.length > 0 && (
                                    <div className="flex gap-1 mt-2 flex-wrap">
                                        {entry.reasons.slice(0, 3).map((r) => (
                                            <span key={r} className="text-xs px-2 py-0.5 rounded-full bg-white/50 text-secondary">
                                                {r}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
