// FILE: src/components/calendar/DayDetailModal.tsx
import type { Entry } from "../../types/entry";
import { REASON_OPTIONS } from "../../types/entry";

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

interface Props {
    entries: Entry[];
    date: Date;
    onClose: () => void;
}

export function DayDetailModal({ entries, date, onClose }: Props) {
    const formattedDate = date.toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric"
    });

    const formatTime = (timestamp: number) => {
        return new Date(timestamp).toLocaleTimeString(undefined, {
            hour: "numeric",
            minute: "2-digit"
        });
    };

    return (
        <div className="fixed inset-0 bg-black/30 flex items-end justify-center z-50 p-4" onClick={onClose}>
            <div
                className="glass-panel-strong p-6 w-full max-w-lg animate-fade-in max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                    <div>
                        <p className="text-sm text-secondary">{formattedDate}</p>
                        <h2 className="font-serif-display text-xl text-primary">
                            {entries.length} {entries.length === 1 ? "entry" : "entries"}
                        </h2>
                    </div>
                    <button onClick={onClose} className="text-muted hover:text-primary p-1">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Entries List */}
                <div className="space-y-4">
                    {entries.map((entry, idx) => {
                        const reasonLabels = entry.reasons
                            ?.map((r) => REASON_OPTIONS.find((o) => o.id === r))
                            .filter(Boolean);

                        return (
                            <div
                                key={entry.id}
                                className="p-4 rounded-xl bg-white/50 border border-white/60"
                                style={{ animationDelay: `${idx * 50}ms` }}
                            >
                                {/* Time and Mood */}
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-xs text-muted">{formatTime(entry.createdAt)}</span>
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="w-4 h-4 rounded-full"
                                            style={{ backgroundColor: MOOD_COLORS[entry.moodId] }}
                                        />
                                        <span className="font-medium text-primary">{MOOD_LABELS[entry.moodId]}</span>
                                    </div>
                                </div>

                                {/* Reflection */}
                                {entry.reflection && (
                                    <p className="text-sm text-secondary leading-relaxed mb-3">{entry.reflection}</p>
                                )}

                                {/* Reasons */}
                                {reasonLabels && reasonLabels.length > 0 && (
                                    <div className="flex gap-2 flex-wrap">
                                        {reasonLabels.map((r) => (
                                            <span key={r!.id} className="text-xs px-2 py-1 rounded-full bg-white/60 text-secondary">
                                                {r!.emoji} {r!.label}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

