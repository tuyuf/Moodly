// FILE: src/components/moments/EntryCard.tsx
import type { MoodEntry } from "../../store/useMoodEntriesStore";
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
    entry: MoodEntry;
    onDelete?: (id: number) => void;
}

export function EntryCard({ entry, onDelete }: Props) {
    const date = new Date(entry.createdAt);
    const formattedDate = date.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric"
    });
    const formattedTime = date.toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit"
    });

    const reasonLabels = entry.reasons
        ?.map((r) => REASON_OPTIONS.find((o) => o.id === r))
        .filter(Boolean);

    return (
        <div className="entry-card">
            <div className="flex items-start gap-4">
                {/* Mood indicator */}
                <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: MOOD_COLORS[entry.moodId] || "#E5D5C5" }}
                >
                    <span className="text-sm font-semibold text-primary/70">
                        {MOOD_LABELS[entry.moodId]?.charAt(0) || "?"}
                    </span>
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <span className="font-semibold text-primary">
                                {MOOD_LABELS[entry.moodId] || "Unknown"}
                            </span>
                            <p className="text-xs text-muted">
                                {formattedDate} · {formattedTime}
                            </p>
                        </div>
                        {onDelete && (
                            <button
                                onClick={() => onDelete(entry.id)}
                                className="text-muted hover:text-primary transition-colors p-1"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {entry.reflection && (
                        <p className="text-sm text-secondary mb-3 leading-relaxed">
                            {entry.reflection}
                        </p>
                    )}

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
            </div>
        </div>
    );
}
